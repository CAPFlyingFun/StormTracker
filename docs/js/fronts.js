// StormTracker — PRESSURE GRID / FRONTS (v7.58, stage 1: data)
//
// The owner's idea: fronts are long lines (Texas to Tennessee) that radar only
// sees in pieces, so find them in the PRESSURE field instead — a front lies in
// a pressure trough with a wind shift — and track how that trough moves.
//
// Stage 1 fetches one Open-Meteo request for a 15x15 grid (~40 mi spacing,
// ~±280 mi) around the user: MSL pressure, 2 m temperature and dew point, 10 m
// wind, for the past 3 h and the next 7 h. Open-Meteo accepts many coordinates
// in one call and returns one result per point. Cached 30 min per location.
const _PG_N=15,_PG_STEP_LAT=0.6,_PG_TTL_MS=30*60000,_PG_PAST_H=3,_PG_FC_H=7;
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
