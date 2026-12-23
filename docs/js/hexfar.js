// v8.43: FAR HEXAGON ZONES. Hexagons and storm cells used to be one radius and
// one scan. They are now separate:
//   storm cells  — S.scanRadius (80–200 mi), the main scan, cards and ETAs. Unchanged.
//   hexagons     — S.hexRange (80–450 mi): 3-mi hexes to 150 mi, 6-mi to 300, 9-mi to 450,
//                  each holding the strongest echo inside it, like the near ones.
// Past what the main scan covers, a separate coarse read (every 10 min) fills the
// hexes. It never writes S._rawScanPts / S.storms, so no card, ETA, rain-end time
// or alert can come from it.
//
// Directions: winds aloft sampled every 75 mi (same 850/700/500 hPa mean the app
// already steers by), only near rain and near you, hourly for the next 9 h. Within
// 75 mi of you a hexagon keeps the app's own (radar-measured) motion; from 75 to
// 150 mi it eases into the local winds.
//
// Hexes no radar can see well (offshore, past the borders, or a tile that failed)
// are shaded as unknown. An empty far zone is never described as clear.
const HF_ZONES=[{to:150,flat:3},{to:300,flat:6},{to:450,flat:9}];
const HF_MIN=80,HF_MAX=450;
const HF_REFRESH_MS=10*60000,HF_STALE_MS=25*60000;
const HF_WIND_SPACING=75,HF_WIND_TTL_MS=60*60000,HF_WIND_HOURS=9;
const HF_SEE_MI=143;                 // 230 km: past this the lowest beam is ~3 mi up and overshoots rain
// WSR-88D sites missing from findNearestRadar's list, used only for the shading.
const HF_EXTRA_SITES=[[40.923,-78.004],[40.532,-80.218],[38.311,-81.723],[37.024,-80.274],[45.854,-108.607],[37.591,-112.862],
  [40.740,-116.803],[40.499,-124.292],[35.098,-117.561],[41.958,-100.576],[46.531,-87.548],[37.068,-88.772],[36.741,-98.128],[32.537,-85.790],[43.588,-96.729],[39.496,-121.632]];
const _HFR=3958.8,_HFD=Math.PI/180;

// ── geometry ────────────────────────────────────────────────────────────────
function hfDistBear(la1,lo1,la2,lo2){
  const a=la1*_HFD,b=la2*_HFD,dl=(lo2-lo1)*_HFD;
  const h=Math.sin((b-a)/2)**2+Math.cos(a)*Math.cos(b)*Math.sin(dl/2)**2;
  const d=2*_HFR*Math.asin(Math.min(1,Math.sqrt(h)));
  const br=Math.atan2(Math.sin(dl)*Math.cos(b),Math.cos(a)*Math.sin(b)-Math.sin(a)*Math.cos(b)*Math.cos(dl));
  return[d,(br/_HFD+360)%360];
}
function hfDest(la1,lo1,d,bear){
  const q=d/_HFR,b=bear*_HFD,la=la1*_HFD;
  const la2=Math.asin(Math.sin(la)*Math.cos(q)+Math.cos(la)*Math.sin(q)*Math.cos(b));
  return[la2/_HFD,lo1+Math.atan2(Math.sin(b)*Math.sin(q)*Math.cos(la),Math.cos(q)-Math.sin(la)*Math.sin(la2))/_HFD];
}
// The 3-mi zone uses the near grid's own flat projection so its hexes line up
// with the ones the main scan draws; the far zones use true distance and bearing.
function hfToXY(zone,lat,lon,cLat,cLon){
  if(zone===0)return[(lon-cLon)*69.172*Math.cos(cLat*_HFD),(lat-cLat)*69.172];
  const[d,b]=hfDistBear(cLat,cLon,lat,lon);return[d*Math.sin(b*_HFD),d*Math.cos(b*_HFD)];
}
function hfToLL(zone,x,y,cLat,cLon){
  if(zone===0)return[cLat+y/69.172,cLon+x/(69.172*Math.cos(cLat*_HFD))];
  return hfDest(cLat,cLon,Math.hypot(x,y),Math.atan2(x,y)/_HFD);
}
function hfHexAt(x,y,flat){
  const s=flat/Math.sqrt(3),fq=(2/3*x)/s,fr=(-1/3*x+Math.sqrt(3)/3*y)/s,fs=-fq-fr;
  let q=Math.round(fq),r=Math.round(fr);const t=Math.round(fs);
  const dq=Math.abs(q-fq),dr=Math.abs(r-fr),ds=Math.abs(t-fs);
  if(dq>dr&&dq>ds)q=-r-t;else if(dr>ds)r=-q-t;
  return[q,r];
}
function hfHexCenter(q,r,flat){const s=flat/Math.sqrt(3);return[s*1.5*q,s*Math.sqrt(3)*(r+q/2)]}
function hfHexVerts(zone,q,r,cLat,cLon){
  const flat=HF_ZONES[zone].flat,s=flat/Math.sqrt(3),c=hfHexCenter(q,r,flat),v=[];
  for(let i=0;i<6;i++){const a=Math.PI/3*i;v.push(hfToLL(zone,c[0]+s*Math.cos(a),c[1]+s*Math.sin(a),cLat,cLon))}
  return v;
}
function hfZoneOf(d){for(let i=0;i<HF_ZONES.length;i++)if(d<=HF_ZONES[i].to)return i;return-1}
function hfZoneText(r){return HF_ZONES.map((z,i)=>({z,from:i?HF_ZONES[i-1].to:0})).filter(o=>o.from<r).map(o=>o.from+'–'+Math.min(r,o.z.to)+' mi: '+o.z.flat+'-mile hexagons').join(' · ')}
// One radar pixel into its hexagon.
function hfBin(cells,lat,lon,dbz,cLat,cLon,inner,range){
  const[d]=hfDistBear(cLat,cLon,lat,lon);
  if(d<=inner||d>range)return;
  const z=hfZoneOf(d);if(z<0)return;
  const flat=HF_ZONES[z].flat,xy=hfToXY(z,lat,lon,cLat,cLon),h=hfHexAt(xy[0],xy[1],flat),k=z+':'+h[0]+','+h[1];
  const c=cells.get(k);
  if(c){c.n++;c.sum+=dbz;if(dbz>c.dbz)c.dbz=dbz;return}
  const o=hfHexCenter(h[0],h[1],flat),ll=hfToLL(z,o[0],o[1],cLat,cLon),db=hfDistBear(cLat,cLon,ll[0],ll[1]);
  cells.set(k,{z,q:h[0],r:h[1],dbz,sum:dbz,n:1,lat:ll[0],lon:ll[1],dist:db[0],bear:db[1]});
}

