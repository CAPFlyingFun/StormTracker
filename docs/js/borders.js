// StormTracker — Storm Scope borders (v7.53)
// State / province / country lines and coastlines on the Weather-tab sonar, so a
// glance says WHERE the rain is ("over the next county", "already into
// Alabama") without reading the range rings. At 200 mi the dial is a big place
// and echoes near the rim can look closer than they are; a state line drawn in
// the same projection fixes the sense of scale.
//
// Data is self-hosted in docs/data (built by tools/build-borders.mjs from US
// Census + Natural Earth, both public domain) and is lazy: states load on the
// first sonar frame, counties only when zoomed in, world countries only when the
// dial reaches outside the US. Each file is fetched once and kept by the
// service worker for offline use.
//
// Projection is exactly the echoes' own — haversine distance + initial bearing
// from the user, scaled by maxR/viewR — so a dot that sits on a line on this
// dial sits on that line on the map. The projected outline is cached as Path2D
// per (location, zoom, dial size): drawMiniSonar runs every animation frame and
// re-projecting ~10k vertices per frame would be wasteful on a phone.
const _BORDER_FILES={states:'data/borders-states.json',counties:'data/borders-counties.json',world:'data/borders-world.json'};
const _BORDER_COUNTY_MAX_MI=80;
const _borders={data:{},loading:{},failed:{},cacheKey:'',paths:null};
function _bordersLoad(name){
  if(_borders.data[name]||_borders.loading[name]||_borders.failed[name])return;
  _borders.loading[name]=true;
  fetch(_BORDER_FILES[name]+'?v=891').then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(j=>{
    const q=j.q||1000,lines=[];
    for(const l of j.lines){
      const n=(l.length-1)>>1,lon=new Float32Array(n),lat=new Float32Array(n);
      let x=0,y=0,a=Infinity,b=-Infinity,c=Infinity,d=-Infinity;
      for(let i=0;i<n;i++){x+=l[1+2*i];y+=l[2+2*i];const X=x/q,Y=y/q;lon[i]=X;lat[i]=Y;
        if(X<a)a=X;if(X>b)b=X;if(Y<c)c=Y;if(Y>d)d=Y}
      lines.push({k:l[0],lon,lat,w:a,e:b,s:c,n:d});
    }
    _borders.data[name]=lines;_borders.cacheKey='';
    if(typeof drawMiniSonar==='function')try{drawMiniSonar()}catch(e){}
  }).catch(e=>{_borders.failed[name]=true;console.warn('[borders] '+name+' unavailable:',e.message)})
    .finally(()=>{_borders.loading[name]=false});
}
// World countries are needed when the dial reaches past the US: always outside
// the US box, and inside it whenever the US OUTER edge (coast, Canada, Mexico)
// is on the dial — a box test alone calls Toronto or Detroit "US".
function _bordersNeedWorld(lat,lon){
  if(typeof isUSLocation!=='function'||!isUSLocation(lat,lon))return true;
  return !!(_borders.paths&&_borders.paths.edge);
}
function _bordersBuild(lat,lon,viewR,cx,cy,maxR,layers){
  const dLat=viewR/69*1.15,dLon=viewR/(69*Math.max(0.2,Math.cos(lat*Math.PI/180)))*1.15;
  const W=lon-dLon,E=lon+dLon,S=lat-dLat,N=lat+dLat;
  const out={county:new Path2D(),state:new Path2D(),coast:new Path2D(),country:new Path2D(),n:0,edge:0};
  const kind={k:'county',s:'state',c:'coast',b:'country'};
  const R=3959,la1=lat*Math.PI/180,cl1=Math.cos(la1),sl1=Math.sin(la1),sc=maxR/viewR;
  for(const name of layers){
    const lines=_borders.data[name];if(!lines)continue;
    for(const L of lines){
      if(L.e<W||L.w>E||L.n<S||L.s>N)continue;
      const p=out[kind[L.k]];let pen=false;
      for(let i=0;i<L.lon.length;i++){
        // haversine + initial bearing (same maths as radar-shared.js), inlined
        const la2=L.lat[i]*Math.PI/180,dl=(L.lon[i]-lon)*Math.PI/180;
        const cl2=Math.cos(la2),sl2=Math.sin(la2);
        const h=Math.sin((la2-la1)/2)**2+cl1*cl2*Math.sin(dl/2)**2;
        const dist=R*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));
        // drop vertices far off the dial so a long coastline doesn't scribble
        // across the canvas; the disc clip trims the rest
        if(dist>viewR*1.6){pen=false;continue}
        const brg=Math.atan2(Math.sin(dl)*cl2,cl1*sl2-sl1*cl2*Math.cos(dl));
        const r=dist*sc,x=cx+Math.sin(brg)*r,y=cy-Math.cos(brg)*r;
        if(pen)p.lineTo(x,y);else{p.moveTo(x,y);pen=true}
        out.n++;if(L.k==='c'&&dist<=viewR)out.edge++;
      }
    }
  }
  return out;
}
function drawSonarBorders(ctx,cx,cy,maxR,viewR){
  const cfg=(typeof _sonarCfg==='object'&&_sonarCfg)||{};
  if(cfg.showBorders===false||!S.lat||typeof Path2D!=='function')return;
  const lat=S.lat,lon=S.lon,layers=['states'];
  if(_bordersNeedWorld(lat,lon))layers.push('world');
  if(cfg.showCounties!==false&&viewR<=_BORDER_COUNTY_MAX_MI&&typeof isUSLocation==='function'&&isUSLocation(lat,lon))layers.unshift('counties');
  for(const l of layers)_bordersLoad(l);
  const have=layers.filter(l=>_borders.data[l]);
  if(!have.length)return;
  const key=[lat.toFixed(3),lon.toFixed(3),viewR,maxR.toFixed(1),cx.toFixed(1),have.join('+')].join('|');
  if(key!==_borders.cacheKey){_borders.paths=_bordersBuild(lat,lon,viewR,cx,cy,maxR,have);_borders.cacheKey=key}
  const P=_borders.paths;if(!P||!P.n)return;
  const gB=Math.min(1.6,Math.max(0.4,(cfg.gridBright==null?100:cfg.gridBright)/100));
  ctx.save();
  ctx.beginPath();ctx.arc(cx,cy,maxR,0,Math.PI*2);ctx.clip();
  ctx.lineJoin='round';ctx.lineCap='round';
  const cc=cfg.colBorder;   // v7.64: one custom colour; kinds keep their weight via alpha / width
  const rgb=cc?(()=>{const n=parseInt(cc.replace('#',''),16);return[n>>16&255,n>>8&255,n&255]})():null;
  const col=(def,a)=>rgb?`rgba(${rgb[0]},${rgb[1]},${rgb[2]},${(a*gB).toFixed(3)})`:`rgba(${def},${(a*gB).toFixed(3)})`;
  ctx.strokeStyle=col('170,190,215',rgb?0.22:0.13);ctx.lineWidth=0.7;ctx.stroke(P.county);
  ctx.strokeStyle=col('120,190,255',rgb?0.45:0.30);ctx.lineWidth=1;ctx.stroke(P.coast);
  ctx.strokeStyle=col('215,225,240',rgb?0.6:0.42);ctx.lineWidth=1.1;ctx.setLineDash([5,3]);ctx.stroke(P.state);
  ctx.strokeStyle=col('255,214,140',rgb?0.75:0.50);ctx.lineWidth=1.3;ctx.setLineDash([]);ctx.stroke(P.country);
  ctx.restore();
}
