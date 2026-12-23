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
// wind, for the past 12 h and the next 24 h (one request; the hours cost
// response size, not URL length). Open-Meteo accepts many coordinates
// in one call and returns one result per point. Cached 30 min per location.
const _PG_N=19,_PG_STEP_LAT=1.1,_PG_TTL_MS=2*60*60000,_PM_TTL_MS=15*60000,_PG_PAST_H=12,_PG_FC_H=24;
const _PG_VARS=['pressure_msl','temperature_2m','dew_point_2m','wind_speed_10m','wind_direction_10m',
  'wind_speed_850hPa','wind_direction_850hPa','wind_speed_700hPa','wind_direction_700hPa','wind_speed_500hPa','wind_direction_500hPa'];   // v8.43: storm-level winds for the far hexagons
const _FRONT_MAX_STALE_MS=6*60*60*1000,_PM_CACHE_KEY='st_frontMeteogram';
function _frontRetryDelay(err){
  const base=err&&err.status===429?5*60000
    :err&&(err.status===401||err.status===403)?15*60000:60000;
  return Math.min(24*60*60000,Math.max(base,err&&err.retryAfterMs||0));
}
function _frontApiError(response,host){
  const err=new Error(host+' HTTP '+response.status);
  err.status=response.status;
  try{
    const value=response.headers&&response.headers.get('Retry-After');
    if(value){
      const seconds=Number(value);
      const date=Date.parse(value);
      err.retryAfterMs=Number.isFinite(seconds)&&seconds>0?seconds*1000
        :Number.isFinite(date)?Math.max(0,date-Date.now()):0;
    }
  }catch(e){}
  return err;
}
// v8.43: when the grid with storm-level winds is refused (daily budget), ask for
// the surface-only grid as before: a cached copy of it is usually still served.
async function fetchPressureGrid(lat,lon){
  try{return await _fetchPressureGridVars(lat,lon,_PG_VARS)}
  catch(e){
    if(e&&e.status!==503&&e.status!==429)throw e;
    console.log('[Fronts] grid with storm-level winds unavailable; trying surface only');
    return _fetchPressureGridVars(lat,lon,_PG_VARS.slice(0,5));
  }
}
async function _fetchPressureGridVars(lat,lon,vars){
  const h=(_PG_N-1)/2,stepLon=_PG_STEP_LAT/Math.max(0.3,Math.cos(lat*Math.PI/180));
  const lats=[],lons=[];
  for(let j=0;j<_PG_N;j++)for(let i=0;i<_PG_N;i++){
    lats.push((lat+(h-j)*_PG_STEP_LAT).toFixed(3));                 // row 0 = north
    lons.push((lon+(i-h)*stepLon).toFixed(3));
  }
  const q='latitude='+lats.join(',')+'&longitude='+lons.join(',')+'&hourly='+vars.join(',')
    +'&past_hours='+_PG_PAST_H+'&forecast_hours='+_PG_FC_H+'&wind_speed_unit=mph&timezone=GMT&cell_selection=nearest';
  let lastErr=null;
  // The customer endpoint now requires authorization (HTTP 401 without it);
  // this app has no Open-Meteo customer credential, so don't waste a retry there.
  for(const host of ['api.open-meteo.com']){
    try{
      const r=await fetch('https://'+host+'/v1/forecast?'+q,{signal:AbortSignal.timeout(15000)});
      if(!r.ok){lastErr=_frontApiError(r,host);break}
      const metadata=typeof OpenMeteoClient!=='undefined'?OpenMeteoClient.metadata(r):{fetchedAt:Date.now(),ageMs:0,cache:'MISS'};
      const arr=await r.json();
      const list=Array.isArray(arr)?arr:[arr];
      if(list.length!==_PG_N*_PG_N||!list[0].hourly)throw new Error('expected '+(_PG_N*_PG_N)+' points, got '+list.length);
      const times=list[0].hourly.time.map(t=>Date.parse(t+'Z'));
      const center=Math.floor(_PG_N/2)*_PG_N+Math.floor(_PG_N/2),centerRow=list[center]||{};
      const nextRow=list[center+_PG_N]||{},rightRow=list[center+1]||{};
      const actualLat=Number(centerRow.latitude),actualLon=Number(centerRow.longitude);
      const actualStepLat=Math.abs(Number(nextRow.latitude)-actualLat)||_PG_STEP_LAT;
      const actualStepLon=Math.abs(Number(rightRow.longitude)-actualLon)||stepLon;
      const grid={lat:Number.isFinite(actualLat)?actualLat:lat,lon:Number.isFinite(actualLon)?actualLon:lon,
        N:_PG_N,stepLat:actualStepLat,stepLon:actualStepLon,times,
        fetchedAt:metadata.fetchedAt,downloadedAt:Date.now(),ageMs:metadata.ageMs,cache:metadata.cache,
        provider:'Open-Meteo',sourceLabel:'Open-Meteo regional pressure grid',
        validFrom:times[0]||null,validTo:times[times.length-1]||null,
        modelInitializedAt:null,modelInitializationAvailable:false,host};
      for(const v of vars){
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
  const budget=typeof OpenMeteoClient!=='undefined'?OpenMeteoClient.status('weather'):{};
  const ratio=(Number(budget.estimatedUsed)||0)/(Number(budget.safeBudget)||6500);
  // a surface-only grid is a stand-in: look for the full one again every 30 min
  const effectiveGridTtl=g&&!g.wind_speed_500hPa?30*60000:ratio>=0.7?6*60*60000:ratio>=0.45?4*60*60000:_PG_TTL_MS;
  if(g&&Date.now()-g.fetchedAt<effectiveGridTtl&&Math.abs(g.lat-S.lat)<0.2&&Math.abs(g.lon-S.lon)<0.2)return;
  if(Date.now()<(S._pgRetryAt||0))return;
  S._pgRunning=true;const lat=S.lat,lon=S.lon;
  fetchPressureGrid(lat,lon).then(g=>{
    if(S.lat!==lat||S.lon!==lon)return;
    S._pgrid=g;S._pgRetryAt=0;_MI.k=null;
    if(typeof refreshMapIsobars==='function')try{refreshMapIsobars()}catch(e){}
    if(typeof hexFarWinds==='function')try{hexFarWinds()}catch(e){}
    const age=Math.max(0,Date.now()-g.fetchedAt),ageText=age<60000?'under 1m':Math.floor(age/60000)+'m';
    console.log('[Fronts] pressure grid '+g.N+'x'+g.N+' · '+g.times.length+' h · '+(g.cache||'MISS')+' · data '+ageText+' old · via '+g.host);
    if(typeof drawMiniSonar==='function')try{drawMiniSonar()}catch(e){}
  }).catch(e=>{S._pgRetryAt=Date.now()+_frontRetryDelay(e);console.log('[Fronts] pressure grid failed: '+(e&&e.message)+'; retry delayed')}).finally(()=>{S._pgRunning=false});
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
    const cands=[];
    for(let j=0;j<M-1;j++)for(let i=0;i<M-1;i++){
      const v0=f[j*M+i],v1=f[j*M+i+1],v2=f[(j+1)*M+i+1],v3=f[(j+1)*M+i];
      const c=(v0>L?1:0)|(v1>L?2:0)|(v2>L?4:0)|(v3>L?8:0);if(c===0||c===15)continue;
      const e=[[i+(L-v0)/(v1-v0),j],[i+1,j+(L-v1)/(v2-v1)],[i+(L-v3)/(v2-v3),j+1],[i,j+(L-v0)/(v3-v0)]];
      const segs={1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],5:[[3,0],[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[0,2]],10:[[0,1],[2,3]],11:[[1,2]],12:[[1,3]],13:[[0,1]],14:[[0,3]]}[c];
      for(const [a,b] of segs){const A=proj(e[a][0],e[a][1]),B=proj(e[b][0],e[b][1]);path.moveTo(A[0],A[1]);path.lineTo(B[0],B[1]);
        // label candidates: every contour point inside 82% of the dial, scored by
        // a base penalty (dial furniture: 100, i.e. worse than sitting on rain
        // behind a plate — a label must never cover a letter) — ~60% out preferred; range-ring labels (up the N line),
        // N/S/E/W letters, the user's dot and the rim avoided. Rain, the watch
        // label and other labels are added per frame in drawSonarIsobarLabels.
        const fsL=Math.max(8,maxR*0.05);
        if(A[2]<viewR*0.82){
          const dx=A[0]-cx,dy=A[1]-cy,r=Math.hypot(dx,dy);
          let pen=Math.abs(A[2]-viewR*0.6)/viewR;
          if(dy<0&&Math.abs(dx)<fsL*3.2)pen+=100;
          const cr=maxR*0.95;for(const [qx,qy] of [[0,-cr],[0,cr],[-cr,0],[cr,0]])if(Math.hypot(dx-qx,dy-qy)<fsL*4)pen+=100;   // compass letters ride ~95% out (measured on a live render)
          if(r<fsL*2.5)pen+=100;
          cands.push({x:A[0],y:A[1],base:pen});
        }}
    }
    if(cands.length){cands.sort((a,b)=>a.base-b.base);labels.push({t:lblTxt,cands:cands.slice(0,80)})}
  }
  return{path,labels,step};
}
function _isoRgba(a){const h=((typeof _sonarCfg==='object'&&_sonarCfg.colIso)||'#ffbe6e').replace('#','');const n=parseInt(h.length===3?h.split('').map(c=>c+c).join(''):h,16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}
function drawSonarIsobars(ctx,cx,cy,maxR,viewR){
  const cfg=(typeof _sonarCfg==='object'&&_sonarCfg)||{};
  const g=S._pgrid;if(cfg.showIsobars===false||!g||typeof Path2D!=='function')return;
  if(Math.abs(g.lat-S.lat)>0.2||Math.abs(g.lon-S.lon)>0.2)return;
  const k=_pgNowIndex(g);
  const key=[g.fetchedAt,k,S.presUnit,S.lat.toFixed(3),S.lon.toFixed(3),viewR,maxR.toFixed(1),cx.toFixed(1)].join('|');
  if(key!==_isoCache.key){_isoCache={key,..._isoBuild(g,k,cx,cy,maxR,viewR)}}
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,maxR,0,Math.PI*2);ctx.clip();
  // solid warm amber: must not read as the dashed grey state lines
  ctx.strokeStyle=_isoRgba(0.42);ctx.lineWidth=1.2;ctx.lineJoin='round';ctx.stroke(_isoCache.path);
  _isoCache.maxR=maxR;
  ctx.restore();
}
// Labels go on AFTER the rain (owner): each slides along its own isobar to the
// best free spot — clear of echoes, the watch label and the other labels. If
// none is free (rain everywhere), it takes the least-crowded spot and is drawn
// on top of the radar on a dark plate so it stays readable. Placement is cached
// until the rain, the grid or the zoom changes (the sweep only fades dots).
let _isoLblCache={key:'',placed:[]};
function drawSonarIsobarLabels(ctx,occ,extra){
  const cfg=(typeof _sonarCfg==='object'&&_sonarCfg)||{};
  if(cfg.showIsobars===false||!_isoCache.labels||!_isoCache.labels.length)return;
  const fsL=Math.max(8,(_isoCache.maxR||150)*0.05);
  ctx.save();ctx.font=`600 ${fsL}px Inter,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
  const key=_isoCache.key+'|'+occ.length+'|'+(occ.length?Math.round(occ[0].x+occ[occ.length-1].y):0)+'|'+(extra||[]).map(e=>Math.round(e.x)+','+Math.round(e.y)).join(';');
  if(key!==_isoLblCache.key){
    // bucket the occupied circles (16 px cells) so each test is local
    const B=16,grid=new Map(),put=(o)=>{const x0=Math.floor((o.x-o.r)/B),x1=Math.floor((o.x+o.r)/B),y0=Math.floor((o.y-o.r)/B),y1=Math.floor((o.y+o.r)/B);
      for(let a=x0;a<=x1;a++)for(let b=y0;b<=y1;b++){const k=a+','+b;let c=grid.get(k);if(!c)grid.set(k,c=[]);c.push(o)}};
    for(const o of occ)put(o);for(const o of (extra||[]))put(o);
    const hits=(x,y,w,h)=>{let n=0;const seen=new Set();
      for(let a=Math.floor((x-w/2)/B);a<=Math.floor((x+w/2)/B);a++)for(let b=Math.floor((y-h/2)/B);b<=Math.floor((y+h/2)/B);b++){
        const c=grid.get(a+','+b);if(!c)continue;
        for(const o of c){if(seen.has(o))continue;seen.add(o);
          const qx=Math.max(x-w/2,Math.min(o.x,x+w/2)),qy=Math.max(y-h/2,Math.min(o.y,y+h/2));if(Math.hypot(o.x-qx,o.y-qy)<o.r)n++}}
      return n};
    const placed=[];
    for(const L of _isoCache.labels){
      const w=ctx.measureText(L.t).width+6,h=fsL+4;let best=null;
      for(const c of L.cands){
        const n=hits(c.x,c.y,w,h);
        const sc=c.base+n*5+(n?50:0);
        if(!best||sc<best.sc)best={sc,x:c.x,y:c.y,n};
        if(!n&&c.base<0.15)break;             // good free spot, stop early
      }
      if(!best)continue;
      placed.push({t:L.t,x:best.x,y:best.y,w,h,plate:best.n>0});
      put({x:best.x,y:best.y,r:Math.max(w,h)/2});   // labels avoid each other too
    }
    _isoLblCache={key,placed};
  }
  for(const l of _isoLblCache.placed){
    if(l.plate){ctx.fillStyle='rgba(7,11,18,0.78)';ctx.beginPath();
      if(ctx.roundRect)ctx.roundRect(l.x-l.w/2,l.y-l.h/2,l.w,l.h,4);else ctx.rect(l.x-l.w/2,l.y-l.h/2,l.w,l.h);ctx.fill()}
    ctx.lineWidth=3;ctx.strokeStyle='rgba(7,11,18,0.9)';ctx.strokeText(l.t,l.x,l.y);ctx.fillStyle=_isoRgba(0.95);ctx.fillText(l.t,l.x,l.y);
  }
  ctx.restore();
}
if(typeof window!=='undefined'){window.drawSonarIsobars=drawSonarIsobars;window.drawSonarIsobarLabels=drawSonarIsobarLabels}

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

// ── Stage 3: objective fronts ────────────────────────────────────────────────
// Ingredients (standard objective frontal analysis):
//   τ = θe, equivalent potential temperature (temperature AND moisture, so a
//       dry line counts as well as a temperature front); lightly smoothed
//   |∇τ|        strength of the boundary
//   TFP = −∇|∇τ|·∇τ/|∇τ|   thermal front parameter (Renard & Clarke 1965,
//       Mon. Wea. Rev. 93:547) — positive on the WARM edge of the gradient
//       zone, which is where a front is drawn
//   −∇·V        10 m wind convergence along the boundary
// A front cell needs a strong gradient, positive TFP and convergence; cells
// join 8-connected into lines, and only elongated lines are kept. Each line is
// found at every hour of the grid (past 3 h + model 7 h) and tracked by
// overlap; its motion is a regression of its mean position along its normal.
// Moving toward the warm side = COLD front, toward the cold side = WARM, slower
// than 5 mph = STATIONARY. Thresholds are app tuning for a ~120 km grid.
const _FR_MIN_GRAD=3.5,_FR_MIN_TFP=0.2,_FR_MIN_CELLS=4,_FR_MIN_ELONG=2.0,_FR_STAT_MPH=5;
function _thetaE(Tc,Tdc,p){const e=6.112*Math.exp(17.67*Tdc/(Tdc+243.5)),r=0.622*e/(p-e);return(Tc+273.15+2500*r)*Math.pow(1000/p,0.2854)}
function _frFields(g,k){
  const N=g.N,h=(N-1)/2,dy=g.stepLat*111.32;
  const latOf=j=>g.lat+(h-j)*g.stepLat,dxk=j=>g.stepLon*111.32*Math.cos(latOf(j)*Math.PI/180);
  const tau=new Float64Array(N*N),u=new Float64Array(N*N),v=new Float64Array(N*N);
  for(let n=0;n<N*N;n++){
    tau[n]=_thetaE(g.temperature_2m[k][n],g.dew_point_2m[k][n],g.pressure_msl[k][n]);
    const s=g.wind_speed_10m[k][n]*0.44704,d=g.wind_direction_10m[k][n]*Math.PI/180;u[n]=-s*Math.sin(d);v[n]=-s*Math.cos(d);
  }
  const ts=new Float64Array(N*N);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){let s=0,c=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const I=i+a,J=j+b;if(I>=0&&J>=0&&I<N&&J<N){const w=(a||b)?1:2;s+=w*tau[J*N+I];c+=w}}ts[j*N+i]=s/c}
  const gx=(f,i,j)=>(f[j*N+i+1]-f[j*N+i-1])/(2*dxk(j)),gy=(f,i,j)=>(f[(j-1)*N+i]-f[(j+1)*N+i])/(2*dy);   // per km, y = north
  const G=new Float64Array(N*N),Gx=new Float64Array(N*N),Gy=new Float64Array(N*N);
  for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const a=gx(ts,i,j),b=gy(ts,i,j),n=j*N+i;Gx[n]=a;Gy[n]=b;G[n]=Math.hypot(a,b)*100}
  const cells=[];
  for(let j=2;j<N-2;j++)for(let i=2;i<N-2;i++){
    const n=j*N+i,mag=G[n];if(!(mag>=_FR_MIN_GRAD))continue;
    const ex=Gx[n]*100/mag,ey=Gy[n]*100/mag;                 // unit vector toward the warm side
    const tfp=-(gx(G,i,j)*ex+gy(G,i,j)*ey)*100;
    const conv=-(gx(u,i,j)+gy(v,i,j))*1e2;                  // 1e-5 s^-1
    if(tfp>=_FR_MIN_TFP&&conv>0)cells.push({i,j,mag,ex,ey,conv});
  }
  return cells;
}
// cells → elongated lines, in grid units; x east, y north, origin = user
function _frLines(g,cells){
  const N=g.N,h=(N-1)/2,map=new Map();for(const c of cells)map.set(c.j*N+c.i,c);
  const seen=new Set(),lines=[];
  for(const c of cells){
    const k0=c.j*N+c.i;if(seen.has(k0))continue;const comp=[],st=[k0];seen.add(k0);
    while(st.length){const n=st.pop(),cc=map.get(n);comp.push(cc);
      for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const m=(cc.j+b)*N+cc.i+a;if(map.has(m)&&!seen.has(m)&&cc.i+a>=0&&cc.i+a<N){seen.add(m);st.push(m)}}}
    if(comp.length<_FR_MIN_CELLS)continue;
    const kx=g.stepLon*69.17*Math.cos(g.lat*Math.PI/180),ky=g.stepLat*69.0;      // miles per grid step
    const P=comp.map(q=>({x:(q.i-h)*kx,y:(h-q.j)*ky,w:q.mag,ex:q.ex,ey:q.ey,i:q.i,j:q.j}));
    let W=0,mx=0,my=0,wx=0,wy=0;for(const p of P){W+=p.w;mx+=p.w*p.x;my+=p.w*p.y;wx+=p.w*p.ex;wy+=p.w*p.ey}mx/=W;my/=W;
    let sxx=0,syy=0,sxy=0;for(const p of P){const dx=p.x-mx,dy=p.y-my;sxx+=p.w*dx*dx;syy+=p.w*dy*dy;sxy+=p.w*dx*dy}
    const hh=Math.sqrt(((sxx-syy)/2)**2+sxy*sxy),l1=(sxx+syy)/2+hh,l2=Math.max(1e-6,(sxx+syy)/2-hh),el=Math.sqrt(l1/l2);
    if(el<_FR_MIN_ELONG&&comp.length<8)continue;
    const ang=0.5*Math.atan2(2*sxy,sxx-syy);
    // normal pointing to the WARM side (mean of the cells' warm vectors)
    let nx=-Math.sin(ang),ny=Math.cos(ang);if(nx*wx+ny*wy<0){nx=-nx;ny=-ny}
    // ordered polyline along the axis (bin by axis coordinate, ~1 grid step)
    const ax=Math.cos(ang),ay=Math.sin(ang),bins=new Map(),step=Math.min(kx,ky);
    for(const p of P){const t=(p.x-mx)*ax+(p.y-my)*ay,b=Math.round(t/step);const q=bins.get(b)||{x:0,y:0,w:0};q.x+=p.w*p.x;q.y+=p.w*p.y;q.w+=p.w;bins.set(b,q)}
    const poly=[...bins.entries()].sort((a,b)=>a[0]-b[0]).map(([,q])=>[q.x/q.w,q.y/q.w]);
    lines.push({cells:comp.map(q=>q.j*N+q.i),mx,my,nx,ny,el:+el.toFixed(1),n:comp.length,poly,strength:W/comp.length});
  }
  return lines;
}
// Track lines through every grid hour; motion along the warm-side normal.
function analyseFronts(g){
  if(!g||!g.temperature_2m)return null;
  const T=g.times.length,k0=_pgNowIndex(g);
  const per=[];for(let k=0;k<T;k++)per.push(_frLines(g,_frFields(g,k)));
  const tracks=[];
  for(const L of per[k0]){
    const tr=[{k:k0,L}];
    for(const dir of [-1,1]){let prev=L;
      for(let k=k0+dir;k>=0&&k<T;k+=dir){
        let best=null,bo=0;
        for(const C of per[k]){const s=new Set(prev.cells);let o=0;for(const c of C.cells)if(s.has(c))o++;
          // also accept a near neighbour within one grid step of the normal
          const d=Math.abs((C.mx-prev.mx)*prev.nx+(C.my-prev.my)*prev.ny);if(o>bo||(!o&&!bo&&d<Math.max(g.stepLat*69,40)&&!best)){bo=o;best=C}}
        if(!best)break;tr.push({k,L:best});prev=best;}
    }
    tr.sort((a,b)=>a.k-b.k);
    // regression of normal position vs hours → speed toward the warm side
    const nx=L.nx,ny=L.ny,pts=tr.map(o=>[(g.times[o.k]-g.times[k0])/3.6e6,o.L.mx*nx+o.L.my*ny]);
    let vn=null;
    if(pts.length>=3){const n=pts.length,sx=pts.reduce((a,p)=>a+p[0],0)/n,sy=pts.reduce((a,p)=>a+p[1],0)/n;
      let num=0,den=0;for(const p of pts){num+=(p[0]-sx)*(p[1]-sy);den+=(p[0]-sx)**2}vn=den>0?num/den:null}
    const type=vn==null?'unknown':Math.abs(vn)<_FR_STAT_MPH?'stationary':vn>0?'cold':'warm';
    // distance from the user to the line now, along the normal (sign: + = user on the warm side)
    const dUser=-(L.mx*nx+L.my*ny);
    // Magellan ETA: the line reaches the user when its normal position reaches 0
    let etaH=null;
    if(vn!=null&&Math.abs(vn)>=1){const t=dUser/vn;if(t>0&&t<=72)etaH=t}
    tracks.push({type,vn:vn==null?null:+vn.toFixed(1),hours:tr.length,distMi:Math.round(Math.abs(dUser)),userWarmSide:dUser>0,etaH:etaH==null?null:+etaH.toFixed(1),
      poly:L.poly,nx,ny,el:L.el,n:L.n,strength:+L.strength.toFixed(1),track:tr.map(o=>({k:o.k,mx:Math.round(o.L.mx),my:Math.round(o.L.my)}))});
  }
  tracks.sort((a,b)=>(a.etaH??1e9)-(b.etaH??1e9)||a.distMi-b.distMi);
  return{at:g.times[k0],fronts:tracks};
}
if(typeof window!=='undefined')window.analyseFronts=analyseFronts;

// ── Radar tab: animated isobars (owner: animate on the map, keep the sonar static)
// Contours are traced in grid space and emitted as lat/lon polylines, one
// MultiPolyline per level, plus H / L at interior pressure extremes. A small
// time bar (▶, slider, "−12h … Now … +24h") steps through the grid hours.
// Levels are round values in the user's pressure unit; wider spacing than the
// sonar because the map shows far more of the field.
const _MI={on:false,layer:null,k:null,timer:null,playing:false};
try{_MI.on=localStorage.getItem('st_mapIsobars')==='1'}catch(e){}
function _miLevels(g,k){
  const P=g.pressure_msl[k];let lo=1e9,hi=-1e9;for(const v of P)if(isFinite(v)){if(v<lo)lo=v;if(v>hi)hi=v}
  const U_=[[0.02953,0.05,0.1,2],[1,2,4,0],[0.75006,2,3,0],[0.1,0.2,0.4,1]][(S.presUnit>=0&&S.presUnit<=3)?S.presUnit:1];
  const fu=U_[0],step=(hi-lo)*fu<20*U_[1]?U_[1]:U_[2],out=[];   // fine spacing unless the field spans >20 lines
  for(let n=Math.ceil(lo*fu/step-1e-9);n*step<=hi*fu+1e-9;n++)out.push({mb:n*step/fu,txt:(n*step).toFixed(U_[3])});
  return out;
}
function _miBuild(g,k){
  const N=g.N,P=g.pressure_msl[k],grp=L.layerGroup();
  const ll=(fi,fj)=>_pgLatLon(g,fi,fj);
  for(const lev of _miLevels(g,k)){
    const L0=lev.mb,segs=[];let lab=null;
    for(let j=0;j<N-1;j++)for(let i=0;i<N-1;i++){
      const v0=P[j*N+i],v1=P[j*N+i+1],v2=P[(j+1)*N+i+1],v3=P[(j+1)*N+i];
      const c=(v0>L0?1:0)|(v1>L0?2:0)|(v2>L0?4:0)|(v3>L0?8:0);if(c===0||c===15)continue;
      const e=[[i+(L0-v0)/(v1-v0),j],[i+1,j+(L0-v1)/(v2-v1)],[i+(L0-v3)/(v2-v3),j+1],[i,j+(L0-v0)/(v3-v0)]];
      const tab={1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],5:[[3,0],[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[0,2]],10:[[0,1],[2,3]],11:[[1,2]],12:[[1,3]],13:[[0,1]],14:[[0,3]]}[c];
      for(const [a,b] of tab){const A=ll(e[a][0],e[a][1]),B=ll(e[b][0],e[b][1]);segs.push([A,B]);
        const d=Math.abs(j-(N-1)/2)+Math.abs(i-(N-1)/2);if(!lab||d<lab.d)lab={d,at:A}}
    }
    if(!segs.length)continue;
    L.polyline(segs,{color:'#ffbe6e',weight:1.6,opacity:0.75,interactive:false}).addTo(grp);
    if(lab)L.marker(lab.at,{interactive:false,icon:L.divIcon({className:'iso-lbl',html:lev.txt,iconSize:null})}).addTo(grp);
  }
  // H / L: strict 3x3 extremes in the interior
  for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){
    const v=P[j*N+i];let mx=true,mn=true;
    for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){if(!a&&!b)continue;const w=P[(j+b)*N+i+a];if(w>=v)mx=false;if(w<=v)mn=false}
    if(mx||mn)L.marker(ll(i,j),{interactive:false,icon:L.divIcon({className:'iso-hl '+(mx?'iso-h':'iso-l'),html:mx?'H':'L',iconSize:null})}).addTo(grp);
  }
  return grp;
}
function _miFmtHour(g,k){
  const k0=_pgNowIndex(g),dh=Math.round((g.times[k]-g.times[k0])/3.6e6);
  const clk=(typeof fmtClock==='function')?fmtClock(new Date(g.times[k])):new Date(g.times[k]).toLocaleTimeString([],{hour:'numeric'});
  return dh===0?'Now · '+clk:(dh>0?'+':'−')+Math.abs(dh)+'h · '+clk+(dh>0?' (fcst)':'');
}
function _miBar(){
  let bar=document.getElementById('pres-anim-bar');const host=S.map&&S.map.getContainer();
  if(!bar&&host){
    bar=document.createElement('div');bar.id='pres-anim-bar';bar.className='radar-anim-bar pres-anim-bar';
    bar.innerHTML='<button id="pres-anim-play" class="pres-play" aria-label="Play pressure loop">▶</button>'
      +'<input type="range" id="pres-anim-slider" min="0" max="0" value="0" class="flex-1">'
      +'<span id="pres-anim-time" class="pres-time"></span>'
      +'<span id="pres-anim-age" style="font-size:0.55em;color:#ffcf8f;white-space:nowrap"></span>';
    host.appendChild(bar);
    ['click','dblclick','mousedown','touchstart','pointerdown','wheel'].forEach(ev=>bar.addEventListener(ev,e=>e.stopPropagation(),{passive:ev!=='click'}));
    bar.querySelector('#pres-anim-play').onclick=()=>{_MI.playing?_miStop():_miPlay()};
    bar.querySelector('#pres-anim-slider').oninput=e=>{_miStop();_miShow(+e.target.value)};
  }
  return bar;
}
function _miShow(k){
  const g=S._pgrid;if(!g||!S.map)return;
  k=Math.max(0,Math.min(g.times.length-1,k));_MI.k=k;
  if(_MI.layer){S.map.removeLayer(_MI.layer);_MI.layer=null}
  _MI.layer=_miBuild(g,k).addTo(S.map);
  const bar=_miBar();if(!bar)return;
  const sl=bar.querySelector('#pres-anim-slider');sl.max=g.times.length-1;sl.value=k;sl.style.setProperty('--pct',(k/(g.times.length-1)).toFixed(3));
  bar.querySelector('#pres-anim-time').textContent=_miFmtHour(g,k);
  const ageEl=bar.querySelector('#pres-anim-age');
  if(ageEl){
    const age=Math.max(0,Date.now()-(g.fetchedAt||Date.now())),mins=Math.floor(age/60000);
    const ageText=mins<1?'<1m':mins<60?mins+'m':Math.floor(mins/60)+'h';
    ageEl.textContent='data '+ageText;
    ageEl.title='Downloaded '+ageText+' ago · frame valid '+new Date(g.times[k]).toISOString()+' · model initialization time not supplied';
  }
  // sit above the radar loop's bar when both are open
  const rb=document.getElementById('radar-anim-bar');bar.style.bottom=(rb&&rb.style.display!=='none')?'76px':'36px';
}
function _miPlay(){
  const g=S._pgrid;if(!g)return;_MI.playing=true;
  const b=document.getElementById('pres-anim-play');if(b)b.textContent='❚❚';
  clearInterval(_MI.timer);
  _MI.timer=setInterval(()=>{const n=g.times.length;let k=(_MI.k==null?0:_MI.k)+1;if(k>=n)k=0;_miShow(k)},650);
}
function _miStop(){_MI.playing=false;clearInterval(_MI.timer);_MI.timer=null;const b=document.getElementById('pres-anim-play');if(b)b.textContent='▶'}
function refreshMapIsobars(){
  const btn=document.getElementById('btn-isobars');if(btn)btn.style.opacity=_MI.on?1:0.4;
  const bar=document.getElementById('pres-anim-bar');
  if(!_MI.on||!S.map||!S._pgrid){
    _miStop();if(_MI.layer&&S.map){S.map.removeLayer(_MI.layer)}_MI.layer=null;if(bar)bar.style.display='none';
    if(_MI.on&&!S._pgrid)maybeFetchPressureGrid();
    return;
  }
  _miBar().style.display='flex';
  _miShow(_MI.k==null||_MI.k>=S._pgrid.times.length?_pgNowIndex(S._pgrid):_MI.k);
}
function toggleMapIsobars(){
  _MI.on=!_MI.on;try{localStorage.setItem('st_mapIsobars',_MI.on?'1':'0')}catch(e){}
  if(!_MI.on)_MI.k=null;
  refreshMapIsobars();
}
if(typeof window!=='undefined'){window.toggleMapIsobars=toggleMapIsobars;window.refreshMapIsobars=refreshMapIsobars}
if(typeof module!=='undefined'&&module.exports)module.exports={analyseFronts,pgGeostrophic,_frFields,_frLines,_pgNowIndex,fetchPressureGrid,_thetaE};

// ── Front passage AT THE USER, from a 72-h point forecast (meteogram) ────────
// Tracking a detected front across a ~76-mi grid hour by hour proved fragile
// (2026-12-04: the track hopped 400 mi W → 20 mi E between hours). For "when
// does it reach ME" the robust signal is the user's own hourly forecast: a
// frontal passage shows up as a sharp θe change, a wind shift and a pressure
// trough within a few hours of each other. One tiny request, 12 h back + 72 h.
const _PM_VARS=['temperature_2m','dew_point_2m','pressure_msl','wind_speed_10m','wind_direction_10m','precipitation'];
function _frontPointMatches(m,lat,lon){
  return !!m&&Number.isFinite(+m.lat)&&Number.isFinite(+m.lon)
    &&Math.abs(m.lat-lat)<0.05&&Math.abs(m.lon-lon)<0.05;
}
function _frontMeteogramValid(m){
  return !!m&&Array.isArray(m.times)&&m.times.length>3
    &&m.times.every(t=>Number.isFinite(+t))
    &&['temperature_2m','dew_point_2m','pressure_msl','wind_speed_10m','wind_direction_10m']
      .every(k=>Array.isArray(m[k])&&m[k].length===m.times.length
        &&m[k].some(v=>v!=null&&Number.isFinite(+v)));
}
function _frontTimestamp(value,timeZone){
  const text=String(value);
  if(/[zZ]$|[+-]\d{2}:?\d{2}$/.test(text))return Date.parse(text);
  if(!timeZone||timeZone==='auto')return Date.parse(text);
  const wall=Date.parse(text+'Z');if(!Number.isFinite(wall))return NaN;
  try{
    let stamp=wall;
    const fmt=new Intl.DateTimeFormat('en-US',{timeZone,timeZoneName:'longOffset'});
    for(let i=0;i<2;i++){
      const zone=fmt.formatToParts(new Date(stamp)).find(p=>p.type==='timeZoneName')?.value||'GMT';
      const match=/^GMT(?:([+-])(\d{1,2})(?::?(\d{2}))?)?$/.exec(zone);
      if(!match)return Date.parse(text);
      const offset=(match[1]==='-'?-1:1)*((+match[2]||0)*60+(+match[3]||0))*60000;
      stamp=wall-offset;
    }
    return stamp;
  }catch(e){return Date.parse(text)}
}
function _frontWeatherMeteogram(){
  if(typeof S==='undefined'||S.lat==null||S.lon==null
    ||S._lastWeatherLat==null||S._lastWeatherLon==null
    ||Math.abs(S._lastWeatherLat-S.lat)>=0.05||Math.abs(S._lastWeatherLon-S.lon)>=0.05)return null;
  const data=S._lastWeatherData||{},h=S._hourlyData||data.hourly;
  const fetchedAt=Number(data._providerMeta&&data._providerMeta.fetchedAt)||S._lastWeatherFetch||0;
  if(!h||!Array.isArray(h.time)||!fetchedAt)return null;
  const meta=data._providerMeta||{};
  const times=h.time.map(t=>_frontTimestamp(t,data.timezone));
  const m={lat:S._lastWeatherLat,lon:S._lastWeatherLon,fetchedAt,
    downloadedAt:Number(meta.downloadedAt)||fetchedAt,ageMs:Number(meta.ageMs)||Math.max(0,Date.now()-fetchedAt),
    times,provider:meta.source||'Weather forecast',
    sourceLabel:(meta.source||'Weather forecast')+' hourly forecast',
     validFrom:meta.validFrom?_frontTimestamp(meta.validFrom,data.timezone):times[0]||null,
     validTo:meta.validTo?_frontTimestamp(meta.validTo,data.timezone):times[times.length-1]||null,
    modelInitializedAt:meta.modelInitializedAt||null,
    modelInitializationAvailable:!!(meta.modelInitializationAvailable&&meta.modelInitializedAt),
    cache:meta.cache||null,_fromWeather:true};
  for(const key of ['temperature_2m','dew_point_2m','pressure_msl','wind_speed_10m','wind_direction_10m']){
    if(!Array.isArray(h[key]))return null;
    // Storm-front thresholds use mph; the main weather request uses km/h.
    m[key]=key==='wind_speed_10m'?h[key].map(v=>v==null?null:+v*0.621371):h[key];
  }
  return _frontMeteogramValid(m)?m:null;
}
function _readFrontMeteogramCache(lat,lon){
  try{
    const m=JSON.parse(localStorage.getItem(_PM_CACHE_KEY)||'null');
    if(_frontMeteogramValid(m)&&_frontPointMatches(m,lat,lon)
      &&Date.now()-m.fetchedAt>=0&&Date.now()-m.fetchedAt<=_FRONT_MAX_STALE_MS)return m;
  }catch(e){}
  return null;
}
async function fetchPointMeteogram(lat,lon){
  const q='latitude='+lat.toFixed(3)+'&longitude='+lon.toFixed(3)+'&hourly='+_PM_VARS.join(',')+'&past_hours=12&forecast_hours=72&wind_speed_unit=mph&timezone=GMT';
  const host='api.open-meteo.com';
  const r=await fetch('https://'+host+'/v1/forecast?'+q,{signal:AbortSignal.timeout(12000)});
  if(!r.ok)throw _frontApiError(r,host);
  const metadata=typeof OpenMeteoClient!=='undefined'?OpenMeteoClient.metadata(r):{fetchedAt:Date.now(),ageMs:0,cache:'MISS'};
  const j=await r.json(),h=j.hourly;if(!h||!h.time)throw new Error('Open-Meteo returned no hourly block');
  const times=h.time.map(t=>Date.parse(t+'Z'));
  const m={lat,lon,fetchedAt:metadata.fetchedAt,downloadedAt:Date.now(),ageMs:metadata.ageMs,
    cache:metadata.cache,provider:'Open-Meteo',sourceLabel:'Open-Meteo point forecast',
    validFrom:times[0]||null,validTo:times[times.length-1]||null,
    modelInitializedAt:null,modelInitializationAvailable:false,times};
  for(const v of _PM_VARS)m[v]=h[v];
  return m;
}
function frontMeteogramForLocation(){
  if(typeof S==='undefined'||S.lat==null||S.lon==null)return null;
  const now=Date.now();
  const candidates=[];
  const add=(m,source,locTol=0.05)=>{
    if(!_frontMeteogramValid(m)||Math.abs(m.lat-S.lat)>=locTol||Math.abs(m.lon-S.lon)>=locTol)return;
    const age=now-m.fetchedAt;
    if(age<0||age>_FRONT_MAX_STALE_MS)return;
    const sourceLabel=source==='cache'
      ?'Open-Meteo cached point forecast'
      :m.sourceLabel||m.provider||(source==='grid'?'Open-Meteo regional pressure grid':source==='point'?'Open-Meteo point forecast':'Forecast source');
    const validFrom=m.validFrom||m.times[0]||null,validTo=m.validTo||m.times[m.times.length-1]||null;
    candidates.push(Object.assign({},m,{_ageMs:age,
      _downloadAgeMs:Math.max(0,now-(Number(m.downloadedAt)||Number(m.fetchedAt)||now)),
      _sourceLabel:sourceLabel,validFrom,validTo,
      provider:m.provider||(['point','cache','grid'].includes(source)?'Open-Meteo':sourceLabel),
      modelInitializationAvailable:!!(m.modelInitializationAvailable&&m.modelInitializedAt),
      _fromGrid:source==='grid',_fromWeather:source==='weather'}));
  };
  add(S._pmet,'point');
  add(_readFrontMeteogramCache(S.lat,S.lon),'cache');
  add(_frontWeatherMeteogram(),'weather');
  const g=S._pgrid;
  if(g&&g.times&&Number.isInteger(g.N)&&g.N>=1){
    const center=Math.floor(g.N/2)*g.N+Math.floor(g.N/2);
    const fallback={lat:g.lat,lon:g.lon,fetchedAt:g.fetchedAt,downloadedAt:g.downloadedAt,
      ageMs:g.ageMs,cache:g.cache,provider:g.provider,sourceLabel:g.sourceLabel,
      validFrom:g.validFrom||g.times[0]||null,validTo:g.validTo||g.times[g.times.length-1]||null,
      modelInitializedAt:g.modelInitializedAt,modelInitializationAvailable:g.modelInitializationAvailable,times:g.times};
    for(const key of ['temperature_2m','dew_point_2m','pressure_msl','wind_speed_10m','wind_direction_10m']){
      if(!Array.isArray(g[key])){fallback[key]=null;break}
      fallback[key]=g[key].map(row=>row&&Number.isFinite(row[center])?row[center]:null);
    }
    add(fallback,'grid',0.2);
  }
  candidates.sort((a,b)=>a._ageMs-b._ageMs);
  const nws=_frontNwsMeteogram(candidates[0]);
  return nws||candidates[0]||null;
}
// v8.32: in the US, time fronts from the NWS forecast grid (the official
// forecast) — the Open-Meteo series at the Georgia lodge (Dec 20) ran 4-8°F
// cooler and ended before Wednesday's real warm front. NWS gives no hourly
// pressure, so it is borrowed from the Open-Meteo series (nearest hour), or
// held at 1016 hPa; θe barely depends on it. Open-Meteo stays the fallback.
const _FRONT_NWS_MAX_AGE_MS=3*3600000;
function _nwsLayerHourly(layer,toUnit,t0,t1){
  const out=new Map();
  if(!layer||!Array.isArray(layer.values)||typeof _parseNwsValidTime!=='function')return out;
  for(const v of layer.values){
    const p=_parseNwsValidTime(v.validTime);if(!p||v.value==null||!Number.isFinite(+v.value))continue;
    for(let i=0;i<Math.max(1,Math.round(p.hours));i++){
      const h=Math.floor((p.startMs+i*3600000)/3600000)*3600000;
      if(h>=t0&&h<=t1)out.set(h,toUnit(+v.value));
    }
  }
  return out;
}
function _frontNwsMeteogram(om){
  if(typeof S==='undefined'||S.lat==null)return null;
  const g=S._nwsGrid,now=Date.now();
  if(!g||!g.props||now-g.fetchedAt>_FRONT_NWS_MAX_AGE_MS||Math.abs(g.lat-S.lat)>=0.05||Math.abs(g.lon-S.lon)>=0.05)return null;
  const P=g.props,t0=Math.floor((now-24*3600000)/3600000)*3600000,t1=now+7*86400000;
  const km=v=>v*0.621371,c=v=>v;
  const T=_nwsLayerHourly(P.temperature,c,t0,t1),Td=_nwsLayerHourly(P.dewpoint,c,t0,t1),
        WD=_nwsLayerHourly(P.windDirection,c,t0,t1),WS=_nwsLayerHourly(P.windSpeed,km,t0,t1);
  const times=[...T.keys()].filter(h=>Td.has(h)&&WD.has(h)&&WS.has(h)).sort((a,b)=>a-b);
  if(times.length<24)return null;
  const press=h=>{
    if(om&&Array.isArray(om.times)&&Array.isArray(om.pressure_msl)){
      let bi=-1,bd=Infinity;for(let i=0;i<om.times.length;i++){const d=Math.abs(om.times[i]-h);if(d<bd&&Number.isFinite(om.pressure_msl[i])){bd=d;bi=i}}
      if(bi>=0&&bd<=3*3600000)return om.pressure_msl[bi];
    }
    return 1016;
  };
  const m={lat:g.lat,lon:g.lon,fetchedAt:g.fetchedAt,downloadedAt:g.fetchedAt,provider:'NWS',sourceLabel:'NWS forecast grid',_sourceLabel:'NWS forecast grid',
    _ageMs:now-g.fetchedAt,_downloadAgeMs:now-g.fetchedAt,validFrom:times[0],validTo:times[times.length-1],modelInitializationAvailable:false,_fromNws:true,
    times,temperature_2m:times.map(h=>T.get(h)),dew_point_2m:times.map(h=>Td.get(h)),pressure_msl:times.map(press),
    wind_direction_10m:times.map(h=>WD.get(h)),wind_speed_10m:times.map(h=>WS.get(h))};
  return _frontMeteogramValid(m)?m:null;
}
function maybeFetchMeteogram(){
  if(typeof S==='undefined'||S.lat==null||S._pmRunning)return;
  if(!_frontMeteogramValid(S._pmet)||!_frontPointMatches(S._pmet,S.lat,S.lon)){
    const cached=_readFrontMeteogramCache(S.lat,S.lon);if(cached)S._pmet=cached;
  }
  const m=S._pmet;
  if(m&&Date.now()-m.fetchedAt<_PM_TTL_MS&&_frontPointMatches(m,S.lat,S.lon))return;
  const weatherModel=_frontWeatherMeteogram();
  if(weatherModel&&Date.now()-weatherModel.fetchedAt<_PM_TTL_MS)return;
  if(Date.now()<(S._pmRetryAt||0))return;
  S._pmRunning=true;const lat=S.lat,lon=S.lon;
  fetchPointMeteogram(lat,lon).then(m=>{if(S.lat===lat&&S.lon===lon){
    S._pmet=m;S._pmRetryAt=0;
    try{localStorage.setItem(_PM_CACHE_KEY,JSON.stringify(m))}catch(e){}
    console.log('[Fronts] meteogram '+m.times.length+' h')
  }})
    .catch(e=>{S._pmRetryAt=Date.now()+_frontRetryDelay(e);console.log('[Fronts] meteogram failed: '+(e&&e.message)+'; retry delayed')})
    .finally(()=>{S._pmRunning=false});
}
if(typeof window!=='undefined'){window.maybeFetchMeteogram=maybeFetchMeteogram;window.frontMeteogramForLocation=frontMeteogramForLocation}
// Classify frontal passages in the user's meteogram. Signatures (app tuning,
// after the standard surface-analysis cues):
//   COLD   θe falls >= 6 K within 6 h AND the wind veers into W..N (from) at
//          >= 6 mph, with the pressure trough within ±3 h of the drop
//   WARM   θe rises >= 6 K within 6 h AND the wind backs into SE..SW AND the
//          dew point rises >= 5°F (morning sun alone raises θe; a warm front
//          brings moisture — the first live series showed exactly that trap)
//   WEAK   a veer into W..N with only a 3-6 K θe fall, or winds under 6 mph —
//          a boundary washing out: a wind shift, not a change of air mass
//   TEMPERATURE (v7.97, owner's idea; app tuning): the forecast air must agree.
//          Mean temperature over the same number of hours after vs before the
//          passage (up to 24 h each side, at least 12) — equal spans keep the
//          day/night swing from deciding it. COLD needs a fall of >= 2°F (else
//          it is only a wind shift); WARM needs a rise of >= 2°F (else none).
//          With under 12 h on a side the check is skipped.
// Times are when θe changes fastest. Only the future part of the series counts.
const _FRONT_MIN_TURN=45;   // app tuning, Dec 20 lodge series
function _windTurn(a,b){const d=Math.abs((((b-a)%360)+360)%360);return Math.min(d,360-d)}
function _wfrom(d,a,b){d=(d+360)%360;return a<=b?d>=a&&d<=b:d>=a||d<=b}
function _frontTempChangeF(m,st){
  const T=m.temperature_2m,n=T.length;
  const w=Math.min(24,st+1,n-1-st);
  if(w<12)return null;
  let a=0,b=0,na=0,nb=0;
  for(let k=st-w+1;k<=st;k++)if(Number.isFinite(T[k])){b+=T[k];nb++}
  for(let k=st+1;k<=st+w;k++)if(Number.isFinite(T[k])){a+=T[k];na++}
  if(na<w*0.8||nb<w*0.8)return null;
  return (a/na-b/nb)*1.8;
}
function frontPassages(m){
  if(!m||!m.times)return null;
  const n=m.times.length,now=Date.now(),te=[];
  for(let i=0;i<n;i++)te.push(_thetaE(m.temperature_2m[i],m.dew_point_2m[i],m.pressure_msl[i]));
  let i0=0;while(i0<n-1&&m.times[i0+1]<=now)i0++;
  const cand=[];
  for(let i=i0;i<n-3;i++){
    // largest θe change from i within 6 h
    let best=0,bj=i;for(let j=i+1;j<=Math.min(n-1,i+6);j++){const d=te[j]-te[i];if(Math.abs(d)>Math.abs(best)){best=d;bj=j}}
    const pre=m.wind_direction_10m[i];
    let veer=null,back=null;
    for(let j=i+1;j<=Math.min(n-1,i+6);j++){const d=m.wind_direction_10m[j];
      // v8.32: a real shift turns >= 45° — a wind grazing a sector edge
      // (232°->251°, 86°->125° at the lodge, Dec 20) is not a front
      const turn=_windTurn(pre,d);
      if(veer==null&&turn>=_FRONT_MIN_TURN&&_wfrom(pre,90,250)&&_wfrom(d,250,30))veer=j;
      if(back==null&&turn>=_FRONT_MIN_TURN&&_wfrom(pre,330,120)&&_wfrom(d,120,250))back=j;}
    let kind=null;
    if(best<=-3&&veer!=null){
      let pmin=i;for(let j=Math.max(0,i-3);j<=Math.min(n-1,bj+3);j++)if(m.pressure_msl[j]<m.pressure_msl[pmin])pmin=j;
      const after=Math.max(...m.wind_speed_10m.slice(veer,Math.min(n,veer+4)));
      kind=(best<=-6&&after>=6)?'cold':'weak';
      // steepest hour of the change = passage time
      let st=i,sd=0;for(let j=i;j<bj;j++){const d=te[j+1]-te[j];if(d<sd){sd=d;st=j}}
      const dT=_frontTempChangeF(m,st);
      if(kind==='cold'&&dT!=null&&dT>-2)kind='weak';      // no cooling: a wind shift, not a cold front
      cand.push({type:kind,dT24F:dT==null?null:Math.round(dT),t:m.times[st]+1800000,dTheta:+best.toFixed(1),dTdF:Math.round((m.dew_point_2m[bj]-m.dew_point_2m[i])*1.8),
        windFrom:Math.round(pre),windTo:Math.round(m.wind_direction_10m[veer]),windAfterMph:Math.round(after),pTroughAt:m.times[pmin]});
    }else if(best>=6&&back!=null&&(m.dew_point_2m[bj]-m.dew_point_2m[i])*1.8>=5){
      let st=i,sd=0;for(let j=i;j<bj;j++){const d=te[j+1]-te[j];if(d>sd){sd=d;st=j}}
      const dT=_frontTempChangeF(m,st);
      if(dT!=null&&dT<2)continue;                        // no warming: not a warm front
      kind='warm';cand.push({type:'warm',dT24F:dT==null?null:Math.round(dT),t:m.times[st]+1800000,dTheta:+best.toFixed(1),dTdF:Math.round((m.dew_point_2m[bj]-m.dew_point_2m[i])*1.8),windFrom:Math.round(pre),windTo:Math.round(m.wind_direction_10m[back])});
    }
  }
  // one event per change: strongest first, nothing else within 6 h of it
  const rank=e=>(e.type==='weak'?0:10)+Math.abs(e.dTheta);
  cand.sort((a,b)=>rank(b)-rank(a));
  const out=[];for(const e of cand)if(!out.some(o=>Math.abs(o.t-e.t)<6*3.6e6))out.push(e);
  out.sort((a,b)=>a.t-b.t);
  return{events:out,horizonH:Math.round((m.times[n-1]-now)/3.6e6)};
}
if(typeof window!=='undefined')window.frontPassages=frontPassages;
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{frontPassages,_frontTempChangeF,_windTurn,_frontNwsMeteogram});
