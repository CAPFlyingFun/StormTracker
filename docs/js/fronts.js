// StormTracker — PRESSURE GRID / FRONTS (v7.58, stage 1: data)
//
// The owner's idea: fronts are long lines (Texas to Tennessee) that radar only
// sees in pieces, so find them in the PRESSURE field instead — a front lies in
// a pressure trough with a wind shift — and track how that trough moves.
//
// One Open-Meteo request for a 19x19 grid (~76 mi spacing, ~±690 mi) around
// the user — wide enough to hold a front still back in Texas/Oklahoma, and
// still one URL of ~6 KB. (The first live pull used 15x15 at ~40 mi / ±280 mi and the cold
// front was simply outside it — southerly flow everywhere, no wind shift.): MSL pressure, 2 m temperature and dew point, 10 m
// wind, for the past 3 h and the next 7 h. Open-Meteo accepts many coordinates
// in one call and returns one result per point. Cached 30 min per location.
const _PG_N=19,_PG_STEP_LAT=1.1,_PG_TTL_MS=30*60000,_PG_PAST_H=3,_PG_FC_H=7;
const _PG_VARS=['pressure_msl','temperature_2m','dew_point_2m','wind_speed_10m','wind_direction_10m'];
async function fetchPressureGrid(lat,lon){
  const h=(_PG_N-1)/2,stepLon=_PG_STEP_LAT/Math.max(0.3,Math.cos(lat*Math.PI/180));
  const lats=[],lons=[];
  for(let j=0;j<_PG_N;j++)for(let i=0;i<_PG_N;i++){
    lats.push((lat+(h-j)*_PG_STEP_LAT).toFixed(3));                 // row 0 = north
    lons.push((lon+(i-h)*stepLon).toFixed(3));
  }
  const q='latitude='+lats.join(',')+'&longitude='+lons.join(',')+'&hourly='+_PG_VARS.join(',')
    +'&past_hours='+_PG_PAST_H+'&forecast_hours='+_PG_FC_H+'&wind_speed_unit=mph&timezone=GMT&cell_selection=nearest';
  let lastErr=null;
  for(const host of ['api.open-meteo.com','customer-api.open-meteo.com']){
    try{
      const r=await fetch('https://'+host+'/v1/forecast?'+q,{signal:AbortSignal.timeout(15000)});
      if(!r.ok){lastErr=new Error(host+' HTTP '+r.status);if(r.status>=400&&r.status<500&&r.status!==429&&r.status!==401&&r.status!==403)break;continue}
      const arr=await r.json();
      const list=Array.isArray(arr)?arr:[arr];
      if(list.length!==_PG_N*_PG_N||!list[0].hourly)throw new Error('expected '+(_PG_N*_PG_N)+' points, got '+list.length);
      const times=list[0].hourly.time.map(t=>Date.parse(t+'Z'));
      const grid={lat,lon,N:_PG_N,stepLat:_PG_STEP_LAT,stepLon,times,fetchedAt:Date.now(),host};
      for(const v of _PG_VARS){
        grid[v]=times.map((_,k)=>{const a=new Float32Array(_PG_N*_PG_N);for(let n=0;n<a.length;n++){const x=list[n].hourly[v][k];a[n]=x==null?NaN:x}return a});
      }
      return grid;
    }catch(e){lastErr=e}
  }
  throw lastErr||new Error('pressure grid unavailable');
}
function maybeFetchPressureGrid(){
  if(typeof S==='undefined'||S.lat==null||S._pgRunning)return;
  const g=S._pgrid;
  if(g&&Date.now()-g.fetchedAt<_PG_TTL_MS&&Math.abs(g.lat-S.lat)<0.2&&Math.abs(g.lon-S.lon)<0.2)return;
  S._pgRunning=true;const lat=S.lat,lon=S.lon;
  fetchPressureGrid(lat,lon).then(g=>{
    if(S.lat!==lat||S.lon!==lon)return;
    S._pgrid=g;
    console.log('[Fronts] pressure grid '+g.N+'x'+g.N+' · '+g.times.length+' h · via '+g.host);
    if(typeof drawMiniSonar==='function')try{drawMiniSonar()}catch(e){}
  }).catch(e=>console.log('[Fronts] pressure grid failed: '+(e&&e.message))).finally(()=>{S._pgRunning=false});
}
if(typeof window!=='undefined'){window.fetchPressureGrid=fetchPressureGrid;window.maybeFetchPressureGrid=maybeFetchPressureGrid}