// ── winds ───────────────────────────────────────────────────────────────────
// Mean 850/700/500 hPa wind as motion TOWARD, mph east/north (_applyAloftData's recipe).
function hfSteer(levels){
  let u=0,v=0,n=0;
  for(const l of levels){if(l.spd==null||l.dir==null)continue;const a=(l.dir+180)*_HFD;u+=Math.sin(a)*l.spd;v+=Math.cos(a)*l.spd;n++}
  return n>=2?[u/n,v/n]:null;
}
function hfWindPoints(lat,lon,range,cells){
  const out=[],dLat=HF_WIND_SPACING/69.05,dLon=dLat/Math.max(0.2,Math.cos(lat*_HFD)),n=Math.ceil(range/HF_WIND_SPACING);
  const wet=[...cells].filter(c=>c.dbz>=25);
  for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){
    const la=lat+j*dLat,lo=lon+i*dLon,d=hfDistBear(lat,lon,la,lo)[0];
    if(d>range+HF_WIND_SPACING/2)continue;
    if(d<=160||wet.some(c=>Math.abs(c.lat-la)<1.1&&hfDistBear(la,lo,c.lat,c.lon)[0]<=HF_WIND_SPACING))out.push([+la.toFixed(2),+lo.toFixed(2)]);
  }
  return out;
}
function hfWindUrl(pts,host,extra){
  const v=['850hPa','700hPa','500hPa'].flatMap(p=>['wind_speed_'+p,'wind_direction_'+p]);
  return'https://'+(host||'api.open-meteo.com')+'/v1/forecast?latitude='+pts.map(p=>p[0]).join(',')+'&longitude='+pts.map(p=>p[1]).join(',')
    +'&hourly='+v.join(',')+(extra||'&past_hours=1&forecast_hours='+(HF_WIND_HOURS+1))+'&wind_speed_unit=mph&timezone=GMT';
}
function hfParseWinds(json,pts){
  const list=Array.isArray(json)?json:[json],f=[];
  if(list.length!==pts.length)throw new Error('expected '+pts.length+' wind points, got '+list.length);
  list.forEach((o,i)=>{
    const h=o&&o.hourly;if(!h||!h.time)return;
    const uv=h.time.map((_,k)=>hfSteer(['850hPa','700hPa','500hPa'].map(p=>({spd:(h['wind_speed_'+p]||[])[k],dir:(h['wind_direction_'+p]||[])[k]}))));
    if(uv.some(Boolean))f.push({lat:pts[i][0],lon:pts[i][1],t0:Date.parse(h.time[0]+'Z'),uv});
  });
  return f;
}
// Winds at a place and time: nearest samples weighted by distance, linear in time.
function hfWindAt(field,lat,lon,t){
  if(!field||!field.length)return null;
  const cl=Math.cos(lat*_HFD);let u=0,v=0,w=0,near=1e9;
  for(const s of field){
    const d=Math.hypot((s.lat-lat)*69.05,(s.lon-lon)*69.05*cl);if(d>200)continue;
    const x=Math.max(0,Math.min(s.uv.length-1,(t-s.t0)/3600000)),a=s.uv[Math.floor(x)],b=s.uv[Math.ceil(x)]||a;if(!a)continue;
    const k=x-Math.floor(x),wt=1/(d*d+225);
    u+=(a[0]*(1-k)+b[0]*k)*wt;v+=(a[1]*(1-k)+b[1]*k)*wt;w+=wt;if(d<near)near=d;
  }
  return w&&near<=125?[u/w,v/w]:null;
}
function hfUv(mv){return mv&&mv.speed>=0&&mv.direction!=null?[Math.sin(mv.direction*_HFD)*mv.speed,Math.cos(mv.direction*_HFD)*mv.speed]:null}
function hfMv(uv){return{direction:Math.round((Math.atan2(uv[0],uv[1])/_HFD+360)%360)%360,speed:Math.round(Math.hypot(uv[0],uv[1]))}}
// The app's own motion near you, easing into the local winds from 75 to 150 mi.
function hfMotion(field,home,lat,lon,dist,t){
  const w=hfWindAt(field,lat,lon,t);
  if(!home)return w;if(!w)return dist<=150?home:null;
  const k=Math.max(0,Math.min(1,(dist-75)/75));
  return[home[0]*(1-k)+w[0]*k,home[1]*(1-k)+w[1]*k];
}

