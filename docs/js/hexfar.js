// v8.43: FAR HEXAGON ZONES. Hexagons and storm cells used to be one radius and
// one scan. They are now separate:
//   storm cells  — S.scanRadius (80–200 mi), the main scan, cards and ETAs. Unchanged.
//   hexagons     — S.hexRange (80–450 mi): 1-mi hexes to 15 mi, 2-mi to 30, 3-mi to 150,
//                  6-mi to 300, 9-mi to 450, each holding the strongest echo inside it.
// v8.44: the main scan reads every other pixel, which would leave holes in 1-mi
// hexes, so a small full-detail read (S._fineHex) fills the closest miles. It is
// for drawing only. Without it, that area falls back to larger shapes.
// BRICK RINGS are the default shape (S.gridStyle, hexagons are the other choice):
// rings around you cut into bricks. Rings nearer you have fewer bricks, so they
// stay about 1 mi wide to 30 mi, then grow slowly. Near and far scans share one
// ring table, and a brick belongs to one of them by its middle, so none overlap.
// Past what the main scan covers, a separate coarse read (every 10 min) fills the
// hexes. It never writes S._rawScanPts / S.storms, so no card, ETA, rain-end time
// or alert can come from it.
//
// Directions: winds aloft about every 75 mi (same 850/700/500 hPa mean the app
// already steers by), carried by the pressure-map grid the app downloads anyway
// (fronts.js, 1.1° steps), so they add no request of their own. Within
// 75 mi of you a hexagon keeps the app's own (radar-measured) motion; from 75 to
// 150 mi it eases into the local winds.
//
// There is no "it could reach you by" from this data. A Dec 23 replay of 35 past
// radar times got 6 of 11 far arrivals right (chance: about 4), so it was left out,
// and arrival times inside 150 mi still use the app's own motion alone.
//
// Hexes no radar can see well (offshore, past the borders, or a tile that failed)
// are shaded as unknown. An empty far zone is never described as clear.
const HF_ZONES=[{to:15,flat:1},{to:30,flat:2},{to:150,flat:3},{to:300,flat:6},{to:450,flat:9}];
const HF_BASE=2,HF_FINE_MI=30;        // zone of the 3-mi hexes; how far the full-detail read reaches
const BK_SIZES=[[0,1,1],[30,1,1],[60,2.2,1.9],[150,5,2.9],[300,10,5],[450,14,7],[500,15,7.5]]; // miles out, brick width, depth
const BK_FINE_MI=60;                  // bricks inside this need the full-detail read
const HF_MIN=80,HF_MAX=450;
const HF_REFRESH_MS=10*60000,HF_STALE_MS=25*60000;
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
// Zones out to 150 mi use the near grid's own flat projection so its hexes line up
// with the ones the main scan draws; the far zones use true distance and bearing.
function hfToXY(zone,lat,lon,cLat,cLon){
  if(zone<=HF_BASE)return[(lon-cLon)*69.172*Math.cos(cLat*_HFD),(lat-cLat)*69.172];
  const[d,b]=hfDistBear(cLat,cLon,lat,lon);return[d*Math.sin(b*_HFD),d*Math.cos(b*_HFD)];
}
function hfToLL(zone,x,y,cLat,cLon){
  if(zone<=HF_BASE)return[cLat+y/69.172,cLon+x/(69.172*Math.cos(cLat*_HFD))];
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
// ── brick rings ──
function bkSize(d){
  let i=1;while(i<BK_SIZES.length-1&&d>BK_SIZES[i][0])i++;
  const a=BK_SIZES[i-1],b=BK_SIZES[i],k=Math.max(0,Math.min(1,(d-a[0])/(b[0]-a[0])));
  return[a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
}
function _bkBuild(from,to,size,k0){
  const e=[from];while(e[e.length-1]<to)e.push(e[e.length-1]+size(e[e.length-1])[1]);
  const f=(to-from)/(e[e.length-1]-from),out=[];         // stretch a hair so the last ring ends exactly at `to`
  for(let i=0;i<e.length-1;i++){
    const r0=from+(e[i]-from)*f,r1=from+(e[i+1]-from)*f,mid=(r0+r1)/2,n=Math.max(6,Math.round(2*Math.PI*mid/size(mid)[0]));
    out.push({r0,r1,mid,n,w:2*Math.PI/n,off:((k0+i)*2.399963)%(2*Math.PI)});
  }
  return out;
}
const _bk={};
// 'b' = full detail to 60 mi; 'c' = larger bricks there, for when that read is missing.
function bkRings(t){
  if(!_bk.b){
    const hub=r=>({r0:0,r1:r,mid:0,n:1,w:2*Math.PI,off:0}),outer=_bkBuild(BK_FINE_MI,500,bkSize,200);
    _bk.b=[hub(0.6)].concat(_bkBuild(0.6,BK_FINE_MI,bkSize,1),outer);
    _bk.c=[hub(1.2)].concat(_bkBuild(1.2,BK_FINE_MI,()=>[2.6,2],1),outer);
  }
  return _bk[t];
}
function bkAt(t,d,bear){
  const R=bkRings(t);let a=0,b=R.length-1;if(d>=R[b].r1)return null;
  while(a<b){const m=(a+b+1)>>1;if(R[m].r0<=d)a=m;else b=m-1}
  const g=R[a],x=((bear*_HFD-g.off)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);
  return[a,Math.min(g.n-1,Math.floor(x/g.w))];
}
function bkMid(t,q,r){const g=bkRings(t)[q];return[g.mid,q?((g.off+(r+.5)*g.w)/_HFD)%360:0]}
function bkVerts(t,q,r,cLat,cLon){
  const g=bkRings(t)[q],v=[];
  if(!q){for(let i=0;i<12;i++)v.push(hfDest(cLat,cLon,g.r1,i*30));return v}
  const n=Math.max(1,Math.ceil(g.w/0.1)),a=i=>(g.off+(r+i/n)*g.w)/_HFD;   // extra corners only where the curve shows
  for(let i=0;i<=n;i++)v.push(hfDest(cLat,cLon,g.r0,a(i)));
  for(let i=n;i>=0;i--)v.push(hfDest(cLat,cLon,g.r1,a(i)));
  return v;
}
// Grid lines: each ring, and the gaps between its bricks.
function bkLines(t,maxR,cLat,cLon){
  const out=[];
  for(const g of bkRings(t)){
    if(g.mid>maxR)break;
    const c=[],n=Math.max(24,Math.min(120,Math.round(g.r1*3)));for(let i=0;i<=n;i++)c.push(hfDest(cLat,cLon,g.r1,i*360/n));out.push(c);
    if(g.n>1)for(let j=0;j<g.n;j++){const b=(g.off+j*g.w)/_HFD;out.push([hfDest(cLat,cLon,g.r0,b),hfDest(cLat,cLon,g.r1,b)])}
  }
  return out;
}
function bkNearBin(raw,fine,cLat,cLon,maxR){
  const cells=new Map(),t=fine?'b':'c',R=bkRings(t);
  const add=(pts,lo,hi)=>{for(const p of pts){
    const[d,b]=hfDistBear(cLat,cLon,p.lat,p.lng);if(d<lo||d>=hi)continue;
    const h=bkAt(t,d,b);if(!h||R[h[0]].mid>maxR)continue;
    const k=h[0]+','+h[1],c=cells.get(k);
    if(c){if(p.dbz>c.maxDbz)c.maxDbz=p.dbz;c.sumDbz+=p.dbz;c.count++;continue}
    const m=bkMid(t,h[0],h[1]);
    cells.set(k,{z:t,q:h[0],r:h[1],maxDbz:p.dbz,sumDbz:p.dbz,count:1,dist:m[0],bearing:m[1]});
  }};
  if(fine)add(fine,0,BK_FINE_MI);
  add(raw,fine?BK_FINE_MI:0,1e9);
  return cells;
}
// ── either shape ──
function hfVerts(c,cLat,cLon){return typeof c.z==='string'?bkVerts(c.z,c.q,c.r,cLat,cLon):hfHexVerts(c.z,c.q,c.r,cLat,cLon)}
function hfCellText(c){
  if(typeof c.z!=='string')return'⬡ '+HF_ZONES[c.z].flat+'-mile hexagon';
  const g=bkRings(c.z)[c.q],n=x=>x<10?+x.toFixed(1):Math.round(x);
  return'🧱 '+(c.q?n(g.mid*g.w)+' × '+n(g.r1-g.r0):n(g.r1*2)+' × '+n(g.r1*2))+'-mile brick';
}
function hfShapeText(r){
  if(!gridBricks())return hfZoneText(r);
  const s=bkSize(r).map(Math.round);return'About 1 mile wide out to 30 miles, then slowly growing to about '+s[0]+' × '+s[1]+' miles at '+r+' miles';
}
function hfZoneOf(d){for(let i=0;i<HF_ZONES.length;i++)if(d<=HF_ZONES[i].to)return i;return-1}
function hfZoneText(r){return HF_ZONES.map((z,i)=>({z,from:i?HF_ZONES[i-1].to:0})).filter(o=>o.from<r).map(o=>o.from+'–'+Math.min(r,o.z.to)+' mi: '+o.z.flat+'-mile hexagons').join(' · ')}
// One radar pixel into its hexagon.
function hfBin(cells,lat,lon,dbz,cLat,cLon,inner,range,bricks){
  const[d,br]=hfDistBear(cLat,cLon,lat,lon);
  if(bricks){
    const h=bkAt('b',d,br);if(!h)return;const m=bkRings('b')[h[0]].mid;if(m<=inner||m>range)return;
    const k=h[0]+','+h[1],c=cells.get(k);if(c){c.n++;c.sum+=dbz;if(dbz>c.dbz)c.dbz=dbz;return}
    const o=bkMid('b',h[0],h[1]),ll=hfDest(cLat,cLon,o[0],o[1]);
    cells.set(k,{z:'b',q:h[0],r:h[1],dbz,sum:dbz,n:1,lat:ll[0],lon:ll[1],dist:o[0],bear:o[1]});return;
  }
  if(d<=inner||d>range)return;
  const z=hfZoneOf(d);if(z<0)return;
  const flat=HF_ZONES[z].flat,xy=hfToXY(z,lat,lon,cLat,cLon),h=hfHexAt(xy[0],xy[1],flat),k=z+':'+h[0]+','+h[1];
  const c=cells.get(k);
  if(c){c.n++;c.sum+=dbz;if(dbz>c.dbz)c.dbz=dbz;return}
  const o=hfHexCenter(h[0],h[1],flat),ll=hfToLL(z,o[0],o[1],cLat,cLon),db=hfDistBear(cLat,cLon,ll[0],ll[1]);
  cells.set(k,{z,q:h[0],r:h[1],dbz,sum:dbz,n:1,lat:ll[0],lon:ll[1],dist:db[0],bear:db[1]});
}

// The near hexes for the map: points in the flat projection, by distance zone.
// fine = full-detail points for the closest 30 mi, or null when there are none.
function hfNearZones(maxR,fine){
  if(!fine)return[{z:HF_BASE,from:-1,to:maxR,flat:HF_ZONES[HF_BASE].flat}];
  return HF_ZONES.slice(0,HF_BASE+1).map((o,z)=>({z,from:z?HF_ZONES[z-1].to:-1,to:z===HF_BASE?maxR:Math.min(maxR,o.to),flat:o.flat})).filter(o=>o.from<o.to);
}
function hfNearBin(raw,fine,cLat,cLon,maxR){
  const cells=new Map(),zones=hfNearZones(maxR,fine);
  const add=(pts,lo,hi)=>{for(const p of pts){
    const xy=hfToXY(0,p.lat,p.lng,cLat,cLon),d=Math.hypot(xy[0],xy[1]);if(d<=lo||d>hi)continue;
    const o=zones.find(k=>d<=k.to);if(!o)continue;
    const h=hfHexAt(xy[0],xy[1],o.flat),k=o.z+':'+h[0]+','+h[1],c=cells.get(k);
    if(c){if(p.dbz>c.maxDbz)c.maxDbz=p.dbz;c.sumDbz+=p.dbz;c.count++;continue}
    const m=hfHexCenter(h[0],h[1],o.flat);
    cells.set(k,{z:o.z,q:h[0],r:h[1],flat:o.flat,maxDbz:p.dbz,sumDbz:p.dbz,count:1,dist:Math.hypot(m[0],m[1]),bearing:(Math.atan2(m[0],m[1])/_HFD+360)%360});
  }};
  if(fine)add(fine,-1,HF_FINE_MI);
  add(raw,fine?HF_FINE_MI:-1,maxR);
  return cells;
}
// ── winds ───────────────────────────────────────────────────────────────────
// Mean 850/700/500 hPa wind as motion TOWARD, mph east/north (_applyAloftData's recipe).
function hfSteer(levels){
  let u=0,v=0,n=0;
  for(const l of levels){if(!Number.isFinite(l.spd)||!Number.isFinite(l.dir))continue;const a=(l.dir+180)*_HFD;u+=Math.sin(a)*l.spd;v+=Math.cos(a)*l.spd;n++}
  return n>=2?[u/n,v/n]:null;
}
// The pressure-map grid (row 0 = north) as wind samples.
function hfFieldFromGrid(g){
  if(!g||!g.wind_speed_500hPa||!g.times||!g.times.length)return null;
  const h=(g.N-1)/2,f=[];
  for(let n=0;n<g.N*g.N;n++){
    const uv=g.times.map((_,k)=>hfSteer(['850hPa','700hPa','500hPa'].map(p=>({spd:g['wind_speed_'+p][k][n],dir:g['wind_direction_'+p][k][n]}))));
    if(uv.some(Boolean))f.push({lat:g.lat+(h-Math.floor(n/g.N))*g.stepLat,lon:g.lon+(n%g.N-h)*g.stepLon,t0:g.times[0],uv});
  }
  return f.length?f:null;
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
  if(rv){try{const r=await fetch(url,{signal:netTimeout(15000)});if(!r.ok)return null;return await decodeRvRgba(await r.arrayBuffer())}catch(e){return null}}
  const img=await loadTileImage(url,20000);if(!img)return null;
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d',{willReadFrequently:true});if(!x)return null;
  try{x.drawImage(img,0,0);const d=x.getImageData(0,0,256,256).data;c.width=c.height=0;return{w:256,h:256,data:d}}catch(e){return null}
}
// Reads every tile once (one retry) straight into hexes. url(z,x,y) picks the frame.
async function hfRead(o){
  const cells=new Map(),strong=[],tiles=hfTiles(o.lat,o.lon,o.inner,o.range,o.zoom),failed=[],lut=new Map(),n=2**o.zoom;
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
    if(o.points){for(const p of pts)if(hfDistBear(o.lat,o.lon,p.la,p.lo)[0]<=o.range)o.points.push({lat:p.la,lng:p.lo,dbz:p.dbz});return}
    for(const p of pts)if(p.dbz>=40&&hfDistBear(o.lat,o.lon,p.la,p.lo)[0]<=o.range)strong.push({lat:p.la,lng:p.lo,dbz:p.dbz});   // v8.46: far storms (stormgroups.js)
    for(const p of pts)hfBin(cells,p.la,p.lo,p.dbz,o.lat,o.lon,o.inner,o.range,o.bricks);
  };
  await Promise.all(Array.from({length:6},async()=>{while(queue.length){await one(queue.shift());await new Promise(r=>setTimeout(r,0))}}));
  for(const[k,c]of cells)if(c.n<2)cells.delete(k);   // one stray pixel is noise
  return{cells,strong,failed,total:tiles.length};
}
// Hexes with no echo that radar could not have seen anyway.
function hfUnknown(lat,lon,inner,range,cells,failed,sites,bricks){
  const out=[];
  if(bricks){
    if(!failed.length&&!sites)return out;
    bkRings('b').forEach((g,q)=>{if(g.mid<=inner||g.mid>range)return;for(let r=0;r<g.n;r++){
      if(cells.has(q+','+r))continue;
      const m=bkMid('b',q,r),ll=hfDest(lat,lon,m[0],m[1]);
      if(failed.some(t=>ll[0]<=t.no&&ll[0]>=t.so&&ll[1]>=t.w&&ll[1]<=t.e)||(sites&&!hfSeen(ll[0],ll[1],sites)))out.push({z:'b',q,r});
    }});
    return out;
  }
  for(let z=0;z<HF_ZONES.length;z++){
    const a=Math.max(inner,z?HF_ZONES[z-1].to:0),b=Math.min(range,HF_ZONES[z].to),f=HF_ZONES[z].flat;if(a>=b)continue;
    if(z<=HF_BASE&&!failed.length&&!sites)continue;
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
function gridBricks(){return typeof S==='undefined'||S.gridStyle!=='hex'}
function hexFarOn(){return S.hexFarOn!==false}
function _hfInner(){return Math.min(S.scanRadius||80,150)}
function _hfWanted(){return hexFarOn()&&hexRangeMi()>_hfInner()}
function _hfHere(){const f=S._hexFar;return!!(f&&f.bricks===gridBricks()&&S.lat!=null&&Math.abs(f.lat-S.lat)<0.01&&Math.abs(f.lon-S.lon)<0.01)}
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
// ── full-detail read of the closest miles ──
function _hfDetailMi(){return gridBricks()?BK_FINE_MI:HF_FINE_MI}
function hexFinePoints(){
  if(S._lastScanWasHiRes)return S._rawScanPts;            // an HD scan already has the detail
  const f=S._fineHex;
  if(!f||!f.pts||f.mi<_hfDetailMi()||f.lat!==S.lat||f.lon!==S.lon)return null;
  // the previous read may stand in only for the moment the new one is loading
  return f.key===S.scanTime||(_hfFineBusy===S.scanTime&&Date.now()-f.at<15*60000)?f.pts:null;
}
let _hfFineBusy=0;
async function maybeFineHexes(){
  const key=S.scanTime,lat=S.lat,lon=S.lon,mi=_hfDetailMi();
  if(!key||lat==null||S._lastScanWasHiRes||_hfFineBusy===key||(S._fineHex&&S._fineHex.key===key&&S._fineHex.mi>=mi&&S._fineHex.lat===lat&&S._fineHex.lon===lon))return;
  _hfFineBusy=key;const switched=typeof radarSwitchMark==='function'?radarSwitchMark():()=>false;
  let pts=null;const t0=performance.now();
  // the same radar source the main scan ended up on, so the two always agree
  const src=(S._lastLifecycleScanMeta&&S._lastLifecycleScanMeta.source)||S.radarSource;
  try{
    const o={lat,lon,inner:0,range:mi,minDbz:typeof _scanMinDbz==='function'?_scanMinDbz():25,points:[]};
    const ep=src==='noaa'?noaaEndpoint():null,b=Math.floor(Date.now()/60000);
    if(src==='rainviewer'){const f=await _fetchRvScanFrames(false);if(f&&f.tilePath)Object.assign(o,{zoom:7,rv:true,url:(z,x,y)=>'https://tilecache.rainviewer.com'+f.tilePath+'/256/'+z+'/'+x+'/'+y+'/2/1_1.png'})}
    else if(ep)Object.assign(o,{zoom:8,url:(z,x,y)=>_noaaWmsUrl(ep,z,x,y)});
    else if(src==='nexrad')Object.assign(o,{zoom:8,url:(z,x,y)=>'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/'+z+'/'+x+'/'+y+'.png?t='+b});
    if(o.url){const r=await hfRead(o);if(!r.failed.length)pts=o.points;console.log('[HexFine] '+o.points.length+' points · '+src+' · '+(r.total-r.failed.length)+'/'+r.total+' tiles · '+Math.round(performance.now()-t0)+' ms')}
  }catch(e){console.warn('[HexFine] failed',e)}
  if(_hfFineBusy===key)_hfFineBusy=0;
  if(S.lat!==lat||S.lon!==lon||S.scanTime!==key||switched())return;
  S._fineHex={key,mi,lat,lon,at:Date.now(),pts};
  if(S.map&&S._showZones)try{buildStormZones(S.map,S._rawScanPts)}catch(e){}
}
let _hfBusy=false,_hfRetryAt=0;
// v8.79: which radar the outer scan should be read from. Another one than last time (you switched,
// or NEXRAD went down) makes it due now, not when its 10 minutes are up.
function _hfWantSrc(lat,lon){return S.radarSource!=='rainviewer'&&isUSLocation(lat,lon)&&!(typeof nexradBenched==='function'&&nexradBenched())?'us':'rv'}
// You switched radars: drop what the old one drew past the main scan, and its close-up detail.
function hexFarForget(){S._hexFar=null;S._fineHex=null;_hfRetryAt=0;_clearOuterScan();if(typeof sgRedraw==='function')sgRedraw()}
async function maybeRunOuterScan(force){
  if(S.lat==null)return;
  if(!_hfWanted()){_clearOuterScan();return}
  if(S._hexFar&&!_hfHere()){S._hexFar=null;_clearOuterScan()}
  if(S._hexFar&&Date.now()-S._hexFar.at>=HF_STALE_MS){S._hexFar=null;_clearOuterScan()}
  if(S.map)renderOuterScan(S.map);
  if(_hfBusy||(!force&&(Date.now()<_hfRetryAt||(S._hexFar&&S._hexFar.want===_hfWantSrc(S.lat,S.lon)&&Date.now()-S._hexFar.at<HF_REFRESH_MS))))return;
  _hfBusy=true;
  const lat=S.lat,lon=S.lon,range=hexRangeMi(),inner=_hfInner(),bricks=gridBricks(),want=_hfWantSrc(lat,lon),t0=performance.now();
  try{
    const nex=want==='us';
    const o={lat,lon,inner,range,bricks,minDbz:typeof _scanMinDbz==='function'?_scanMinDbz():20};
    const useNex=()=>{const b=Math.floor(Date.now()/300000);return Object.assign({},o,{zoom:7,rv:false,url:(z,x,y)=>'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/'+z+'/'+x+'/'+y+'.png?t='+b})};
    const useRv=async()=>{const f=await _fetchRvScanFrames(false);if(!f||!f.tilePath)return null;return Object.assign({},o,{zoom:6,rv:true,url:(z,x,y)=>'https://tilecache.rainviewer.com'+f.tilePath+'/256/'+z+'/'+x+'/'+y+'/2/1_1.png'})};
    let src=nex?'NEXRAD':'RainViewer',cfg=nex?useNex():await useRv(),r=cfg?await hfRead(cfg):null;
    if(nex&&r&&r.failed.length>r.total/2){const c2=await useRv(),r2=c2?await hfRead(c2):null;if(r2&&r2.failed.length<=r2.total/2){r=r2;src='RainViewer'}}
    if(S.lat!==lat||S.lon!==lon||gridBricks()!==bricks||_hfWantSrc(lat,lon)!==want)return;
    if(!r||r.failed.length>r.total/2){_hfRetryAt=Date.now()+2*60000;console.log('[HexFar] radar unavailable; keeping the main scan only');return}
    // shading needs the US radar list; elsewhere only failed tiles are marked
    const sites=isUSLocation(lat,lon)?hfSites():null,useSites=sites&&hfSeen(lat,lon,sites)?sites:null;
    const old=S._hexFar&&_hfHere()?S._hexFar:null;
    S._hexFar={lat,lon,range,inner,bricks,at:Date.now(),src,want,cells:r.cells,storms:typeof sgFarGroup==='function'?sgFarGroup(r.strong,lat,lon):[],failed:r.failed.length,partial:r.failed.length>0,
      unknown:hfUnknown(lat,lon,inner,range,r.cells,r.failed,useSites,bricks),field:old&&old.field,fieldAt:old&&old.fieldAt};
    console.log('[HexFar] '+r.cells.size+(bricks?' bricks ':' hexes ')+inner+'–'+range+' mi · '+src+' · '+(r.total-r.failed.length)+'/'+r.total+' tiles · '+S._hexFar.unknown.length+' shaded · '+Math.round(performance.now()-t0)+' ms');
    _hfShow();
    hexFarWinds();
    if(!S._hexFar.field&&typeof maybeFetchPressureGrid==='function')maybeFetchPressureGrid();
  }catch(e){_hfRetryAt=Date.now()+2*60000;console.warn('[HexFar] failed',e)}
  finally{_hfBusy=false;if(S.lat!=null&&(S.lat!==lat||S.lon!==lon||hexRangeMi()!==range||_hfInner()!==inner||gridBricks()!==bricks||_hfWantSrc(lat,lon)!==want))setTimeout(()=>maybeRunOuterScan(true),500)}
}
// Also called by fronts.js when a new grid lands.
function hexFarWinds(){
  const f=S._hexFar,g=S._pgrid;if(!f||!g||f.fieldAt===g.fetchedAt)return;
  if(Math.abs(g.lat-f.lat)>1||Math.abs(g.lon-f.lon)>1)return;
  const w=hfFieldFromGrid(g);if(!w)return;
  f.field=w;f.fieldAt=g.fetchedAt;
  console.log('[HexFar] winds at '+w.length+' points from the pressure grid');
  _hfShow();
}
function _hfShow(){
  if(typeof sgRedraw==='function')sgRedraw();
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
  const key=[f.at,f.fieldAt||0,map._leaflet_id].join('|');
  if(S._hexFarDrawn===key&&S._outerScanLayer)return;
  _clearOuterScan();
  // below the near hexes (355) and only as tall as the grid lines
  if(!map.getPane('hexfar-pane')){map.createPane('hexfar-pane').style.zIndex=345}
  if(!map.getPane('hexfar-top')){const p=map.createPane('hexfar-top');p.style.zIndex=358;p.style.pointerEvents='none'}
  if(!map._hfCanvas)map._hfCanvas=L.canvas({pane:'hexfar-pane',padding:0.2});
  const lg=L.layerGroup(),base={pane:'hexfar-pane',renderer:map._hfCanvas,smoothFactor:0};
  const add=(list,style)=>{if(list.length)L.polygon(list.map(c=>[hfVerts(c,f.lat,f.lon)]),Object.assign({},base,style)).addTo(lg)};
  // one layer per zone and colour keeps thousands of hexes light on a phone
  for(const z of f.bricks?['b']:HF_ZONES.map((_,i)=>i)){
    add(f.unknown.filter(c=>c.z===z),{color:'#94a3b8',weight:0,fillColor:'#64748b',fillOpacity:0.28,interactive:false});
    const by=new Map();
    for(const c of f.cells.values())if(c.z===z){const e=_hfColor(c.dbz);if(!by.has(e))by.set(e,[]);by.get(e).push(c)}
    for(const e of [...by.keys()].sort((a,b)=>a.min-b.min)){
      const l=by.get(e);
      L.polygon(l.map(c=>[hfVerts(c,f.lat,f.lon)]),Object.assign({},base,{color:e.color,fillColor:e.color,fillOpacity:e.opacity,weight:0.5,opacity:0.5}))
        .on('click',ev=>_hfPopup(map,ev.latlng)).addTo(lg);
    }
  }
  const unit=mi=>S.radarMetric?Math.round(mi*1.60934)+' km':mi+' mi';
  for(const mi of new Set([...[150,300].filter(r=>r<f.range&&r>=f.inner),f.range])){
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
function _hfPopup(map,ll){
  const f=S._hexFar;if(!f)return;
  const[d,b]=hfDistBear(f.lat,f.lon,ll.lat,ll.lng);let c=null;
  if(f.bricks){const h=bkAt('b',d,b);c=h&&f.cells.get(h[0]+','+h[1])||null}
  else for(let z=0;z<HF_ZONES.length&&!c;z++){const xy=hfToXY(z,ll.lat,ll.lng,f.lat,f.lon),h=hfHexAt(xy[0],xy[1],HF_ZONES[z].flat);c=f.cells.get(z+':'+h[0]+','+h[1])||null}
  if(!c||d>f.range+9)return;
  const cat=stormCat(Math.round(c.dbz)),col=_hfColor(c.dbz).color,m=hfMotion(f.field,_hfHomeUv(),c.lat,c.lon,c.dist,Date.now()),mv=m&&hfMv(m);
  const dist=S.radarMetric?Math.round(c.dist*1.60934)+' km':Math.round(c.dist)+' mi',spd=mv&&(S.radarMetric?Math.round(mv.speed*1.60934)+' km/h':mv.speed+' mph');
  const row=(k,v)=>'<div style="display:flex;justify-content:space-between;gap:8px;padding:2px 0;font-size:.78em"><span style="color:#8899aa">'+k+'</span><span style="color:#e0e0e0;text-align:right">'+v+'</span></div>';
  L.popup({closeButton:true,className:'storm-popup',maxWidth:200,autoPanPaddingTopLeft:[58,12],autoPanPaddingBottomRight:[58,12]}).setLatLng([c.lat,c.lon]).setContent('<div style="font-family:system-ui;min-width:170px">'
    +'<div style="text-align:center;font-size:1.1em;font-weight:700;color:'+col+'">'+cat.label+'</div>'
    +row('Strongest',Math.round(c.dbz)+' dBZ')+row('Movement',mv?degToDir(mv.direction)+' ('+mv.direction+'°) @ '+spd:'--')
    +row('Location',dist+' '+degToDir(c.bear)+' of you')
    +'<div style="font-size:.62em;color:#7f8c9b;margin-top:4px;text-align:center">'+hfCellText(c)+' '+(mv?'· movement from winds aloft in that area':'· winds not loaded yet')+'</div></div>').openOn(map);
}
function setHexRange(v){
  const r=Math.max(HF_MIN,Math.min(HF_MAX,Math.round((parseInt(v,10)||HF_MAX)/10)*10));
  S.hexRange=r;try{localStorage.setItem('st_hexRange',String(r))}catch(e){}
  _hfApply();
}
function setGridStyle(v){
  S.gridStyle=v==='hex'?'hex':'bricks';try{localStorage.setItem('st_gridStyle',S.gridStyle)}catch(e){}
  _hfApply();
}
function toggleHexFar(){
  S.hexFarOn=!hexFarOn();try{localStorage.setItem('st_hexFar',S.hexFarOn?'1':'0')}catch(e){}
  _hfApply();
}
function _hfApply(){
  hexFarSync();
  const f=S._hexFar;
  if(f&&(!_hfWanted()||f.range!==hexRangeMi()||f.inner!==_hfInner()||f.bricks!==gridBricks()))S._hexFar=null;
  _clearOuterScan();_hfShow();_hfRetryAt=0;
  if(_hfWanted())maybeRunOuterScan(true);
}
function hexFarLabel(v){
  const e=document.getElementById('hex-range-label'),h=document.getElementById('hex-range-zones');
  if(e)e.textContent=S.radarMetric?Math.round(v*1.60934)+' km':v+' mi';if(h)h.textContent=hfShapeText(+v);
}
function hexFarSync(){
  const s=document.getElementById('settings-hex-range'),b=document.getElementById('settings-hexfar-toggle');
  const m=document.getElementById('settings-sg-show');if(m)m.value=sgShowAll()?'all':'spread';
  const g=document.getElementById('settings-grid-style');if(g)g.value=gridBricks()?'bricks':'hex';
  if(s){s.value=hexRangeMi();s.disabled=!hexFarOn();s.style.opacity=hexFarOn()?1:0.4}hexFarLabel(hexRangeMi());
  if(b){const on=hexFarOn();b.textContent=on?'ON':'OFF';b.style.background=on?'rgba(34,197,94,0.15)':'rgba(255,255,255,0.04)';b.style.borderColor=on?'#22c55e':'var(--border-subtle)';b.style.color=on?'#22c55e':'var(--text-muted)'}
}
if(typeof window!=='undefined'){
  try{const v=parseInt(localStorage.getItem('st_hexRange'),10);S.hexRange=v>=HF_MIN&&v<=HF_MAX?v:HF_MAX;S.hexFarOn=localStorage.getItem('st_hexFar')!=='0';S.gridStyle=localStorage.getItem('st_gridStyle')==='hex'?'hex':'bricks'}catch(e){}
  Object.assign(window,{gridBricks,setGridStyle,bkNearBin,bkLines,hfVerts,hfCellText,hfNearZones,hfNearBin,hexFinePoints,maybeFineHexes,maybeRunOuterScan,hexFarForget,_clearOuterScan,renderOuterScan,hexNearLimit,hexMotionAt,hexFarWinds,setHexRange,toggleHexFar,hexFarLabel,hexFarSync});
}
if(typeof module!=='undefined')module.exports={bkSize,bkRings,bkAt,bkMid,bkVerts,bkLines,bkNearBin,hfVerts,hfCellText,HF_ZONES,hfNearZones,hfNearBin,hfDistBear,hfDest,hfToXY,hfToLL,hfHexAt,hfHexCenter,hfHexVerts,hfZoneOf,hfZoneText,hfBin,hfSteer,hfFieldFromGrid,hfWindAt,hfMotion,hfMv,hfUv,hfTiles,hfUnknown,hfSeen};
