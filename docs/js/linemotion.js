// StormTracker — MEASURED line motion (v7.55)
//
// The LINE arrow used to be the Corfidi downwind vector alone. The first live
// play-test (Pensacola, 2026-12-04, two real scans 30 min apart) measured the
// rain shield moving NNE ~25 mph while Corfidi said NE 49 mph: right for
// cold-pool-driven bow echoes, wrong for the stratiform/embedded band actually
// overhead. So the line is now MEASURED, and Corfidi is the fallback ("est.")
// until two comparable scans exist.
//
// HOW: each full scan's echoes (≥20 dBZ) are binned onto a 4-mi grid and box-
// blurred over ~20 mi. The blur is the point — it erases individual cells, so
// what is left is the ENVELOPE of the rain area, and the offset that best
// lines up two envelopes is how the system itself moved. (motion.js measures
// CELL motion the other way round: small blocks, no blur, median of many.)
// The best offset is found by normalised cross-correlation over every shift
// up to 80 mph, refined to sub-bin precision with a parabola through the peak.
//
// Scans are dated by when the RADAR IMAGE was valid (now − radar age), not by
// when the app scanned, so two scans of the same radar frame are not mistaken
// for "nothing moved" — they are simply not paired.
// Tuning below is app tuning, not published values. The 20-min minimum pair
// gap comes from the live run: 10-min pairs moved ~1 bin (4 mi), and their
// speeds scattered 14-28 mph around a 23 mph 30-min truth.
const _LM_BIN=4,_LM_BLUR=2,_LM_R=220,_LM_MIN_DBZ=20,_LM_MAX_MPH=80;
const _LM_MIN_DT_MIN=20,_LM_MAX_DT_MIN=75,_LM_MIN_BINS=20,_LM_MIN_R=0.5,_LM_STALE_MS=90*60000;
// v7.89: plausibility. The frame mosaic reaches ~180 mi out and the search box
// allows ~113 mph on the diagonal, so a few far-off edge echoes once produced
// "LINE 82 mph" with no rain inside the 200 mi scan and 44 mph winds aloft.
// A rain area's envelope can run ahead of the mean wind (new cells forming on
// its leading edge), but not at ~2x it. App tuning, not measured biology:
const _LM_CAP_MULT=1.5,_LM_CAP_ADD=10,_LM_HARD_MAX_MPH=75,_LM_DEFAULT_IN_MI=200;
const _LM={prev:null,result:null};
function _lmGrid(snap,refLat,refLon,inMi){
  const N=Math.ceil(2*_LM_R/_LM_BIN),g=new Float32Array(N*N);
  const kx=69.17*Math.cos(refLat*Math.PI/180),ky=69.0;let n=0,nIn=0;
  const in2=(inMi||_LM_R)*(inMi||_LM_R);
  for(let i=0;i<snap.lat.length;i++){
    const ex=(snap.lon[i]-refLon)*kx,ny=(snap.lat[i]-refLat)*ky;
    const x=Math.floor((ex+_LM_R)/_LM_BIN),y=Math.floor((ny+_LM_R)/_LM_BIN);
    if(x<0||y<0||x>=N||y>=N)continue;const j=y*N+x,v=snap.dbz[i]-_LM_MIN_DBZ+1;
    if(v>g[j]){if(!g[j]){n++;if(ex*ex+ny*ny<=in2)nIn++}g[j]=v}
  }
  // separable box blur, radius _LM_BLUR bins
  const t=new Float32Array(N*N),o=new Float32Array(N*N),r=_LM_BLUR;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0;for(let k=-r;k<=r;k++){const xx=x+k;if(xx>=0&&xx<N)s+=g[y*N+xx]}t[y*N+x]=s}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0;for(let k=-r;k<=r;k++){const yy=y+k;if(yy>=0&&yy<N)s+=t[yy*N+x]}o[y*N+x]=s}
  return{g:o,N,n,nIn};
}
// Fastest a rain envelope can plausibly move, from the winds we have
function _lmSpeedCap(){
  let ref=0;
  try{const cv=(typeof corfidiVectors==='function')?corfidiVectors():null;
    // the cloud-layer MEAN wind, not Corfidi's downwind vector: that vector is
    // itself the (often too fast) estimate being sanity-checked
    if(cv){ref=Math.max(ref,cv.mean&&cv.mean.speed||0)}}catch(e){}
  try{const st=(typeof steeringNow==='function')?steeringNow():null;if(st)ref=Math.max(ref,st.speed||0)}catch(e){}
  return ref>0?Math.min(_LM_HARD_MAX_MPH,_LM_CAP_MULT*ref+_LM_CAP_ADD):_LM_HARD_MAX_MPH;
}
function _lmCorrelate(A,B,maxShift){
  const N=A.N,a=A.g,b=B.g;let ma=0,mb=0;
  for(let i=0;i<N*N;i++){ma+=a[i];mb+=b[i]}ma/=N*N;mb/=N*N;
  let sa=0,sb=0;for(let i=0;i<N*N;i++){sa+=(a[i]-ma)**2;sb+=(b[i]-mb)**2}
  const norm=Math.sqrt(sa*sb)||1,W=2*maxShift+1,sc=new Float32Array(W*W);
  let best=-2,bx=0,by=0;
  for(let dy=-maxShift;dy<=maxShift;dy++)for(let dx=-maxShift;dx<=maxShift;dx++){
    let s=0;
    for(let y=Math.max(0,-dy);y<Math.min(N,N-dy);y++){const r1=y*N,r2=(y+dy)*N+dx;
      for(let x=Math.max(0,-dx);x<Math.min(N,N-dx);x++)s+=(a[r1+x]-ma)*(b[r2+x]-mb)}
    s/=norm;sc[(dy+maxShift)*W+dx+maxShift]=s;if(s>best){best=s;bx=dx;by=dy}
  }
  // sub-bin refinement: parabola through the peak and its two neighbours
  const at=(dx,dy)=>{const X=dx+maxShift,Y=dy+maxShift;return(X<0||Y<0||X>=W||Y>=W)?null:sc[Y*W+X]};
  const para=(m,c,p)=>(m==null||p==null)?0:Math.max(-0.5,Math.min(0.5,(m-p)/(2*(m-2*c+p)||1)));
  return{r:best,dx:bx+para(at(bx-1,by),best,at(bx+1,by)),dy:by+para(at(bx,by-1),best,at(bx,by+1)),edge:Math.abs(bx)===maxShift||Math.abs(by)===maxShift};
}
// Measure the envelope motion between two snapshots (A older than B).
function _lmMeasure(P,snap,source){
  const dtMin=(snap.vt-P.vt)/60000;
  // only rain inside the scan radius may define "the line" you are shown
  const inMi=Math.min(_LM_R,(typeof S!=='undefined'&&S.scanRadius>0)?S.scanRadius:_LM_DEFAULT_IN_MI);
  const A=_lmGrid(P,P.refLat,P.refLon,inMi),B=_lmGrid(snap,P.refLat,P.refLon,inMi);
  if(A.n<_LM_MIN_BINS||B.n<_LM_MIN_BINS){console.log('[LineMotion] '+source+': too little rain to measure ('+A.n+'/'+B.n+' bins)');return null}
  if(A.nIn<_LM_MIN_BINS||B.nIn<_LM_MIN_BINS){console.log('[LineMotion] '+source+': too little rain within '+inMi+' mi ('+A.nIn+'/'+B.nIn+' bins)');return null}
  const m=Math.ceil(_LM_MAX_MPH*dtMin/60/_LM_BIN);
  const c=_lmCorrelate(A,B,m);
  const ex=c.dx*_LM_BIN,ny=c.dy*_LM_BIN,mph=Math.hypot(ex,ny)/(dtMin/60);
  const dir=(Math.atan2(ex,ny)*180/Math.PI+360)%360;
  const cap=_lmSpeedCap(),tooFast=mph>cap;
  const out={direction:Math.round(dir),speed:Math.round(mph),r:+c.r.toFixed(2),dtMin:+dtMin.toFixed(1),vt:snap.vt,bins:B.n,binsIn:B.nIn,capMph:Math.round(cap),source,refLat:snap.refLat,refLon:snap.refLon,ok:c.r>=_LM_MIN_R&&!c.edge&&!tooFast};
  // the newest valid measurement wins, whichever path produced it
  if(out.ok&&(!_LM.result||out.vt>_LM.result.vt||(out.vt===_LM.result.vt&&source==='scans'&&_LM.result.source==='frames')))_LM.result=out;
  console.log('[LineMotion] '+source+': '+(out.ok?'':'rejected ')+out.direction+'°/'+out.speed+'mph r='+out.r+' over '+out.dtMin+'min ('+out.bins+' bins)'+(c.edge?' · peak at search edge':'')+(tooFast?' · faster than the winds allow (cap '+Math.round(cap)+' mph)':''));
  return out;
}
// pts: [{lat,lng,dbz}] · meta: {vt (ms, radar valid time), src, hiRes, refLat, refLon}
function lineMotionOnScan(pts,meta){
  if(!pts||!meta||!isFinite(meta.vt))return null;
  const keep=pts.filter(p=>p.dbz>=_LM_MIN_DBZ);
  const snap={vt:meta.vt,src:meta.src||'',hiRes:!!meta.hiRes,refLat:meta.refLat,refLon:meta.refLon,
    lat:Float32Array.from(keep,p=>p.lat),lon:Float32Array.from(keep,p=>p.lng),dbz:Float32Array.from(keep,p=>p.dbz)};
  const P=_LM.prev;let out=null;
  const same=P&&P.src===snap.src&&P.hiRes===snap.hiRes&&Math.abs(P.refLat-snap.refLat)<0.1&&Math.abs(P.refLon-snap.refLon)<0.1;
  const dtMin=P?(snap.vt-P.vt)/60000:0;
  if(same&&dtMin>=_LM_MIN_DT_MIN&&dtMin<=_LM_MAX_DT_MIN)out=_lmMeasure(P,snap,'scans');
  // keep the OLDER baseline when frames come too close together, so a fast
  // refresh cadence still compares scans far enough apart to see motion
  if(!same||!P||dtMin>=_LM_MIN_DT_MIN||dtMin<0){_LM.prev=snap;_lmSave(snap)}
  return out;
}
// The baseline survives a relaunch (full rescans are hourly by default, so
// without this every launch would wait up to an hour for its first measurement).
// Stored as one pseudo-point per 4-mi bin — the grid only keeps the per-bin
// max anyway — which is ~15 KB instead of the full scan.
function _lmSave(snap){
  try{
    const kx=69.17*Math.cos(snap.refLat*Math.PI/180),ky=69.0,bins=new Map();
    for(let i=0;i<snap.lat.length;i++){
      const x=Math.floor(((snap.lon[i]-snap.refLon)*kx+_LM_R)/_LM_BIN),y=Math.floor(((snap.lat[i]-snap.refLat)*ky+_LM_R)/_LM_BIN),k=x*10000+y;
      if(!(bins.get(k)>=snap.dbz[i]))bins.set(k,snap.dbz[i]);
    }
    const pts=[];for(const[k,d]of bins){const x=Math.floor(k/10000),y=k%10000;
      pts.push(+(snap.refLat+((y+0.5)*_LM_BIN-_LM_R)/ky).toFixed(4),+(snap.refLon+((x+0.5)*_LM_BIN-_LM_R)/kx).toFixed(4),Math.round(d))}
    localStorage.setItem('st_lmPrev',JSON.stringify({vt:snap.vt,src:snap.src,hiRes:snap.hiRes,refLat:snap.refLat,refLon:snap.refLon,p:pts}));
  }catch(e){}
}
(function _lmRestore(){
  try{
    if(typeof localStorage==='undefined')return;
    const j=JSON.parse(localStorage.getItem('st_lmPrev'));if(!j||!j.p)return;
    if(Date.now()-j.vt>_LM_MAX_DT_MIN*60000)return;
    const n=j.p.length/3,lat=new Float32Array(n),lon=new Float32Array(n),dbz=new Float32Array(n);
    for(let i=0;i<n;i++){lat[i]=j.p[3*i];lon[i]=j.p[3*i+1];dbz[i]=j.p[3*i+2]}
    _LM.prev={vt:j.vt,src:j.src,hiRes:j.hiRes,refLat:j.refLat,refLon:j.refLon,lat,lon,dbz};
  }catch(e){}
})();
function lineMotionNow(){
  const r=_LM.result;if(!r)return null;
  if(Date.now()-r.vt>_LM_STALE_MS)return null;
  if(typeof S!=='undefined'&&S.lat!=null&&(Math.abs(S.lat-r.refLat)>0.1||Math.abs(S.lon-r.refLon)>0.1))return null;
  return r;
}
// ── From the radar ANIMATION frames (owner's idea) ──────────────────────────
// RainViewer keeps ~2 h of past frames, 10 min apart. Comparing the newest past
// frame with the one ~45 min earlier measures the line the moment the app opens,
// instead of waiting for a second full scan. Reuses motion.js's tile mosaic
// (2x2 tiles at z7 ≈ 360 mi across, centred on the user) — only 8 small tiles.
// Same blurred-envelope correlation as the scan path; individual cells popping
// up or dying matter little once the field is blurred to ~20 mi.
const _LMF_TARGET_MIN=45,_LMF_MIN_GAP_MS=5*60000;
function _lmfSnap(grid,tx0,ty0,z,vt,refLat,refLon){
  // 4x4-pixel max-pool first (~2.6 mi at z7), then one pseudo-point per pool
  const lat=[],lon=[],dbz=[],P=4;
  for(let y=0;y<grid.H;y+=P)for(let x=0;x<grid.W;x+=P){
    let m=0;for(let j=0;j<P;j++)for(let i=0;i<P;i++){const v=grid.g[(y+j)*grid.W+x+i];if(v>m)m=v}
    if(m<_LM_MIN_DBZ)continue;
    const ll=_fmPxToLatLon(tx0*256+x+P/2,ty0*256+y+P/2,z);lat.push(ll[0]);lon.push(ll[1]);dbz.push(m);
  }
  return{vt,src:'frames',hiRes:false,refLat,refLon,lat:Float32Array.from(lat),lon:Float32Array.from(lon),dbz:Float32Array.from(dbz)};
}
async function lineMotionFromFrames(lat,lon){
  if(typeof _fetchRvScanFrames!=='function'||typeof _fmFetchGrid!=='function')return null;
  const rv=await _fetchRvScanFrames(false);
  const past=(rv&&rv.frames||[]).filter(f=>f&&f.path&&!/nowcast/.test(f.path));
  if(past.length<2){console.log('[LineMotion] frames: need 2 past frames');return null}
  const B=past[past.length-1];
  let A=past[0],bestErr=1e9;
  for(const f of past.slice(0,-1)){const e=Math.abs((B.time-f.time)/60-_LMF_TARGET_MIN);if(e<bestErr){bestErr=e;A=f}}
  const z=(typeof _FM_ZOOM_DEFAULT!=='undefined')?_FM_ZOOM_DEFAULT:7,T=(typeof _FM_TILES!=='undefined')?_FM_TILES:2,n=Math.pow(2,z);
  const fx=(lon+180)/360*n,fy=(1-Math.log(Math.tan(lat*Math.PI/180)+1/Math.cos(lat*Math.PI/180))/Math.PI)/2*n;
  const tx0=Math.max(0,Math.min(n-T,Math.round(fx-T/2))),ty0=Math.max(0,Math.min(n-T,Math.round(fy-T/2)));
  const [gA,gB]=await Promise.all([_fmFetchGrid(A.path,z,tx0,ty0,T),_fmFetchGrid(B.path,z,tx0,ty0,T)]);
  if(!gA||!gB){console.log('[LineMotion] frames: tiles unavailable');return null}
  if(typeof S!=='undefined'&&!_lmNearby(lat,lon,S.lat,S.lon))return null;
  return _lmMeasure(_lmfSnap(gA,tx0,ty0,z,A.time*1000,lat,lon),_lmfSnap(gB,tx0,ty0,z,B.time*1000,lat,lon),'frames');
}
function _lmNearby(lat,lon,otherLat,otherLon){
  if(![lat,lon,otherLat,otherLon].every(Number.isFinite))return false;
  return Math.hypot((lat-otherLat)*69,(lon-otherLon)*69.17*Math.cos(lat*Math.PI/180))<=0.1;
}
function maybeLineMotionFromFrames(){
  if(typeof S==='undefined'||S.lat==null||_LM.fRunning)return;
  if(_LM.fLastAt&&Date.now()-_LM.fLastAt<_LMF_MIN_GAP_MS&&_lmNearby(_LM.fLat,_LM.fLon,S.lat,S.lon))return;
  _LM.fRunning=true;_LM.fLastAt=Date.now();_LM.fLat=S.lat;_LM.fLon=S.lon;
  const lat=S.lat,lon=S.lon;
  lineMotionFromFrames(lat,lon).then(r=>{
    if(r&&r.ok&&_lmNearby(lat,lon,S.lat,S.lon)){
      if(typeof drawMiniSonar==='function')try{drawMiniSonar()}catch(e){}
      if(typeof refreshRainClock==='function')try{refreshRainClock(true)}catch(e){}
    }
  }).catch(e=>console.log('[LineMotion] frames failed: '+(e&&e.message))).finally(()=>{_LM.fRunning=false;if(!_lmNearby(lat,lon,S.lat,S.lon))maybeLineMotionFromFrames()});
}
// Location change: drop the ANSWER, keep the baseline — boot also runs the
// location reset, and wiping the baseline there would defeat the relaunch
// restore. The baseline can't pair across places anyway (ref check above).
function lineMotionReset(lat,lon){
  const r=_LM.result;
  if(r&&(!_lmNearby(lat,lon,r.refLat,r.refLon)||Date.now()-r.vt>_LM_STALE_MS))_LM.result=null;
  if(!_lmNearby(lat,lon,_LM.fLat,_LM.fLon))_LM.fLastAt=0;
}
if(typeof module!=='undefined'&&module.exports)module.exports={lineMotionOnScan,lineMotionNow,lineMotionReset,_LM,_lmMeasure,_lmSpeedCap};