// ── following rain through the changing winds ───────────────────────────────
const HF_STEP_H=0.25,HF_MISS_FRAC=0.12,HF_SPD_ERR=0.15;
function hfTrace(c,field,home,cLat,cLon,t0,maxH){
  let la=c.lat,lo=c.lon,best={mi:c.dist,h:0},gone=0,path=0;
  for(let h=0;h<maxH;h+=HF_STEP_H){
    const[d]=hfDistBear(cLat,cLon,la,lo),m=hfMotion(field,home,la,lo,d,t0+h*3600000);
    if(!m)return null;
    const dx=m[0]*HF_STEP_H,dy=m[1]*HF_STEP_H;
    // closest point on this step's segment, not just its ends
    const x=(la-cLat)*69.05,y=(lo-cLon)*69.05*Math.cos(cLat*_HFD),L=dx*dx+dy*dy;
    const f=L?Math.max(0,Math.min(1,-(y*dx+x*dy)/L)):0,mi=Math.hypot(x+f*dy,y+f*dx);
    if(d<250&&mi<best.mi)best={mi,h:h+f*HF_STEP_H,path:path+f*Math.sqrt(L)};
    path+=Math.sqrt(L);
    la+=dy/69.05;lo+=dx/(69.05*Math.cos(la*_HFD));
    const d2=hfDistBear(cLat,cLon,la,lo)[0];
    if(d2<best.mi)best={mi:d2,h:h+HF_STEP_H,path};
    gone=d2>best.mi+60?gone+1:0;if(gone>2)break;
  }
  return best;
}
// Rain now past 150 mi whose traced path comes close enough to matter. Returns a
// range of hours, or null; null means "nothing found", never "clear".
function hfArrival(cells,field,home,cLat,cLon,t0,floor){
  const hits=[];
  for(const c of cells){
    if(c.dist<=150||c.dbz<Math.max(30,floor||0))continue;
    const b=hfTrace(c,field,home,cLat,cLon,t0,HF_WIND_HOURS);if(!b||!b.h)continue;
    c.near=b;
    const flat=HF_ZONES[c.z].flat;
    if(b.mi<=flat/2+HF_MISS_FRAC*(b.path||c.dist))hits.push({h:b.h,area:flat*flat,c});
  }
  const area=hits.reduce((s,x)=>s+x.area,0);
  if(area<250)return null;                          // a few lone hexes are not a forecast
  hits.sort((a,b)=>a.h-b.h);
  let acc=0,first=hits[0].h;for(const x of hits){acc+=x.area;if(acc>=area*0.1){first=x.h;break}}
  const grp=hits.filter(x=>x.h>=first-0.5&&x.h<=first+2.5);
  const q=p=>grp[Math.min(grp.length-1,Math.floor(p*grp.length))].h;
  let lo=q(0.05)*(1-HF_SPD_ERR),hi=Math.max(q(0.5),first+0.5)*(1+HF_SPD_ERR);
  if(hi-lo<1){const m=(hi+lo)/2;lo=m-0.5;hi=m+0.5}
  let x=0,y=0,mx=0,dn=1e9,df=0;
  for(const g of grp){x+=Math.sin(g.c.bear*_HFD);y+=Math.cos(g.c.bear*_HFD);mx=Math.max(mx,g.c.dbz);dn=Math.min(dn,g.c.dist);df=Math.max(df,g.c.dist)}
  return{lo:Math.max(0,lo),hi,bear:(Math.atan2(x,y)/_HFD+360)%360,dbz:mx,near:dn,far:df,area};
}
function hfRoundHalf(ms,up){const s=30*60000;return(up?Math.ceil(ms/s):Math.floor(ms/s))*s}

