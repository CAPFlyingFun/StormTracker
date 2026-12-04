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
// Tuning below is app tuning, not published values.
const _LM_BIN=4,_LM_BLUR=2,_LM_R=220,_LM_MIN_DBZ=20,_LM_MAX_MPH=80;
const _LM_MIN_DT_MIN=6,_LM_MAX_DT_MIN=75,_LM_MIN_BINS=20,_LM_MIN_R=0.5,_LM_STALE_MS=90*60000;
const _LM={prev:null,result:null};
function _lmGrid(snap,refLat,refLon){
  const N=Math.ceil(2*_LM_R/_LM_BIN),g=new Float32Array(N*N);
  const kx=69.17*Math.cos(refLat*Math.PI/180),ky=69.0;let n=0;
  for(let i=0;i<snap.lat.length;i++){
    const x=Math.floor(((snap.lon[i]-refLon)*kx+_LM_R)/_LM_BIN),y=Math.floor(((snap.lat[i]-refLat)*ky+_LM_R)/_LM_BIN);
    if(x<0||y<0||x>=N||y>=N)continue;const j=y*N+x,v=snap.dbz[i]-_LM_MIN_DBZ+1;if(v>g[j]){if(!g[j])n++;g[j]=v}
  }
  // separable box blur, radius _LM_BLUR bins
  const t=new Float32Array(N*N),o=new Float32Array(N*N),r=_LM_BLUR;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0;for(let k=-r;k<=r;k++){const xx=x+k;if(xx>=0&&xx<N)s+=g[y*N+xx]}t[y*N+x]=s}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0;for(let k=-r;k<=r;k++){const yy=y+k;if(yy>=0&&yy<N)s+=t[yy*N+x]}o[y*N+x]=s}
  return{g:o,N,n};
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
// pts: [{lat,lng,dbz}] · meta: {vt (ms, radar valid time), src, hiRes, refLat, refLon}
function lineMotionOnScan(pts,meta){
  if(!pts||!meta||!isFinite(meta.vt))return null;
  const keep=pts.filter(p=>p.dbz>=_LM_MIN_DBZ);
  const snap={vt:meta.vt,src:meta.src||'',hiRes:!!meta.hiRes,refLat:meta.refLat,refLon:meta.refLon,
    lat:Float32Array.from(keep,p=>p.lat),lon:Float32Array.from(keep,p=>p.lng),dbz:Float32Array.from(keep,p=>p.dbz)};
  const P=_LM.prev;let out=null;
  const same=P&&P.src===snap.src&&P.hiRes===snap.hiRes&&Math.abs(P.refLat-snap.refLat)<0.1&&Math.abs(P.refLon-snap.refLon)<0.1;
  const dtMin=P?(snap.vt-P.vt)/60000:0;
  if(same&&dtMin>=_LM_MIN_DT_MIN&&dtMin<=_LM_MAX_DT_MIN){
    const A=_lmGrid(P,P.refLat,P.refLon),B=_lmGrid(snap,P.refLat,P.refLon);
    if(A.n>=_LM_MIN_BINS&&B.n>=_LM_MIN_BINS){
      const m=Math.ceil(_LM_MAX_MPH*dtMin/60/_LM_BIN);
      const c=_lmCorrelate(A,B,m);
      const ex=c.dx*_LM_BIN,ny=c.dy*_LM_BIN,mph=Math.hypot(ex,ny)/(dtMin/60);
      const dir=(Math.atan2(ex,ny)*180/Math.PI+360)%360;
      out={direction:Math.round(dir),speed:Math.round(mph),r:+c.r.toFixed(2),dtMin:+dtMin.toFixed(1),vt:snap.vt,bins:B.n,ok:c.r>=_LM_MIN_R&&!c.edge};
      if(out.ok)_LM.result=out;
      if(typeof console!=='undefined')console.log('[LineMotion] '+(out.ok?'':'rejected ')+'measured '+out.direction+'°/'+out.speed+'mph r='+out.r+' over '+out.dtMin+'min ('+out.bins+' bins)'+(c.edge?' · peak at search edge':''));
    }
  }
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
  return r;
}
function lineMotionReset(){_LM.prev=null;_LM.result=null}
if(typeof module!=='undefined'&&module.exports)module.exports={lineMotionOnScan,lineMotionNow,lineMotionReset,_LM};
