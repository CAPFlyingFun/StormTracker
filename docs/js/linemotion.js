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
const _LM_MIN_DT_MIN=20,_LM_MAX_DT_MIN=75,_LM_SCAN_MIN_DT=15,_LM_SCAN_MAX_DT=30,_LM_MIN_BINS=20,_LM_MIN_R=0.5,_LM_STALE_MS=90*60000;
// v7.89: plausibility. The frame mosaic reaches ~180 mi out and the search box
// allows ~113 mph on the diagonal, so a few far-off edge echoes once produced
// "LINE 82 mph" with no rain inside the 200 mi scan and 44 mph winds aloft.
// A rain area's envelope can run ahead of the mean wind (new cells forming on
// its leading edge), but not at ~2x it. App tuning, not measured biology:
const _LM_CAP_MULT=1.5,_LM_CAP_ADD=10,_LM_HARD_MAX_MPH=75,_LM_DEFAULT_IN_MI=200;
// v8.56: with measured winds the limit follows them, up to 100 mph. A flat 75
// blanked the LINE at the lodge on Dec 24: the rain ran 77-80 mph under 70 mph
// storm-level winds. 75 stays the limit when there are no winds to compare with.
const _LM_WIND_MAX_MPH=100;
// v7.98 (Dec 13 line-motion lab, owner's call: RainViewer by default, works
// worldwide). The envelope compared 45-50 min apart read 4-11 mph while cells
// ran ENE ~40 mph: over that long a gap the cores change shape and only the
// near-stationary shield still lines up. Measured on the same storms:
//   all rain >=20 dBZ, ~20-mi blur, 50 min ......... 7-11 mph
//   cores >=30 dBZ, 2-mi bins, light blur, 20 min .. 27-40 mph toward 59-68°
// (owner's RadarScope loop: cores ~40 mph toward 55-65°; NEXRAD pair agreed).
// So LINE now follows the heavier cores over 20-min pairs of RainViewer frames
// and takes the median of every such pair in the last hour. App tuning.
const _LM_CORE={bin:2,blur:1,minDbz:30,R:180};
// light-rain regimes (London, Dec 13: too few >=30 dBZ bins) use all rain from
// 20 dBZ, still over 20-min pairs rather than falling back to the wind estimate
const _LM_LIGHT={bin:2,blur:1,minDbz:20,R:180};
const _LMF_PAIR_MIN=20,_LMF_PAIR_TOL=3,_LMF_SPAN_MIN=70,_LMF_MIN_PAIRS=2,_LMF_KEEP_MS=20*60000;
const _LM={prev:null,result:null};
function _lmGrid(snap,refLat,refLon,inMi,cfg){
  const BIN=cfg&&cfg.bin||_LM_BIN,BLUR=cfg&&cfg.blur!=null?cfg.blur:_LM_BLUR,MIN=cfg&&cfg.minDbz||_LM_MIN_DBZ,RR=cfg&&cfg.R||_LM_R;
  const N=Math.ceil(2*RR/BIN),g=new Float32Array(N*N);
  const kx=69.17*Math.cos(refLat*Math.PI/180),ky=69.0;let n=0,nIn=0;
  const in2=(inMi||RR)*(inMi||RR);
  for(let i=0;i<snap.lat.length;i++){
    if(snap.dbz[i]<MIN)continue;
    const ex=(snap.lon[i]-refLon)*kx,ny=(snap.lat[i]-refLat)*ky;
    const x=Math.floor((ex+RR)/BIN),y=Math.floor((ny+RR)/BIN);
    if(x<0||y<0||x>=N||y>=N)continue;const j=y*N+x,v=snap.dbz[i]-MIN+1;
    if(v>g[j]){if(!g[j]){n++;if(ex*ex+ny*ny<=in2)nIn++}g[j]=v}
  }
  // separable box blur, radius _LM_BLUR bins
  if(!BLUR)return{g,N,n,nIn,bin:BIN};
  const t=new Float32Array(N*N),o=new Float32Array(N*N),r=BLUR;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0;for(let k=-r;k<=r;k++){const xx=x+k;if(xx>=0&&xx<N)s+=g[y*N+xx]}t[y*N+x]=s}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0;for(let k=-r;k<=r;k++){const yy=y+k;if(yy>=0&&yy<N)s+=t[yy*N+x]}o[y*N+x]=s}
  return{g:o,N,n,nIn,bin:BIN};
}
// Fastest a rain envelope can plausibly move, from the winds we have
function _lmWindRef(){
  let ref=0;
  try{const cv=(typeof corfidiVectors==='function')?corfidiVectors():null;
    // the cloud-layer MEAN wind, not Corfidi's downwind vector: that vector is
    // itself the (often too fast) estimate being sanity-checked
    if(cv){ref=Math.max(ref,cv.mean&&cv.mean.speed||0)}}catch(e){}
  try{const st=(typeof steeringNow==='function')?steeringNow():null;if(st)ref=Math.max(ref,st.speed||0)}catch(e){}
  return ref;
}
// v8.64: the rain is often measured before the winds aloft have loaded. The flat 75
// then threw out real 76-86 mph readings for good (11 saved runs on Dec 24-25; the
// lodge's 64-74 mph winds would have allowed them). So the rain's own reading is kept and
// checked when it is USED, against the winds known by then; until there are any, a
// reading most blocks agree on may pass 75, and the pairs may run a little above it.
const _LM_ECHO_SURE=0.5,_LM_ECHO_ROOM=1.25;
function _lmSpeedCap(){
  const ref=_lmWindRef();
  if(ref>0)return Math.min(_LM_WIND_MAX_MPH,_LM_CAP_MULT*ref+_LM_CAP_ADD);
  const e=_lmEchoHere();
  return e&&e.confidence>=_LM_ECHO_SURE?Math.min(_LM_WIND_MAX_MPH,Math.max(_LM_HARD_MAX_MPH,_LM_ECHO_ROOM*e.speed)):_LM_HARD_MAX_MPH;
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
function _lmMeasure(P,snap,source,cfg){
  const dtMin=(snap.vt-P.vt)/60000;
  const BIN=cfg&&cfg.bin||_LM_BIN;
  // only rain inside the scan radius may define "the line" you are shown
  const inMi=Math.min(cfg&&cfg.R||_LM_R,(typeof S!=='undefined'&&S.scanRadius>0)?S.scanRadius:_LM_DEFAULT_IN_MI);
  const A=_lmGrid(P,P.refLat,P.refLon,inMi,cfg),B=_lmGrid(snap,P.refLat,P.refLon,inMi,cfg);
  if(A.n<_LM_MIN_BINS||B.n<_LM_MIN_BINS){console.log('[LineMotion] '+source+': too little rain to measure ('+A.n+'/'+B.n+' bins)');return null}
  // v8.28: a frame whose rain jumps or collapses against its partner is a bad
  // frame (RainViewer, Dec 20: 173 bins in one frame, 0 in the next), not motion
  if(cfg&&cfg.maxRatio&&Math.max(A.n,B.n)>cfg.maxRatio*Math.min(A.n,B.n)){console.log('[LineMotion] '+source+': rain jumped '+A.n+'→'+B.n+' bins, pair skipped');return null}
  if(A.nIn<_LM_MIN_BINS||B.nIn<_LM_MIN_BINS){console.log('[LineMotion] '+source+': too little rain within '+inMi+' mi ('+A.nIn+'/'+B.nIn+' bins)');return null}
  const m=Math.ceil(Math.max(_LM_MAX_MPH,_lmSpeedCap()+5)*dtMin/60/BIN);   // look as far as the limit allows
  const c=_lmCorrelate(A,B,m);
  const ex=c.dx*BIN,ny=c.dy*BIN,mph=Math.hypot(ex,ny)/(dtMin/60);
  const dir=(Math.atan2(ex,ny)*180/Math.PI+360)%360;
  const cap=_lmSpeedCap(),tooFast=mph>cap;
  const out={direction:Math.round(dir),speed:Math.round(mph),r:+c.r.toFixed(2),dtMin:+dtMin.toFixed(1),vt:snap.vt,bins:B.n,binsIn:B.nIn,capMph:Math.round(cap),source,refLat:snap.refLat,refLon:snap.refLon,ok:c.r>=_LM_MIN_R&&!c.edge&&!tooFast};
  if(cfg&&cfg.noStore)return out;
  // RainViewer frames are the default (v7.98); a scan pair only answers when
  // there is no recent frames result
  if(out.ok&&(!_LM.result||_LM.result.source!=='frames'||out.vt-_LM.result.vt>_LMF_KEEP_MS)&&(!_LM.result||out.vt>_LM.result.vt))_LM.result=out;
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
  if(same&&dtMin>=_LM_SCAN_MIN_DT&&dtMin<=_LM_SCAN_MAX_DT)out=_lmMeasure(P,snap,'scans',_LM_CORE);
  // keep the OLDER baseline when frames come too close together, so a fast
  // refresh cadence still compares scans far enough apart to see motion
  if(!same||!P||dtMin>=_LM_SCAN_MIN_DT||dtMin<0){_LM.prev=snap;_lmSave(snap)}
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
// v8.67: the frames also carry the false echoes the scan hides, and "measured" 9-11 mph
// from them (home, Dec 25). S._falseEcho.line is set only when no compact rain is left.
function _lmFalseEchoes(){return !!(typeof S!=='undefined'&&S._falseEcho&&S._falseEcho.line)}
function lineMotionNow(){
  if(_lmFalseEchoes())return null;
  const r=_LM.result;if(!r)return null;
  if(Date.now()-r.vt>_LM_STALE_MS)return null;
  if(typeof S!=='undefined'&&S.lat!=null&&(Math.abs(S.lat-r.refLat)>0.1||Math.abs(S.lon-r.refLon)>0.1))return null;
  if(r.speed>_LM_HARD_MAX_MPH&&r.speed>_lmSpeedCap()&&_lmWindRef()>0)return null;   // v8.64: measured before the winds loaded, and they rule it out
  return r;
}
// ── From the radar ANIMATION frames (owner's idea) ──────────────────────────
// RainViewer keeps ~2 h of past frames, 10 min apart. Comparing the newest past
// frame with the one ~45 min earlier measures the line the moment the app opens,
// instead of waiting for a second full scan. Reuses motion.js's tile mosaic
// (2x2 tiles at z7 ≈ 360 mi across, centred on the user) — only 8 small tiles.
// Same blurred-envelope correlation as the scan path; individual cells popping
// up or dying matter little once the field is blurred to ~20 mi.
const _LMF_MIN_GAP_MS=5*60000;
function _lmfSnap(grid,tx0,ty0,z,vt,refLat,refLon,minDbz){
  // 2x2-pixel max-pool (~1.3 mi at z7), one pseudo-point per pool
  const lat=[],lon=[],dbz=[],P=2,MIN=minDbz||_LM_MIN_DBZ;
  for(let y=0;y<grid.H;y+=P)for(let x=0;x<grid.W;x+=P){
    let m=0;for(let j=0;j<P;j++)for(let i=0;i<P;i++){const v=grid.g[(y+j)*grid.W+x+i];if(v>m)m=v}
    if(m<MIN)continue;
    const ll=_fmPxToLatLon(tx0*256+x+P/2,ty0*256+y+P/2,z);lat.push(ll[0]);lon.push(ll[1]);dbz.push(m);
  }
  return{vt,src:'frames',hiRes:false,refLat,refLon,lat:Float32Array.from(lat),lon:Float32Array.from(lon),dbz:Float32Array.from(dbz)};
}
// v8.01: STATIONARY LINE (owner, Dec 13: "that line near the Mississippi and
// Alabama line is pretty much stationary"). A narrow band of heavy echo that
// sits in the same place frame after frame while rain keeps forming on it is
// the training setup: the same ground is rained on again and again. On the last
// 5 RainViewer frames (40 min), 2-mi bins that hold >=40 dBZ in EVERY frame are
// grouped; a group at least 20 mi long, at most 12 mi wide and 3x longer than
// wide is reported. Dec 13 7:30-8:10 PM: one line, 30.11N 88.69W, 21 mi long,
// NNE-SSW — the owner's line; the Dec 12-13 overnight frames (cores moving
// ~30 mph): none. App tuning.
const _LMS={frames:5,minDbz:40,bin:2,R:170,minBins:12,minLenMi:20,maxWidMi:12,minElong:3};
function _lmStationaryLines(snaps,refLat,refLon){
  const B=_LMS.bin,R=_LMS.R,N=Math.ceil(2*R/B),kx=69.17*Math.cos(refLat*Math.PI/180),ky=69.0;
  const P=new Uint8Array(N*N);
  for(const sn of snaps){
    const g=new Uint8Array(N*N);
    for(let i=0;i<sn.lat.length;i++){
      if(sn.dbz[i]<_LMS.minDbz)continue;
      const x=Math.floor(((sn.lon[i]-refLon)*kx+R)/B),y=Math.floor(((sn.lat[i]-refLat)*ky+R)/B);
      if(x>=0&&y>=0&&x<N&&y<N)g[y*N+x]=1;
    }
    for(let k=0;k<N*N;k++)P[k]+=g[k];
  }
  const need=snaps.length,seen=new Uint8Array(N*N),out=[];
  for(let s0=0;s0<N*N;s0++){
    if(P[s0]<need||seen[s0])continue;
    const q=[s0],cells=[];seen[s0]=1;
    while(q.length){const c=q.pop();cells.push(c);const cx=c%N,cy=(c/N)|0;
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;
        const k=ny*N+nx;if(P[k]>=need&&!seen[k]){seen[k]=1;q.push(k)}}}
    if(cells.length<_LMS.minBins)continue;
    let mx=0,my=0;for(const c of cells){mx+=c%N;my+=(c/N)|0}mx/=cells.length;my/=cells.length;
    let sxx=0,syy=0,sxy=0;for(const c of cells){const dx=c%N-mx,dy=((c/N)|0)-my;sxx+=dx*dx;syy+=dy*dy;sxy+=dx*dy}
    sxx/=cells.length;syy/=cells.length;sxy/=cells.length;
    const tr=sxx+syy,det=sxx*syy-sxy*sxy,disc=Math.sqrt(Math.max(0,tr*tr/4-det));
    const len=4*Math.sqrt(tr/2+disc)*B,wid=4*Math.sqrt(Math.max(0.05,tr/2-disc))*B;
    if(len<_LMS.minLenMi||wid>_LMS.maxWidMi||len/wid<_LMS.minElong)continue;
    const ex=mx*B-R,ny=my*B-R,ang=Math.atan2(2*sxy,sxx-syy)/2;
    const ax=Math.cos(ang),ay=Math.sin(ang);
    const t=Math.max(-len/2,Math.min(len/2,-(ex*ax+ny*ay))),px=ex+ax*t,py=ny+ay*t;
    out.push({lat:+(refLat+ny/ky).toFixed(3),lon:+(refLon+ex/kx).toFixed(3),lengthMi:Math.round(len),widthMi:Math.round(wid),
      distMi:Math.round(Math.hypot(ex,ny)),nearestMi:Math.round(Math.hypot(px,py)),
      bearing:Math.round((Math.atan2(ex,ny)*180/Math.PI+360)%360),axisDeg:Math.round(((90-ang*180/Math.PI)%180+180)%180),
      minutes:Math.round((snaps[snaps.length-1].vt-snaps[0].vt)/60000)});
  }
  return out.sort((a,b)=>a.nearestMi-b.nearestMi);
}
// median of the pair vectors, component-wise (one odd frame cannot swing it)
function _lmMedianVector(rs){
  const med=a=>{const b=a.slice().sort((x,y)=>x-y),k=b.length>>1;return b.length%2?b[k]:(b[k-1]+b[k])/2};
  const u=med(rs.map(r=>Math.sin(r.direction*Math.PI/180)*r.speedRaw)),v=med(rs.map(r=>Math.cos(r.direction*Math.PI/180)*r.speedRaw));
  // v8.30: how well the pairs agree on direction, 0 (random) to 1 (identical) —
  // the length of the mean unit vector. Stationary clutter in the NEXRAD mosaic
  // (lodge, Dec 20: 342°/6, 119°/1, 303°/2 mph) scores ~0.35; real motion ~0.98.
  // v8.31: each pair votes in proportion to its speed, so one slow odd pair
  // cannot sink three fast agreeing ones (Pensacola, Dec 20: 0.49 unweighted).
  let su=0,sv=0,sw=0;for(const r of rs){const w=Math.max(0,r.speedRaw!=null?r.speedRaw:r.speed);su+=w*Math.sin(r.direction*Math.PI/180);sv+=w*Math.cos(r.direction*Math.PI/180);sw+=w}
  const agree=sw>0?Math.hypot(su,sv)/sw:0;
  return{direction:Math.round((Math.atan2(u,v)*180/Math.PI+360)%360),speed:Math.round(Math.hypot(u,v)),r:+med(rs.map(r=>r.r)).toFixed(2),agree:+agree.toFixed(2)};
}
const _LMF_MIN_AGREE=0.5;   // app tuning from the Dec 20 lodge/Pensacola runs
// v8.31: a pair slower than this shows no clear movement — its direction is
// noise (stationary clutter at the lodge read 0-6 mph in random directions).
// App tuning; a truly stalled heavy line is caught by _lmStationaryLines.
const _LMF_MIN_MOVE_MPH=5;
// v8.28: in the US the frames come from the IEM NEXRAD composite (N0Q, every
// 5 min), thinned to 10-min steps so a run reads about as many tiles as the
// RainViewer one. RainViewer stays the source elsewhere and the fallback.
async function _lmIemFrames(){
  return typeof _fmNexradFrames==='function'?_fmNexradFrames(_LMF_SPAN_MIN+15,10):null;
}
// v8.54: how the RAIN ITSELF moves, for arrival times. LINE lines up the whole
// rain area, so a wide area that hardly moves hides faster rain inside it (lodge,
// Dec 23: LINE 80°/17 mph while the rain ran 50°/50 mph, and rain arrived early).
// motion.js's block matching on the same frames (already downloaded for LINE)
// forecast 20-30 min ahead better in 32 replayed cases at 4 places: average
// overlap 0.41, LINE 0.38, best possible 0.45, no movement 0.28.
const _LM_ECHO_KEEP_MS=30*60000,_LM_ECHO_MIN_CONF=0.2;
async function _lmEchoFromFrames(past,z,tx0,ty0,T,lat,lon,newest,srcName){
  if(typeof _fmBlockMatch!=='function'||typeof _fmAggregate!=='function')return null;
  try{
    const use=past.slice(-_FM_MAX_FRAMES),gs=[];let all=[];
    for(const f of use)gs.push(await _fmFetchGrid(f.path,z,tx0,ty0,T));
    for(let i=0;i+1<use.length;i++){
      const h=(use[i+1].time-use[i].time)/3600;if(!gs[i]||!gs[i+1]||!(h>0)||h>0.5)continue;
      all=all.concat(_fmVectorsFor(_fmBlockMatch(gs[i].g,gs[i+1].g,gs[i].W,gs[i].H),lat,z,h));
      await new Promise(ok=>setTimeout(ok,0));
    }
    const e=all.length?_fmAggregate(all):null;
    _LM.echo=e&&e.confidence>=_LM_ECHO_MIN_CONF&&e.speed>=3&&e.speed<=_LM_WIND_MAX_MPH?{direction:e.direction,speed:e.speed,confidence:e.confidence,blocks:e.blocks,vt:newest*1000,refLat:lat,refLon:lon}:null;
    console.log('[LineMotion] rain itself ('+srcName+'): '+(e?e.direction+'°/'+e.speed+'mph from '+e.blocks+' blocks, confidence '+e.confidence:'not measured')+(_LM.echo&&_LM.echo.speed<=_lmSpeedCap()?'':' (not used'+(_LM.echo?', limit '+Math.round(_lmSpeedCap()):'')+')')+(_lmWindRef()>0?'':' · winds not loaded yet'));
  }catch(err){_LM.echo=null;console.log('[LineMotion] rain motion failed: '+(err&&err.message))}
  return _LM.echo;
}
function _lmEchoHere(){
  const r=_LM.echo;if(!r||Date.now()-r.vt>_LM_ECHO_KEEP_MS)return null;
  if(typeof S!=='undefined'&&S.lat!=null&&!_lmNearby(r.refLat,r.refLon,S.lat,S.lon))return null;
  return r;
}
function rainMotionNow(){if(_lmFalseEchoes())return null;const r=_lmEchoHere();return r&&r.speed<=_lmSpeedCap()?r:null}
async function lineMotionFromFrames(lat,lon){
  if(typeof _fmFetchGrid!=='function')return null;
  let past=null,srcName='RainViewer';
  if(typeof isUSLocation==='function'&&isUSLocation(lat,lon)){
    try{past=await _lmIemFrames();if(past)srcName='NEXRAD mosaic'}catch(e){console.log('[LineMotion] frames: NEXRAD list failed ('+(e&&e.message)+'), using RainViewer')}
  }
  if(!past){
    if(typeof _fetchRvScanFrames!=='function')return null;
    const rv=await _fetchRvScanFrames(false);
    past=(rv&&rv.frames||[]).filter(f=>f&&f.path&&!/nowcast/.test(f.path));
  }
  if(past.length<2){console.log('[LineMotion] frames: need 2 past frames');return null}
  const newest=past[past.length-1].time;
  past=past.filter(f=>newest-f.time<=_LMF_SPAN_MIN*60);
  const pairs=[];
  for(let j=past.length-1;j>0;j--)for(let i=j-1;i>=0;i--){
    const gap=(past[j].time-past[i].time)/60;
    if(Math.abs(gap-_LMF_PAIR_MIN)<=_LMF_PAIR_TOL){pairs.push([past[i],past[j]]);break}
  }
  if(!pairs.length){console.log('[LineMotion] frames: no ~'+_LMF_PAIR_MIN+'-min pair');return null}
  const z=(typeof _FM_ZOOM_DEFAULT!=='undefined')?_FM_ZOOM_DEFAULT:7,T=(typeof _FM_TILES!=='undefined')?_FM_TILES:2,n=Math.pow(2,z);
  const fx=(lon+180)/360*n,fy=(1-Math.log(Math.tan(lat*Math.PI/180)+1/Math.cos(lat*Math.PI/180))/Math.PI)/2*n;
  const tx0=Math.max(0,Math.min(n-T,Math.round(fx-T/2))),ty0=Math.max(0,Math.min(n-T,Math.round(fy-T/2)));
  const snaps=new Map();
  const snapOf=async f=>{
    if(snaps.has(f.time))return snaps.get(f.time);
    const g=await _fmFetchGrid(f.path,z,tx0,ty0,T);
    const sn=g?_lmfSnap(g,tx0,ty0,z,f.time*1000,lat,lon,_LM_LIGHT.minDbz):null;
    snaps.set(f.time,sn);return sn;
  };
  // v8.01: stationary-line check on the newest frames (same snapshots)
  try{
    const lastF=past.slice(-_LMS.frames);
    if(lastF.length===_LMS.frames&&(lastF[lastF.length-1].time-lastF[0].time)/60>=30){
      const sn=[];for(const f of lastF){const x=await snapOf(f);if(x)sn.push(x)}
      if(sn.length===_LMS.frames&&typeof S!=='undefined'&&_lmNearby(lat,lon,S.lat,S.lon)){
        S._stationaryLines={at:Date.now(),lat,lon,lines:_lmStationaryLines(sn,lat,lon)};
        if(S._stationaryLines.lines.length)console.log('[LineMotion] stationary line(s): '+S._stationaryLines.lines.map(l=>l.distMi+' mi '+l.bearing+'°, '+l.lengthMi+' mi long').join('; '));
      }
    }
  }catch(e){console.log('[LineMotion] stationary check failed: '+e.message)}
  await _lmEchoFromFrames(past,z,tx0,ty0,T,lat,lon,newest,srcName);
  const tiers=[_LM_CORE,_LM_LIGHT];
  let rs=[],used=_LM_CORE;
  for(const cfg of tiers){
  rs=[];used=cfg;
  for(const [A,B] of pairs){
    const [sa,sb]=await Promise.all([snapOf(A),snapOf(B)]);
    if(typeof S!=='undefined'&&!_lmNearby(lat,lon,S.lat,S.lon))return null;
    if(!sa||!sb)continue;
    const r=_lmMeasure(sa,sb,'frames',Object.assign({noStore:true,maxRatio:3},cfg));
    if(r&&r.ok){r.speedRaw=r.speed;rs.push(r)}
    await new Promise(ok=>setTimeout(ok,0));          // keep the page responsive between pairs
  }
  if(rs.length>=Math.min(_LMF_MIN_PAIRS,pairs.length))break;
  }
  if(rs.length<Math.min(_LMF_MIN_PAIRS,pairs.length)){console.log('[LineMotion] frames: '+rs.length+'/'+pairs.length+' pairs usable');return null}
  const moving=rs.filter(r=>r.speed>=_LMF_MIN_MOVE_MPH);
  if(moving.length<Math.min(_LMF_MIN_PAIRS,rs.length)){console.log('[LineMotion] frames ('+srcName+'): no clear movement ('+rs.map(r=>r.direction+'°/'+r.speed+'@'+r.bins+'b').join(', ')+'), not measured');return null}
  const settled=_lmSettlePairs(moving,rainMotionNow());
  if(settled!==moving)console.log('[LineMotion] pairs disagree ('+moving.map(r=>r.direction+'°/'+r.speed).join(', ')+'); kept '+settled.map(r=>r.direction+'°/'+r.speed).join(', ')+' to match the rain itself');
  rs=settled;
  let mv=_lmMedianVector(rs);const last=rs[0];
  if(rs.length>=2&&mv.agree<_LMF_MIN_AGREE){console.log('[LineMotion] frames ('+srcName+'): pairs disagree on direction (agreement '+mv.agree+': '+rs.map(r=>r.direction+'°/'+r.speed+'@'+r.bins+'b').join(', ')+'), not measured');return null}
  const left=_lmLeftoverRain(mv,rainMotionNow());
  if(left){console.log('[LineMotion] only patchy rain left ('+left.blocks+' blocks): '+mv.direction+'°/'+mv.speed+' mph is the area changing shape; using the rain itself');mv=Object.assign({},mv,{direction:left.direction,speed:left.speed})}
  const out={direction:mv.direction,speed:mv.speed,fromRain:!!left,r:mv.r,dtMin:_LMF_PAIR_MIN,vt:newest*1000,pairs:rs.length,
    bins:last.bins,binsIn:last.binsIn,capMph:last.capMph,source:'frames',method:used===_LM_CORE?srcName+' cores ≥'+used.minDbz+' dBZ':srcName+' rain ≥'+used.minDbz+' dBZ (few heavy cores)',
    refLat:lat,refLon:lon,ok:true};
  _LM.result=out;
  console.log('[LineMotion] frames ('+srcName+'): '+out.direction+'°/'+out.speed+'mph'+(left?' (rain itself), pairs were':'')+' median of '+rs.length+' x '+_LMF_PAIR_MIN+'-min pairs ('+rs.map(r=>r.direction+'°/'+r.speed+'@'+r.bins+'b').join(', ')+')');
  return out;
}
// v8.59: when the pairs badly disagree, some have followed the rain and some have
// followed the rain AREA growing, shrinking or leaving the frame, which reads as
// nearly stopped. Their median is neither (home, Dec 24: pairs of 10, 17, 75, 82 and
// 93 mph gave 11 mph while the rain itself ran 72). Keep the pairs that match the
// rain's own measured motion; with none, use that motion. Of 93 saved runs with
// a rain reading, 10 disagreed this much. Pairs that agree with each other are never changed,
// even far from the rain's own motion (a wide area really can drift slowly).
// The three limits are app tuning from those runs.
const _LMF_SPLIT=0.6,_LMF_SPLIT_CONF=0.4,_LMF_SPLIT_NEAR=0.4;
function _lmSettlePairs(rs,echo){
  if(rs.length<2||!echo||!(echo.confidence>=_LMF_SPLIT_CONF)||!(echo.speed>0))return rs;
  const xy=(d,sp)=>[sp*Math.sin(d*Math.PI/180),sp*Math.cos(d*Math.PI/180)],gap=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const v=rs.map(r=>xy(r.direction,r.speed)),mv=_lmMedianVector(rs),m=xy(mv.direction,mv.speed);
  const top=Math.max(...rs.map(r=>r.speed));
  // v8.65: the "median" of two pairs is their average, which hides half the
  // disagreement (lodge, Dec 25 02:01Z: 10 and 100 mph read 47, the rain 70)
  // Two slow pairs a few mph apart are only noise, so they must differ by 20 mph.
  const two=v.length===2?gap(v[0],v[1]):0;
  const spread=two>=20?two:Math.max(...v.map(q=>gap(q,m)));
  if(!(top>0)||spread/top<_LMF_SPLIT)return rs;
  const e=xy(echo.direction,echo.speed),near=rs.filter((r,i)=>gap(v[i],e)<=_LMF_SPLIT_NEAR*echo.speed);
  return near.length?near:[Object.assign({},rs[0],{direction:echo.direction,speed:echo.speed,speedRaw:echo.speed})];
}
// v8.60: with only patchy rain left, every pair can agree on a slow speed because the
// remaining area is changing shape, not because it stopped (lodge, Dec 25 00:01Z:
// LINE 9 mph, the rain itself 70, cells 69). In 95 saved runs the block count told the
// two apart: a wide area really drifting slowly had 188+ blocks, leftovers 106 or
// fewer. Then LINE is the rain's own motion, and says so. App tuning, few cases.
const _LMF_LEFT_BLOCKS=130,_LMF_LEFT_GAP=0.5;
function _lmLeftoverRain(mv,echo){
  if(!echo||!(echo.confidence>=_LMF_SPLIT_CONF)||!(echo.speed>0)||!(echo.blocks<_LMF_LEFT_BLOCKS))return null;
  const a=mv.direction*Math.PI/180,b=echo.direction*Math.PI/180;
  const gap=Math.hypot(mv.speed*Math.sin(a)-echo.speed*Math.sin(b),mv.speed*Math.cos(a)-echo.speed*Math.cos(b));
  return gap>_LMF_LEFT_GAP*echo.speed?echo:null;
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
if(typeof module!=='undefined'&&module.exports)module.exports={_lmLeftoverRain,_lmSettlePairs,_lmEchoFromFrames,rainMotionNow,_lmIemFrames,lineMotionOnScan,lineMotionNow,lineMotionReset,_LM,_lmMeasure,_lmSpeedCap,_lmMedianVector,_LM_CORE,_lmStationaryLines};