// ── radar read ──────────────────────────────────────────────────────────────
function hfSites(){
  const a=(typeof RADAR_SITES!=='undefined')?RADAR_SITES.map(s=>[s.lat,s.lon]):[];
  return a.concat(HF_EXTRA_SITES);
}
function hfSeen(lat,lon,sites){
  for(const s of sites)if(Math.abs(s[0]-lat)<2.1&&hfDistBear(lat,lon,s[0],s[1])[0]<=HF_SEE_MI)return true;
  return false;
}
function hfTiles(lat,lon,inner,range,z){
  const n=2**z,pad=range/69.05,out=[],X=l=>Math.floor((l+180)/360*n),Y=l=>Math.floor((1-Math.asinh(Math.tan(l*_HFD))/Math.PI)/2*n);
  const dl=pad/Math.cos(Math.min(80,Math.abs(lat)+pad)*_HFD);
  const la=y=>Math.atan(Math.sinh(Math.PI*(1-2*y/n)))/_HFD,lo=x=>x/n*360-180;
  for(let x=X(lon-dl);x<=X(lon+dl);x++)for(let y=Y(lat+pad);y<=Y(lat-pad);y++){
    const w=lo(x),e=lo(x+1),no=la(y),so=la(y+1);
    const far=Math.max(...[[no,w],[no,e],[so,w],[so,e]].map(p=>hfDistBear(lat,lon,p[0],p[1])[0]));
    const near=hfDistBear(lat,lon,Math.max(so,Math.min(no,lat)),Math.max(w,Math.min(e,lon)))[0];
    if(far>inner&&near<=range)out.push({x,y,w,e,no,so});
  }
  return out;
}
async function _hfPixels(url,rv){
  if(rv){try{const r=await fetch(url,{signal:AbortSignal.timeout(15000)});if(!r.ok)return null;return await decodeRvRgba(await r.arrayBuffer())}catch(e){return null}}
  const img=await loadTileImage(url,20000);if(!img)return null;
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d',{willReadFrequently:true});if(!x)return null;
  try{x.drawImage(img,0,0);const d=x.getImageData(0,0,256,256).data;c.width=c.height=0;return{w:256,h:256,data:d}}catch(e){return null}
}
// Reads every tile once (one retry) straight into hexes. url(z,x,y) picks the frame.
async function hfRead(o){
  const cells=new Map(),tiles=hfTiles(o.lat,o.lon,o.inner,o.range,o.zoom),failed=[],lut=new Map(),n=2**o.zoom;
  const queue=tiles.slice();
  const one=async t=>{
    const u=o.url(o.zoom,t.x,t.y);
    let im=await _hfPixels(u,o.rv);if(!im)im=await _hfPixels(u+(u.includes('?')?'&':'?')+'r=1',o.rv);
    if(!im){failed.push(t);return}
    const pts=[],W=im.w,H=im.h,D=im.data;
    for(let y=0;y<H;y++){
      let la=null;
      for(let x=0;x<W;x++){
        const i=(y*W+x)*4;if(D[i+3]<30)continue;
        const key=(D[i]<<16|D[i+1]<<8|D[i+2])>>>0;let v=lut.get(key);
        if(v===undefined){v=o.rv?rvToDbz(D[i],D[i+1],D[i+2],D[i+3]):nexradToDbz(D[i],D[i+1],D[i+2],D[i+3]);lut.set(key,v)}
        if(!(v>=o.minDbz))continue;
        if(la===null)la=Math.atan(Math.sinh(Math.PI*(1-2*(t.y+(y+.5)/H)/n)))/_HFD;
        pts.push({la,lo:(t.x+(x+.5)/W)/n*360-180,dbz:v});
      }
    }
    if(typeof radarTileCorrupt==='function'&&radarTileCorrupt(pts)){failed.push(t);return}
    for(const p of pts)hfBin(cells,p.la,p.lo,p.dbz,o.lat,o.lon,o.inner,o.range);
  };
  await Promise.all(Array.from({length:6},async()=>{while(queue.length){await one(queue.shift());await new Promise(r=>setTimeout(r,0))}}));
  for(const[k,c]of cells)if(c.n<2)cells.delete(k);   // one stray pixel is noise
  return{cells,failed,total:tiles.length};
}
// Hexes with no echo that radar could not have seen anyway.
function hfUnknown(lat,lon,inner,range,cells,failed,sites){
  const out=[];
  for(let z=0;z<HF_ZONES.length;z++){
    const a=Math.max(inner,z?HF_ZONES[z-1].to:0),b=Math.min(range,HF_ZONES[z].to),f=HF_ZONES[z].flat;if(a>=b)continue;
    if(z===0&&!failed.length&&!sites)continue;
    const N=Math.ceil(b/(f*0.866))+1;
    for(let q=-N;q<=N;q++)for(let r=-N-N;r<=N+N;r++){
      const c=hfHexCenter(q,r,f),d=Math.hypot(c[0],c[1]);if(d<=a||d>b)continue;
      if(cells.has(z+':'+q+','+r))continue;
      const ll=hfToLL(z,c[0],c[1],lat,lon);
      if(failed.some(t=>ll[0]<=t.no&&ll[0]>=t.so&&ll[1]>=t.w&&ll[1]<=t.e)||(sites&&!hfSeen(ll[0],ll[1],sites)))out.push({z,q,r});
    }
  }
  return out;
}