// ── Stage 2: isobars on the Storm Scope ──────────────────────────────────────
// Pressure at the current hour, bilinearly upsampled x4 and contoured with
// marching squares, then projected with the echoes' own azimuthal projection.
// Levels are round values in the user's pressure unit (see _isoBuild). Cached as
// Path2D per (grid, hour, location, zoom, size), like the borders.
const _ISO_UP=4;
function _pgNowIndex(g){let k=0;const now=Date.now();for(let i=0;i<g.times.length;i++)if(g.times[i]<=now)k=i;return k}
function _pgLatLon(g,fi,fj){const h=(g.N-1)/2;return[g.lat+(h-fj)*g.stepLat,g.lon+(fi-h)*g.stepLon]}
let _isoCache={key:'',paths:null,labels:null};
function _isoBuild(g,k,cx,cy,maxR,viewR){
  const N=g.N,U=_ISO_UP,M=(N-1)*U+1,P=g.pressure_msl[k],f=new Float32Array(M*M);
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){
    const x=i/U,y=j/U,i0=Math.min(N-2,Math.floor(x)),j0=Math.min(N-2,Math.floor(y)),tx=x-i0,ty=y-j0;
    const a=P[j0*N+i0],b=P[j0*N+i0+1],c=P[(j0+1)*N+i0],d=P[(j0+1)*N+i0+1];
    f[j*M+i]=(a*(1-tx)+b*tx)*(1-ty)+(c*(1-tx)+d*tx)*ty;
  }
  // projection of fractional grid coordinates onto the dial
  const R=3959,la1=S.lat*Math.PI/180,cl1=Math.cos(la1),sl1=Math.sin(la1),sc=maxR/viewR;
  const proj=(fi,fj)=>{const [la,lo]=_pgLatLon(g,fi/U,fj/U),la2=la*Math.PI/180,dl=(lo-S.lon)*Math.PI/180,cl2=Math.cos(la2),sl2=Math.sin(la2);
    const hh=Math.sin((la2-la1)/2)**2+cl1*cl2*Math.sin(dl/2)**2,dist=R*2*Math.atan2(Math.sqrt(hh),Math.sqrt(1-hh));
    const brg=Math.atan2(Math.sin(dl)*cl2,cl1*sl2-sl1*cl2*Math.cos(dl));return[cx+Math.sin(brg)*dist*sc,cy-Math.cos(brg)*dist*sc,dist]};
  // pressure range inside the dial picks the interval
  let lo=1e9,hi=-1e9;
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){const q=proj(i,j);if(q[2]<=viewR){const v=f[j*M+i];if(v<lo)lo=v;if(v>hi)hi=v}}
  if(!(hi>lo))return{path:new Path2D(),labels:[],step:2};
  // v7.58: contours sit at ROUND values in the user's pressure unit (Settings →
  // units), not at whole mb relabelled — 29.95/30.00/30.05 inHg reads far better
  // than 30.06/30.12. [factor from mb, fine step, coarse step, label decimals]
  const U_=[[0.02953,0.05,0.1,2],[1,1,2,0],[0.75006,1,2,0],[0.1,0.1,0.2,1]][(S.presUnit>=0&&S.presUnit<=3)?S.presUnit:1];
  const fu=U_[0],loU=lo*fu,hiU=hi*fu,stepU=(hiU-loU)<6*U_[1]?U_[1]:U_[2];
  const path=new Path2D(),labels=[],step=stepU/fu;
  for(let n=Math.ceil(loU/stepU-1e-9);n*stepU<=hiU+1e-9;n++){
    const L=n*stepU/fu,lblTxt=(n*stepU).toFixed(U_[3]);
    let best=null;
    for(let j=0;j<M-1;j++)for(let i=0;i<M-1;i++){
      const v0=f[j*M+i],v1=f[j*M+i+1],v2=f[(j+1)*M+i+1],v3=f[(j+1)*M+i];
      const c=(v0>L?1:0)|(v1>L?2:0)|(v2>L?4:0)|(v3>L?8:0);if(c===0||c===15)continue;
      const e=[[i+(L-v0)/(v1-v0),j],[i+1,j+(L-v1)/(v2-v1)],[i+(L-v3)/(v2-v3),j+1],[i,j+(L-v0)/(v3-v0)]];
      const segs={1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],5:[[3,0],[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[0,2]],10:[[0,1],[2,3]],11:[[1,2]],12:[[1,3]],13:[[0,1]],14:[[0,3]]}[c];
      for(const [a,b] of segs){const A=proj(e[a][0],e[a][1]),B=proj(e[b][0],e[b][1]);path.moveTo(A[0],A[1]);path.lineTo(B[0],B[1]);
        // label where the contour is ~70% of the way out, so it sits clear of the centre
        const sc2=Math.abs(A[2]-viewR*0.7);if(A[2]<viewR*0.92&&(!best||sc2<best.s))best={s:sc2,x:A[0],y:A[1]}}
    }
    if(best)labels.push({x:best.x,y:best.y,t:lblTxt});
  }
  return{path,labels,step};
}
function drawSonarIsobars(ctx,cx,cy,maxR,viewR){
  const cfg=(typeof _sonarCfg==='object'&&_sonarCfg)||{};
  const g=S._pgrid;if(cfg.showIsobars===false||!g||typeof Path2D!=='function')return;
  if(Math.abs(g.lat-S.lat)>0.2||Math.abs(g.lon-S.lon)>0.2)return;
  const k=_pgNowIndex(g);
  const key=[g.fetchedAt,k,S.presUnit,S.lat.toFixed(3),S.lon.toFixed(3),viewR,maxR.toFixed(1),cx.toFixed(1)].join('|');
  if(key!==_isoCache.key){_isoCache={key,..._isoBuild(g,k,cx,cy,maxR,viewR)}}
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,maxR,0,Math.PI*2);ctx.clip();
  // solid warm amber: must not read as the dashed grey state lines
  ctx.strokeStyle='rgba(255,190,110,0.42)';ctx.lineWidth=1.2;ctx.lineJoin='round';ctx.stroke(_isoCache.path);
  ctx.font=`600 ${Math.max(8,maxR*0.05)}px Inter,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
  for(const l of _isoCache.labels){ctx.lineWidth=3;ctx.strokeStyle='rgba(7,11,18,0.9)';ctx.strokeText(l.t,l.x,l.y);ctx.fillStyle='rgba(255,200,130,0.9)';ctx.fillText(l.t,l.x,l.y)}
  ctx.restore();
}
if(typeof window!=='undefined')window.drawSonarIsobars=drawSonarIsobars;

// ── Geostrophic wind: how tight the isobars are, as a wind speed ─────────────
//   V_g = |∇p| / (ρ f),  f = 2Ω sin φ,  blowing ALONG the isobars, low on the left
// Surface wind runs ~50-70% of V_g and is turned 20-40° toward low pressure by
// friction (first live grid, Pensacola 2026-12-04: V_g 25 mph from 164°, model
// 10 m wind 15 mph from 127° — ratio 0.61, turned 37°). Undefined near the
// equator (f -> 0), so nothing is reported equatorward of 15°.
function pgGeostrophic(g,k,i,j){
  const N=g.N;if(i<1||j<1||i>N-2||j>N-2)return null;
  const lat=g.lat+((N-1)/2-j)*g.stepLat;if(Math.abs(lat)<15)return null;
  const P=g.pressure_msl[k],at=(a,b)=>P[b*N+a]*100;
  const dx=g.stepLon*111320*Math.cos(lat*Math.PI/180),dy=g.stepLat*111320;
  const dpdx=(at(i+1,j)-at(i-1,j))/(2*dx),dpdy=-(at(i,j+1)-at(i,j-1))/(2*dy);   // row index grows southward
  if(![dpdx,dpdy].every(isFinite))return null;
  const f=2*7.2921e-5*Math.sin(lat*Math.PI/180),rho=1.2;
  const ug=-dpdy/(rho*f),vg=dpdx/(rho*f);
  return{mph:Math.hypot(ug,vg)*2.23694,fromDeg:(Math.atan2(-ug,-vg)*180/Math.PI+360)%360};
}
// At the user, now and the model's next hours: is the gradient tightening?
function pressureWindNow(){
  const g=S._pgrid;if(!g||Math.abs(g.lat-S.lat)>0.2||Math.abs(g.lon-S.lon)>0.2)return null;
  const c=(g.N-1)/2,k=_pgNowIndex(g),now=pgGeostrophic(g,k,c,c);if(!now)return null;
  let peak=now.mph,peakH=0;
  for(let kk=k+1;kk<g.times.length;kk++){const v=pgGeostrophic(g,kk,c,c);if(v&&v.mph>peak){peak=v.mph;peakH=Math.round((g.times[kk]-g.times[k])/3.6e6)}}
  const last=pgGeostrophic(g,g.times.length-1,c,c);
  // trend over the model hours ahead (app tuning: ±25% and ±5 mph)
  const d=last?last.mph-now.mph:0,trend=(last&&d>=5&&d>=0.25*now.mph)?'up':(last&&-d>=5&&-d>=0.25*now.mph)?'down':'steady';
  return{mph:Math.round(now.mph),fromDeg:now.fromDeg,trend,laterMph:last?Math.round(last.mph):null,peakMph:Math.round(peak),peakH};
}
if(typeof window!=='undefined'){window.pgGeostrophic=pgGeostrophic;window.pressureWindNow=pressureWindNow}