// ── app state ───────────────────────────────────────────────────────────────
function hexRangeMi(){const v=S.hexRange;return v>=HF_MIN&&v<=HF_MAX?v:HF_MAX}
function hexFarOn(){return S.hexFarOn!==false}
function _hfInner(){return Math.min(S.scanRadius||80,150)}
function _hfWanted(){return hexFarOn()&&hexRangeMi()>_hfInner()}
function _hfHere(){const f=S._hexFar;return!!(f&&S.lat!=null&&Math.abs(f.lat-S.lat)<0.01&&Math.abs(f.lon-S.lon)<0.01)}
function _hfFresh(){return _hfHere()&&Date.now()-S._hexFar.at<HF_STALE_MS}
// Where the near hexes stop. Until the far read has landed they cover the whole
// scan, as before, so a failed far read leaves nothing blank.
function hexNearLimit(){
  const r=S.scanRadius||80;
  if(!hexFarOn())return r;
  const cap=Math.min(r,hexRangeMi());
  return cap>150&&!(_hfWanted()&&_hfFresh()&&!S._hexFar.partial)?cap:Math.min(cap,150);
}
function _hfHomeUv(){let m=null;try{m=typeof getSteeringMv==='function'?getSteeringMv():S.stormMovement}catch(e){}return m&&m.speed>=2?hfUv(m):null}
function hexMotionAt(dist,bear,base){
  if(dist<=75||!hexFarOn()||!_hfHere()||!S._hexFar.field)return base;
  const p=hfDest(S.lat,S.lon,dist,bear),m=hfMotion(S._hexFar.field,base?hfUv(base):null,p[0],p[1],dist,Date.now());
  return m?hfMv(m):base;
}
let _hfBusy=false,_hfRetryAt=0,_hfWindBusy=false;
async function maybeRunOuterScan(force){
  if(S.lat==null)return;
  if(!_hfWanted()){_clearOuterScan();return}
  if(S._hexFar&&!_hfHere()){S._hexFar=null;_clearOuterScan()}
  if(S._hexFar&&Date.now()-S._hexFar.at>=HF_STALE_MS){S._hexFar=null;_clearOuterScan()}
  if(S.map)renderOuterScan(S.map);
  if(_hfBusy||(!force&&(Date.now()<_hfRetryAt||(S._hexFar&&Date.now()-S._hexFar.at<HF_REFRESH_MS))))return;
  _hfBusy=true;
  const lat=S.lat,lon=S.lon,range=hexRangeMi(),inner=_hfInner(),t0=performance.now();
  try{
    const nex=S.radarSource!=='rainviewer'&&isUSLocation(lat,lon)&&!(typeof nexradBenched==='function'&&nexradBenched());
    const o={lat,lon,inner,range,minDbz:typeof _scanMinDbz==='function'?_scanMinDbz():20};
    const useNex=()=>{const b=Math.floor(Date.now()/300000);return Object.assign({},o,{zoom:7,rv:false,url:(z,x,y)=>'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/'+z+'/'+x+'/'+y+'.png?t='+b})};
    const useRv=async()=>{const f=await _fetchRvScanFrames(false);if(!f||!f.tilePath)return null;return Object.assign({},o,{zoom:6,rv:true,url:(z,x,y)=>'https://tilecache.rainviewer.com'+f.tilePath+'/256/'+z+'/'+x+'/'+y+'/2/1_1.png'})};
    let src=nex?'NEXRAD':'RainViewer',cfg=nex?useNex():await useRv(),r=cfg?await hfRead(cfg):null;
    if(nex&&r&&r.failed.length>r.total/2){const c2=await useRv(),r2=c2?await hfRead(c2):null;if(r2&&r2.failed.length<=r2.total/2){r=r2;src='RainViewer'}}
    if(S.lat!==lat||S.lon!==lon)return;
    if(!r||r.failed.length>r.total/2){_hfRetryAt=Date.now()+2*60000;console.log('[HexFar] radar unavailable; keeping the main scan only');return}
    // shading needs the US radar list; elsewhere only failed tiles are marked
    const sites=isUSLocation(lat,lon)?hfSites():null,useSites=sites&&hfSeen(lat,lon,sites)?sites:null;
    const old=S._hexFar&&_hfHere()?S._hexFar:null;
    S._hexFar={lat,lon,range,inner,at:Date.now(),src,cells:r.cells,failed:r.failed.length,partial:r.failed.length>0,
      unknown:hfUnknown(lat,lon,inner,range,r.cells,r.failed,useSites),field:old&&old.field,fieldAt:old&&old.fieldAt,arrival:null};
    console.log('[HexFar] '+r.cells.size+' hexes '+inner+'–'+range+' mi · '+src+' · '+(r.total-r.failed.length)+'/'+r.total+' tiles · '+S._hexFar.unknown.length+' shaded · '+Math.round(performance.now()-t0)+' ms');
    _hfShow();
    await _hfWinds();
  }catch(e){_hfRetryAt=Date.now()+2*60000;console.warn('[HexFar] failed',e)}
  finally{_hfBusy=false;if(S.lat!=null&&(S.lat!==lat||S.lon!==lon||hexRangeMi()!==range||_hfInner()!==inner))setTimeout(()=>maybeRunOuterScan(true),500)}
}
async function _hfWinds(){
  const f=S._hexFar;if(!f||_hfWindBusy)return;
  if(f.field&&Date.now()-f.fieldAt<HF_WIND_TTL_MS){
    // reuse unless rain has moved well away from every sampled point
    const bare=[...f.cells.values()].filter(c=>c.dbz>=30&&!hfWindAt(f.field,c.lat,c.lon,Date.now())).length;
    if(bare<10){_hfFinish(f);return}
  }
  _hfWindBusy=true;
  try{
    const pts=hfWindPoints(f.lat,f.lon,f.range,f.cells.values());
    const r=await fetch(hfWindUrl(pts),{signal:AbortSignal.timeout(20000)});
    if(!r.ok)throw new Error('HTTP '+r.status);
    f.field=hfParseWinds(await r.json(),pts);f.fieldAt=Date.now();
    console.log('[HexFar] winds at '+f.field.length+' points, '+HF_WIND_SPACING+' mi apart');
  }catch(e){console.log('[HexFar] winds unavailable: '+(e&&e.message))}
  finally{_hfWindBusy=false}
  if(S._hexFar===f)_hfFinish(f);
}
function _hfFinish(f){
  f.arrival=f.field?hfArrival(f.cells.values(),f.field,_hfHomeUv(),f.lat,f.lon,f.at,typeof getRainFloorDbz==='function'?getRainFloorDbz():25):null;
  if(f.arrival)console.log('[HexFar] farther out: '+f.arrival.lo.toFixed(1)+'–'+f.arrival.hi.toFixed(1)+' h, from '+Math.round(f.arrival.bear)+'°');
  _hfShow();
  if(typeof _syncStormScope==='function')try{_syncStormScope()}catch(e){}
}
function _hfShow(){
  if(!S.map||!S._showZones)return;
  if(S._rawScanPts&&S._rawScanPts.length&&typeof buildStormZones==='function')try{buildStormZones(S.map,S._rawScanPts)}catch(e){}
  renderOuterScan(S.map);
}
function _clearOuterScan(){
  if(S._outerScanLayer){try{S._outerScanLayer.remove()}catch(e){}S._outerScanLayer=null}
  S._hexFarDrawn=null;
}
function _hfColor(d){const e=dbzColor(d);return e}
function renderOuterScan(map){
  const f=S._hexFar;
  if(!map||!f||!S._showZones||!_hfWanted()||!_hfFresh()){_clearOuterScan();return}
  const key=[f.at,f.fieldAt||0,map._leaflet_id,f.arrival?1:0].join('|');
  if(S._hexFarDrawn===key&&S._outerScanLayer)return;
  _clearOuterScan();
  // below the near hexes (355) and only as tall as the grid lines
  if(!map.getPane('hexfar-pane')){map.createPane('hexfar-pane').style.zIndex=345}
  if(!map.getPane('hexfar-top')){const p=map.createPane('hexfar-top');p.style.zIndex=358;p.style.pointerEvents='none'}
  if(!map._hfCanvas)map._hfCanvas=L.canvas({pane:'hexfar-pane',padding:0.2});
  const lg=L.layerGroup(),base={pane:'hexfar-pane',renderer:map._hfCanvas,smoothFactor:0};
  const add=(list,style)=>{if(list.length)L.polygon(list.map(c=>[hfHexVerts(c.z,c.q,c.r,f.lat,f.lon)]),Object.assign({},base,style)).addTo(lg)};
  // one layer per zone and colour keeps thousands of hexes light on a phone
  for(let z=0;z<HF_ZONES.length;z++){
    add(f.unknown.filter(c=>c.z===z),{color:'#94a3b8',weight:0,fillColor:'#64748b',fillOpacity:0.28,interactive:false});
    const by=new Map();
    for(const c of f.cells.values())if(c.z===z){const e=_hfColor(c.dbz);if(!by.has(e))by.set(e,[]);by.get(e).push(c)}
    for(const e of [...by.keys()].sort((a,b)=>a.min-b.min)){
      const l=by.get(e);
      L.polygon(l.map(c=>[hfHexVerts(z,c.q,c.r,f.lat,f.lon)]),Object.assign({},base,{color:e.color,fillColor:e.color,fillOpacity:e.opacity,weight:0.5,opacity:0.5}))
        .on('click',ev=>_hfPopup(map,ev.latlng)).addTo(lg);
    }
  }
  const unit=mi=>S.radarMetric?Math.round(mi*1.60934)+' km':mi+' mi';
  for(const mi of new Set([...HF_ZONES.map(z=>z.to).filter(r=>r<f.range&&r>=f.inner),f.range])){
    L.circle([f.lat,f.lon],{radius:mi*1609.34,color:'#00F8FF',opacity:0.45,fill:false,weight:1,dashArray:'8 5',interactive:false,pane:'hexfar-top'}).addTo(lg);
    L.marker(hfDest(f.lat,f.lon,mi,0),{interactive:false,pane:'hexfar-top',icon:L.divIcon({className:'',iconSize:[60,14],iconAnchor:[30,7],
      html:'<div style="color:#9ff;font-size:10px;font-weight:700;text-align:center;text-shadow:0 0 3px #000,0 0 3px #000">'+unit(mi)+'</div>'})}).addTo(lg);
  }
  if(f.field)for(const s of f.field){
    const d=hfDistBear(f.lat,f.lon,s.lat,s.lon)[0];if(d<=150||d>f.range)continue;
    let c=null,cd=40;for(const x of f.cells.values()){if(x.dbz<25)continue;const e=Math.hypot(x.lat-s.lat,(x.lon-s.lon)*0.85)*69;if(e<cd){cd=e;c=x}}
    const uv=c&&hfWindAt(f.field,c.lat,c.lon,Date.now());if(!uv)continue;
    const m=hfMv(uv);if(m.speed<2)continue;
    L.marker([c.lat,c.lon],{interactive:false,pane:'hexfar-top',icon:L.divIcon({className:'',iconSize:[20,20],iconAnchor:[10,10],html:gridArrowSvg(m.direction,'#ffffff',20)})}).addTo(lg);
  }
  S._outerScanLayer=lg.addTo(map);S._hexFarDrawn=key;
}
function _hfRange(lo,hi,at){return fmtClockShort(new Date(hfRoundHalf(at+lo*3600000,false)))+' and '+fmtClockShort(new Date(hfRoundHalf(at+hi*3600000,true)))}
function _hfPopup(map,ll){
  const f=S._hexFar;if(!f)return;
  const d=hfDistBear(f.lat,f.lon,ll.lat,ll.lng)[0];let c=null;
  for(let z=0;z<HF_ZONES.length&&!c;z++){const xy=hfToXY(z,ll.lat,ll.lng,f.lat,f.lon),h=hfHexAt(xy[0],xy[1],HF_ZONES[z].flat);c=f.cells.get(z+':'+h[0]+','+h[1])||null}
  if(!c||d>f.range+9)return;
  const cat=stormCat(Math.round(c.dbz)),col=_hfColor(c.dbz).color,m=hfMotion(f.field,_hfHomeUv(),c.lat,c.lon,c.dist,Date.now()),mv=m&&hfMv(m);
  const dist=S.radarMetric?Math.round(c.dist*1.60934)+' km':Math.round(c.dist)+' mi',spd=mv&&(S.radarMetric?Math.round(mv.speed*1.60934)+' km/h':mv.speed+' mph');
  const b=f.field?hfTrace(c,f.field,_hfHomeUv(),f.lat,f.lon,f.at,HF_WIND_HOURS):null;
  let path='Path unknown: winds not loaded';
  if(b){const tol=HF_ZONES[c.z].flat/2+HF_MISS_FRAC*(b.path||c.dist);
    path=b.h&&b.mi<=tol?'Could reach you between '+_hfRange(b.h*(1-HF_SPD_ERR),b.h*(1+HF_SPD_ERR),f.at)+' if it holds together'
      :b.h&&b.mi<c.dist*0.6?'May pass about '+(S.radarMetric?Math.round(b.mi*1.609)+' km':Math.round(b.mi)+' mi')+' from you':'Not headed toward you now'}
  const row=(k,v)=>'<div style="display:flex;justify-content:space-between;gap:8px;padding:2px 0;font-size:.78em"><span style="color:#8899aa">'+k+'</span><span style="color:#e0e0e0;text-align:right">'+v+'</span></div>';
  L.popup({closeButton:true,className:'storm-popup',maxWidth:270}).setLatLng([c.lat,c.lon]).setContent('<div style="font-family:system-ui;min-width:190px">'
    +'<div style="text-align:center;font-size:1.1em;font-weight:700;color:'+col+'">'+cat.label+'</div>'
    +row('Strongest',Math.round(c.dbz)+' dBZ')+row('Movement',mv?degToDir(mv.direction)+' ('+mv.direction+'°) @ '+spd:'--')
    +row('Location',dist+' '+degToDir(c.bear)+' of you')
    +'<div style="font-size:.76em;color:#cbd5e1;margin-top:4px;text-align:center">'+path+'</div>'
    +'<div style="font-size:.62em;color:#7f8c9b;margin-top:4px;text-align:center">'+HF_ZONES[c.z].flat+'-mile hexagon · movement from winds aloft in that area</div></div>').openOn(map);
}
// One line for the rain card. Says nothing when nothing is found.
function hexFarBrief(){
  if(!_hfWanted()||!_hfFresh())return'';
  const f=S._hexFar,a=f.arrival;if(!a)return'';
  const end=f.at+a.hi*3600000;if(end<Date.now()+45*60000)return'';
  const d=x=>S.radarMetric?Math.round(x*1.609/10)*10:Math.round(x/10)*10,u=S.radarMetric?' km ':' mi ';
  const span=d(a.near)===d(a.far)?'about '+d(a.near):d(a.near)+' to '+d(a.far);
  return'Rain '+span+u+degToDir(a.bear)+' could reach you between '+_hfRange(a.lo,a.hi,f.at)+' if it holds together. Estimated from winds along its path.';
}
function setHexRange(v){
  const r=Math.max(HF_MIN,Math.min(HF_MAX,Math.round((parseInt(v,10)||HF_MAX)/10)*10));
  S.hexRange=r;try{localStorage.setItem('st_hexRange',String(r))}catch(e){}
  _hfApply();
}
function toggleHexFar(){
  S.hexFarOn=!hexFarOn();try{localStorage.setItem('st_hexFar',S.hexFarOn?'1':'0')}catch(e){}
  _hfApply();
}
function _hfApply(){
  hexFarSync();
  const f=S._hexFar;
  if(f&&(!_hfWanted()||f.range!==hexRangeMi()||f.inner!==_hfInner()))S._hexFar=null;
  _clearOuterScan();_hfShow();_hfRetryAt=0;
  if(_hfWanted())maybeRunOuterScan(true);
  if(typeof _syncStormScope==='function')try{_syncStormScope()}catch(e){}
}
function hexFarLabel(v){
  const e=document.getElementById('hex-range-label'),h=document.getElementById('hex-range-zones');
  if(e)e.textContent=S.radarMetric?Math.round(v*1.60934)+' km':v+' mi';if(h)h.textContent=hfZoneText(+v);
}
function hexFarSync(){
  const s=document.getElementById('settings-hex-range'),b=document.getElementById('settings-hexfar-toggle');
  if(s){s.value=hexRangeMi();s.disabled=!hexFarOn();s.style.opacity=hexFarOn()?1:0.4}hexFarLabel(hexRangeMi());
  if(b){const on=hexFarOn();b.textContent=on?'ON':'OFF';b.style.background=on?'rgba(34,197,94,0.15)':'rgba(255,255,255,0.04)';b.style.borderColor=on?'#22c55e':'var(--border-subtle)';b.style.color=on?'#22c55e':'var(--text-muted)'}
}
if(typeof window!=='undefined'){
  try{const v=parseInt(localStorage.getItem('st_hexRange'),10);S.hexRange=v>=HF_MIN&&v<=HF_MAX?v:HF_MAX;S.hexFarOn=localStorage.getItem('st_hexFar')!=='0'}catch(e){}
  Object.assign(window,{maybeRunOuterScan,_clearOuterScan,renderOuterScan,hexNearLimit,hexMotionAt,hexFarBrief,setHexRange,toggleHexFar,hexFarLabel,hexFarSync});
}
if(typeof module!=='undefined')module.exports={HF_ZONES,hfDistBear,hfDest,hfToXY,hfToLL,hfHexAt,hfHexCenter,hfHexVerts,hfZoneOf,hfZoneText,hfBin,hfSteer,hfWindPoints,hfWindUrl,hfParseWinds,hfWindAt,hfMotion,hfMv,hfUv,hfTrace,hfArrival,hfTiles,hfUnknown,hfSeen,hfRoundHalf};
