// ==========================================
// WEATHER (Open-Meteo)
// ==========================================
let _lightningFlashState=null;

// Blend two Open-Meteo model responses into one.
// gfs = GFS (global baseline, what NWS uses)
// hrrr = HRRR (high-res CONUS, hourly updates) — may be null outside US
// For precipitation: take the max (more conservative — HRRR tends to underestimate).
// For all other numeric arrays: simple average where both have valid data.
function _blendOMModels(gfs,hrrr){
  if(!gfs&&!hrrr)return null;
  if(!gfs)return hrrr;
  if(!hrrr)return gfs;
  // Deep copy GFS as the base structure
  const out=JSON.parse(JSON.stringify(gfs));
  out._modelBlend='GFS+HRRR';

  // --- Current ---
  const curAvg=['temperature_2m','apparent_temperature','precipitation',
    'relative_humidity_2m','cloud_cover','pressure_msl',
    'wind_speed_10m','wind_gusts_10m','wind_direction_10m'];
  curAvg.forEach(v=>{
    if(gfs.current?.[v]!=null&&hrrr.current?.[v]!=null)
      out.current[v]=+(((gfs.current[v]+hrrr.current[v])/2).toFixed(4));
  });
  // Precip: max for safety
  if(gfs.current?.precipitation!=null&&hrrr.current?.precipitation!=null)
    out.current.precipitation=Math.max(gfs.current.precipitation,hrrr.current.precipitation);

  // --- Hourly ---
  const hrAvg=['temperature_2m','apparent_temperature','relative_humidity_2m',
    'dew_point_2m','weather_code','wind_speed_10m','wind_gusts_10m',
    'wind_direction_10m','pressure_msl','cloud_cover','visibility',
    'cape','lifted_index','convective_inhibition','uv_index','freezing_level_height'];
  const gLen=gfs.hourly?.time?.length||0;
  const hLen=hrrr.hourly?.time?.length||0;
  hrAvg.forEach(v=>{
    const ga=gfs.hourly?.[v],ha=hrrr.hourly?.[v];
    if(!ga&&!ha)return;
    if(!ha){out.hourly[v]=ga;return;}
    if(!ga){out.hourly[v]=ha;return;}
    out.hourly[v]=ga.map((g,i)=>{
      const h=ha[i];
      if(g==null&&h==null)return null;
      if(g==null)return h;
      if(h==null)return g;
      return +((g+h)/2).toFixed(4);
    });
  });
  // Hourly precip: max where both present, else fall back to whichever model
  // has the array (mirrors the graceful fallback used for every other field
  // above — otherwise the Rain Forecast Bars graph silently vanishes whenever
  // one model is missing the precipitation key).
  {
    const gp=gfs.hourly?.precipitation,hp=hrrr.hourly?.precipitation;
    if(gp&&hp){
      out.hourly.precipitation=gp.map((g,i)=>Math.max(g??0,hp[i]??0));
    }else if(gp){out.hourly.precipitation=gp}
    else if(hp){out.hourly.precipitation=hp}
  }

  // --- Daily ---
  const dayAvg=['temperature_2m_max','temperature_2m_min','wind_speed_10m_max'];
  dayAvg.forEach(v=>{
    const ga=gfs.daily?.[v],ha=hrrr.daily?.[v];
    if(!ga||!ha){out.daily[v]=ga||ha;return;}
    out.daily[v]=ga.map((g,i)=>{
      const h=ha[i];
      if(g==null&&h==null)return null;
      if(g==null)return h;
      if(h==null)return g;
      return +((g+h)/2).toFixed(4);
    });
  });
  // Daily precip sum: max where both present, else single-model fallback
  // (same bug class as hourly.precipitation — see comment above).
  {
    const gp=gfs.daily?.precipitation_sum,hp=hrrr.daily?.precipitation_sum;
    if(gp&&hp){out.daily.precipitation_sum=gp.map((g,i)=>Math.max(g??0,hp[i]??0))}
    else if(gp){out.daily.precipitation_sum=gp}
    else if(hp){out.daily.precipitation_sum=hp}
  }
  // Daily precip probability: max where both present, else single-model fallback
  {
    const gp=gfs.daily?.precipitation_probability_max,hp=hrrr.daily?.precipitation_probability_max;
    if(gp&&hp){out.daily.precipitation_probability_max=gp.map((g,i)=>Math.max(g??0,hp[i]??0))}
    else if(gp){out.daily.precipitation_probability_max=gp}
    else if(hp){out.daily.precipitation_probability_max=hp}
  }

  return out;
}
async function _fetchOMModels(host,omPath,isUS){
  // v7.12: read as text and parse ourselves — a 200 carrying a non-JSON body
  // (edge/challenge/maintenance page) is a provider failure with a readable
  // reason, not Safari's opaque "string did not match the expected pattern"
  const _getJSON=url=>fetch(url,{signal:netTimeout(12000)}).then(async r=>{
    if(!r.ok){
      const err=new Error('HTTP '+r.status+(r.headers.get('X-StormTracker-Budget-Deferred')?' (shared budget deferred)':''));
      err.status=r.status;
      err.budgetDeferred=r.headers.get('X-StormTracker-Budget-Deferred')==='1';
      throw err;
    }
    const txt=await r.text();
    try{
      const data=JSON.parse(txt);
      data.__stWeatherMeta=typeof OpenMeteoClient!=='undefined'?OpenMeteoClient.metadata(r):{fetchedAt:Date.now(),downloadedAt:Date.now(),ageMs:0,cache:'MISS'};
      return data;
    }catch(e){console.warn('OM non-JSON body (HTTP '+r.status+'): '+JSON.stringify(String(txt).slice(0,120)));throw new Error('non-JSON body (HTTP '+r.status+')')}
  });
  const base='https://'+host+'/v1/forecast'+omPath;
  const [_gfsRes,_hrrrRes]=await Promise.allSettled([
    _getJSON(base+'&models=gfs_seamless'),
    // v7.54: Open-Meteo retired the 'hrrr_conus' id (400 Invalid value), which
    // silently left US users on GFS alone. 'ncep_hrrr_conus' is the current id.
    isUS?_getJSON(base+'&models=ncep_hrrr_conus'):Promise.resolve(null)
  ]);
  const g=_gfsRes.status==='fulfilled'?_gfsRes.value:null;
  const h=_hrrrRes.status==='fulfilled'?_hrrrRes.value:null;
  const errors=[_gfsRes,_hrrrRes].filter(x=>x.status==='rejected').map(x=>x.reason);
  const sources=[g,h].filter(Boolean);
  const validFrom=sources.map(d=>(d.hourly&&d.hourly.time||[]).find(t=>Date.parse(t)>=Date.now())||(d.hourly&&d.hourly.time||[])[0]).filter(Boolean).sort()[0]||null;
  const providerMeta={
    source:'Open-Meteo',
    fetchedAt:sources.length?Math.min(...sources.map(d=>d.__stWeatherMeta&&d.__stWeatherMeta.fetchedAt||Date.now())):Date.now(),
    downloadedAt:sources.length?Math.max(...sources.map(d=>d.__stWeatherMeta&&d.__stWeatherMeta.downloadedAt||Date.now())):Date.now(),
    ageMs:sources.length?Math.max(...sources.map(d=>d.__stWeatherMeta&&d.__stWeatherMeta.ageMs||0)):0,
    cache:sources.map(d=>d.__stWeatherMeta&&d.__stWeatherMeta.cache||'MISS').join('+')||'MISS',
    validFrom,
    validTo:sources.map(d=>(d.hourly&&d.hourly.time||[]).slice(-1)[0]).filter(Boolean).sort().slice(-1)[0]||null,
    modelInitializedAt:null,
    modelInitializationAvailable:false,
  };
  return{
    gfs:g,hrrr:h,blended:_blendOMModels(g,h)||g||h,providerMeta,
    rateLimited:errors.some(e=>e&&(e.status===429||e.budgetDeferred)),
    failures:errors.map(e=>e&&e.message||String(e)),
  };
}
// The public API is the only credential-free Open-Meteo host. Shared quota
// failures stop this cycle immediately; transient failures get one retry.
async function _fetchOMSequence(omPath,isUS,reqId){
  const hosts=['api'];
  for(let i=0;i<hosts.length;i++){
    if(reqId!=null&&reqId!==S._locReqId)return null;
    const host=hosts[i]+'.open-meteo.com';
    try{
      const r=await _fetchOMModels(host,omPath,isUS);
      if(r.blended){r.host=hosts[i];console.log('OM models: '+host+' ✓ '+(r.gfs?'GFS✓':'GFS✗')+' '+(r.hrrr?'HRRR✓':'HRRR✗')+(isUS?'':' (non-US, HRRR skipped)'));return r}
      if(r.rateLimited){console.log('OM models: provider budget deferred; no retry this cycle');return null}
      console.log('OM models: '+host+' returned no blend');
    }catch(e){console.log('OM models: '+host+' failed: '+e.message)}
    if(i===0){
      if(reqId!=null&&reqId!==S._locReqId)return null;
      if(typeof OpenMeteoClient!=='undefined'&&OpenMeteoClient.status('weather').blockedUntil>Date.now())return null;
      await new Promise(r=>setTimeout(r,2500));
      if(reqId!=null&&reqId!==S._locReqId)return null;
      try{
        const r=await _fetchOMModels(host,omPath,isUS);
        if(r.blended){r.host=hosts[i];console.log('OM models: '+host+' retry ✓');return r}
        if(r.rateLimited)return null;
      }catch(e){console.log('OM models: '+host+' retry failed: '+e.message)}
    }
  }
  return null;
}
// v4.45: Skeleton omData used when both Open-Meteo hosts fail but NWS/AWC
// did return data — keeps the renderer's shape contract so existing
// code paths don't NPE on missing hourly/daily arrays.
function _buildPartialOmData(){
  const nowMin=new Date().toISOString().slice(0,16);
  return{
    current:{
      time:nowMin,temperature_2m:null,apparent_temperature:null,
      relative_humidity_2m:null,precipitation:null,weather_code:null,
      cloud_cover:null,pressure_msl:null,
      wind_speed_10m:null,wind_direction_10m:null,wind_gusts_10m:null,is_day:null
    },
    hourly:{time:[],temperature_2m:[],apparent_temperature:[],relative_humidity_2m:[],
      dew_point_2m:[],precipitation:[],precipitation_probability:[],weather_code:[],wind_speed_10m:[],
      wind_gusts_10m:[],wind_direction_10m:[],pressure_msl:[],cloud_cover:[],
      visibility:[],is_day:[],cape:[],lifted_index:[],convective_inhibition:[],
      uv_index:[],freezing_level_height:[]},
    daily:{time:[],weather_code:[],temperature_2m_max:[],temperature_2m_min:[],
      precipitation_sum:[],precipitation_probability_max:[],sunrise:[],sunset:[],
      wind_speed_10m_max:[]},
    timezone:'auto',
    _omPartial:true
  };
}
// v6.58: the last successful weather payload persists (st_lastWeather) so a
// cold OFFLINE launch renders real data with an honest age instead of an error
// screen — previously the offline banner claimed "cached data" that never
// actually existed across a relaunch. 24-h max age; in-memory copy wins.
function _hydrateLastWeather(){
  if(S._lastWeatherData)return true;
  try{
    const c=JSON.parse(localStorage.getItem('st_lastWeather')||'null');
    if(c&&c.data&&c.ts&&Date.now()-c.ts<86400000){
      if(!c.data._providerMeta){
        const hourlyTimes=c.data.hourly&&Array.isArray(c.data.hourly.time)?c.data.hourly.time:[];
        c.data._providerMeta={
          source:c.data._metFallback?'MET Norway':'Open-Meteo',
          fetchedAt:c.ts,
          downloadedAt:c.ts,
          validFrom:hourlyTimes[0]||null,
          validTo:hourlyTimes[hourlyTimes.length-1]||null,
          modelInitialization:null,
          cache:'browser-persisted',
          persisted:true,
        };
      }else if(!c.data._providerMeta.fetchedAt){
        c.data._providerMeta.fetchedAt=c.ts;
        c.data._providerMeta.persisted=true;
      }
      if(c.data._providerMeta.downloadedAt==null||!Number.isFinite(Number(c.data._providerMeta.downloadedAt)))c.data._providerMeta.downloadedAt=c.ts;
      S._lastWeatherData=c.data;S._lastWeatherFetch=c.ts;
      S._lastWeatherLat=c.lat!=null&&Number.isFinite(+c.lat)?+c.lat:null;
      S._lastWeatherLon=c.lon!=null&&Number.isFinite(+c.lon)?+c.lon:null;
      if(c.data.current)S.weather=c.data.current;
      return true;
    }
  }catch(e){}
  return false;
}

// ═══ v7.10: MET NORWAY — keyless GLOBAL forecast fallback ═══════════════════
// Open-Meteo is the only forecast source outside the US, so when it went down a
// non-US user lost every hourly/daily card, the trends, the Storm Scope forecast
// ring and the precip bars (NWS only covers the US; METARs give current obs
// only). The Norwegian Meteorological Institute publishes a free, keyless,
// CORS-enabled global forecast (Locationforecast 2.0, ECMWF-based) that maps
// cleanly onto the Open-Meteo shape every renderer already consumes. Rules of
// their free tier honoured here: ≤4-decimal coordinates, one request per boot
// only when it is actually needed, and visible attribution ("MET Norway" in the
// source line). Times are emitted as device-local wall-clock strings, matching
// how Open-Meteo's timezone=auto hours are parsed downstream (new Date(t)).
function _localIso(d){
  const p=n=>String(n).padStart(2,'0');
  return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'T'+p(d.getHours())+':'+p(d.getMinutes());
}
// Sunrise/sunset (NOAA/Almanac approximation, ±2 min) as device-local Dates.
function _sunTimesLocal(lat,lon,dayDate){
  const rad=Math.PI/180;
  const doy=Math.floor((Date.UTC(dayDate.getFullYear(),dayDate.getMonth(),dayDate.getDate())-Date.UTC(dayDate.getFullYear(),0,0))/86400000);
  function calc(rise){
    const lngHour=lon/15,t=doy+((rise?6:18)-lngHour)/24;
    const M=(0.9856*t)-3.289;
    let L=M+(1.916*Math.sin(M*rad))+(0.020*Math.sin(2*M*rad))+282.634;L=((L%360)+360)%360;
    let RA=Math.atan(0.91764*Math.tan(L*rad))/rad;RA=((RA%360)+360)%360;
    RA=(RA+(Math.floor(L/90)*90-Math.floor(RA/90)*90))/15;
    const sinDec=0.39782*Math.sin(L*rad),cosDec=Math.cos(Math.asin(sinDec));
    const cosH=(Math.cos(90.833*rad)-(sinDec*Math.sin(lat*rad)))/(cosDec*Math.cos(lat*rad));
    if(cosH>1||cosH<-1)return null;                       // polar day/night
    const H=(rise?360-Math.acos(cosH)/rad:Math.acos(cosH)/rad)/15;
    let UT=H+RA-(0.06571*t)-6.622-lngHour;UT=((UT%24)+24)%24;
    return new Date(Date.UTC(dayDate.getFullYear(),dayDate.getMonth(),dayDate.getDate())+UT*3600000);
  }
  const rise=calc(true);let set=calc(false);
  if(rise&&set&&set.getTime()<rise.getTime())set=new Date(set.getTime()+86400000);
  return{rise,set};
}
// Solar elevation in degrees (SunCalc-style low-precision ephemeris) — used for
// day/night per hour so a device-vs-location timezone gap can't break it.
function _sunAltDeg(lat,lon,ms){
  const rad=Math.PI/180,d=ms/86400000-10957.5;               // days since J2000.0
  const M=rad*(357.5291+0.98560028*d);
  const L=M+rad*(1.9148*Math.sin(M)+0.02*Math.sin(2*M)+0.0003*Math.sin(3*M))+rad*102.9372+Math.PI;
  const e=rad*23.4397,dec=Math.asin(Math.sin(e)*Math.sin(L)),ra=Math.atan2(Math.sin(L)*Math.cos(e),Math.cos(L));
  const H=rad*(280.16+360.9856235*d)+rad*lon-ra,phi=rad*lat;
  return Math.asin(Math.sin(phi)*Math.sin(dec)+Math.cos(phi)*Math.cos(dec)*Math.cos(H))/rad;
}
// MET symbol_code → WMO code (the set icons.js/wmoDesc already understand).
function _metSymbolToWmo(sym){
  const s=String(sym||'').replace(/_(day|night|polartwilight)$/,'');
  const thunder=/thunder/.test(s);
  if(thunder)return 95;
  const t={clearsky:0,fair:1,partlycloudy:2,cloudy:3,fog:45,
    lightrain:61,rain:63,heavyrain:65,lightrainshowers:80,rainshowers:81,heavyrainshowers:82,
    lightsleet:66,sleet:66,heavysleet:67,lightsleetshowers:66,sleetshowers:66,heavysleetshowers:67,
    lightsnow:71,snow:73,heavysnow:75,lightsnowshowers:85,snowshowers:85,heavysnowshowers:86};
  return t[s]!=null?t[s]:(/snow/.test(s)?73:/sleet/.test(s)?66:/rain/.test(s)?63:3);
}
function _lerp(a,b,f){return(a==null||b==null)?(a!=null?a:b):a+(b-a)*f}
function _lerpDeg(a,b,f){if(a==null||b==null)return a!=null?a:b;let d=((b-a+540)%360)-180;return((a+d*f)%360+360)%360}
// Convert a Locationforecast payload into the Open-Meteo shape (contiguous
// hourly series from now through the last timestep; 6-hourly blocks beyond the
// hourly horizon are interpolated, precipitation spread evenly).
function _metNoToOm(json,lat,lon){
  const ts=(json&&json.properties&&json.properties.timeseries)||[];
  if(ts.length<6)throw new Error('MET Norway: too few timesteps');
  const ent=ts.map(e=>({t:new Date(e.time).getTime(),i:(e.data&&e.data.instant&&e.data.instant.details)||{},
    n1:e.data&&e.data.next_1_hours,n6:e.data&&e.data.next_6_hours,n12:e.data&&e.data.next_12_hours})).filter(e=>isFinite(e.t)).sort((a,b)=>a.t-b.t);
  const H=3600000,start=Math.floor(ent[0].t/H)*H,end=ent[ent.length-1].t;
  const out={time:[],temperature_2m:[],apparent_temperature:[],relative_humidity_2m:[],dew_point_2m:[],precipitation:[],
    precipitation_probability:[],weather_code:[],wind_speed_10m:[],wind_gusts_10m:[],wind_direction_10m:[],pressure_msl:[],
    cloud_cover:[],visibility:[],is_day:[],cape:[],lifted_index:[],convective_inhibition:[],uv_index:[],freezing_level_height:[]};
  const isDayAt=ms=>_sunAltDeg(lat,lon,ms)>-0.833?1:0;   // civil sunrise/sunset threshold
  let j=0,dewEstimated=false,codeEstimated=false;
  for(let h=start;h<=end;h+=H){
    while(j<ent.length-1&&ent[j+1].t<=h)j++;
    const a=ent[j],b=ent[Math.min(j+1,ent.length-1)];
    const f=(b.t>a.t)?Math.max(0,Math.min(1,(h-a.t)/(b.t-a.t))):0;
    const ai=a.i,bi=b.i;
    // the block that COVERS this hour: an exact 1-h step, else the 6-h/12-h step it falls in
    let blk=null,div=1;
    const exact=ent.find(e=>e.t===h);
    if(exact&&exact.n1){blk=exact.n1;div=1}
    else{const cov=ent.filter(e=>e.n6&&e.t<=h&&h<e.t+6*H).pop();if(cov){blk=cov.n6;div=6}
      else{const c12=ent.filter(e=>e.n12&&e.t<=h&&h<e.t+12*H).pop();if(c12){blk=c12.n12;div=12}}}
    const bd=(blk&&blk.details)||{},bs=(blk&&blk.summary&&blk.summary.symbol_code)||null;
    const temp=_lerp(ai.air_temperature,bi.air_temperature,f);
    const rh=_lerp(ai.relative_humidity,bi.relative_humidity,f);
    const ws=_lerp(ai.wind_speed,bi.wind_speed,f);
    const gust=_lerp(ai.wind_speed_of_gust,bi.wind_speed_of_gust,f);
    const dewp=_lerp(ai.dew_point_temperature,bi.dew_point_temperature,f);
    out.time.push(_localIso(new Date(h)));
    out.temperature_2m.push(temp!=null?+temp.toFixed(1):null);
    out.apparent_temperature.push(null); // MET Norway does not provide apparent temperature here.
    out.relative_humidity_2m.push(rh!=null?Math.round(rh):null);
    if(dewp==null&&temp!=null&&rh!=null)dewEstimated=true;
    out.dew_point_2m.push(dewp!=null?+dewp.toFixed(1):(temp!=null&&rh!=null?+(temp-((100-rh)/5)).toFixed(1):null));
    out.precipitation.push(bd.precipitation_amount!=null?+(bd.precipitation_amount/div).toFixed(2):null);
    out.precipitation_probability.push(bd.probability_of_precipitation!=null?Math.round(bd.probability_of_precipitation):null);
    const cloudValue=_lerp(ai.cloud_area_fraction,bi.cloud_area_fraction,f);
    if(!bs&&cloudValue!=null)codeEstimated=true;
    out.weather_code.push(bs?_metSymbolToWmo(bs):(cloudValue!=null?(cloudValue>75?3:1):null));
    out.wind_speed_10m.push(ws!=null?+(ws*3.6).toFixed(1):null);
    out.wind_gusts_10m.push(gust!=null?+(gust*3.6).toFixed(1):null);
    const windDirection=_lerpDeg(ai.wind_from_direction,bi.wind_from_direction,f);
    out.wind_direction_10m.push(windDirection!=null?Math.round(windDirection):null);
    out.pressure_msl.push(_lerp(ai.air_pressure_at_sea_level,bi.air_pressure_at_sea_level,f));
    out.cloud_cover.push(cloudValue!=null?Math.round(cloudValue):null);
    out.visibility.push(null);out.is_day.push(isDayAt(h));
    out.cape.push(null);out.lifted_index.push(null);out.convective_inhibition.push(null);
    out.uv_index.push(ai.ultraviolet_index_clear_sky!=null?ai.ultraviolet_index_clear_sky:null);out.freezing_level_height.push(null);
  }
  // daily aggregates per local date
  const daily={time:[],weather_code:[],temperature_2m_max:[],temperature_2m_min:[],precipitation_sum:[],precipitation_probability_max:[],sunrise:[],sunset:[],wind_speed_10m_max:[]};
  const byDay={};
  out.time.forEach((t,i)=>{const k=t.slice(0,10);(byDay[k]=byDay[k]||[]).push(i)});
  Object.keys(byDay).sort().forEach(k=>{
    const idx=byDay[k];
    const pick=(arr,fn)=>{const v=idx.map(i=>arr[i]).filter(x=>x!=null);return v.length?fn(v):null};
    daily.time.push(k);
    daily.temperature_2m_max.push(pick(out.temperature_2m,v=>Math.max(...v)));
    daily.temperature_2m_min.push(pick(out.temperature_2m,v=>Math.min(...v)));
    const precipVals=idx.map(i=>out.precipitation[i]);
    daily.precipitation_sum.push(precipVals.length&&precipVals.every(v=>v!=null)
      ?+(precipVals.reduce((s,v)=>s+v,0)).toFixed(2):null);
    daily.precipitation_probability_max.push(pick(out.precipitation_probability,v=>Math.max(...v)));
    daily.wind_speed_10m_max.push(pick(out.wind_speed_10m,v=>Math.max(...v)));
    // headline code: the worst hour of the whole local day (a 3 AM thunderstorm
    // is still the day's story) — thunder > snow > rain > drizzle > fog > cloud
    const rank=c=>c>=95?9:c>=80?6+(c-80)/10:c>=71?5:c>=61?4+(c-61)/10:c>=51?3:c>=45?2:c;
    daily.weather_code.push(pick(out.weather_code,v=>v.reduce((w,c)=>rank(c)>rank(w)?c:w,v[0])));
    const d0=new Date(k+'T00:00'),s=_sunTimesLocal(lat,lon,d0);
    daily.sunrise.push(s.rise?_localIso(s.rise):null);daily.sunset.push(s.set?_localIso(s.set):null);
  });
  const now=Date.now();
  let ci=out.time.findIndex(t=>new Date(t).getTime()>now-H);if(ci<0)ci=0;
  const current={time:out.time[ci],temperature_2m:out.temperature_2m[ci],apparent_temperature:out.apparent_temperature[ci],
    relative_humidity_2m:out.relative_humidity_2m[ci],precipitation:out.precipitation[ci],weather_code:out.weather_code[ci],
    cloud_cover:out.cloud_cover[ci],pressure_msl:out.pressure_msl[ci],wind_speed_10m:out.wind_speed_10m[ci],
    wind_direction_10m:out.wind_direction_10m[ci],wind_gusts_10m:out.wind_gusts_10m[ci],is_day:out.is_day[ci]};
  const estimates=[];
  if(dewEstimated)estimates.push('dew point estimated from temperature and humidity');
  if(codeEstimated)estimates.push('condition estimated from cloud cover');
  return{current,hourly:out,daily,timezone:'auto',_modelBlend:null,_omHost:'met.no',_omPartial:true,_metFallback:true,_estimatedFields:estimates};
}
async function _fetchMetNo(lat,lon){
  const url='https://api.met.no/weatherapi/locationforecast/2.0/complete?lat='+(+lat).toFixed(4)+'&lon='+(+lon).toFixed(4);
  const r=await fetch(url,{signal:netTimeout(8000)});
  if(!r.ok)throw new Error('HTTP '+r.status);
  const txt=await r.text();
  let j=null;try{j=JSON.parse(txt)}catch(e){console.warn('MET Norway non-JSON body: '+JSON.stringify(String(txt).slice(0,120)));throw new Error('non-JSON body (HTTP '+r.status+')')}
  const om=_metNoToOm(j,lat,lon);
  console.log('MET Norway ✓ '+om.hourly.time.length+' hourly steps, '+om.daily.time.length+' days');
  const validFrom=om.hourly.time.find(t=>Date.parse(t)>=Date.now())||om.hourly.time[0]||null;
  return{blended:om,host:'met.no',_met:true,gfs:null,hrrr:null,
    providerMeta:{source:'MET Norway',fetchedAt:Date.now(),downloadedAt:Date.now(),ageMs:0,cache:'MISS',validFrom,
      validTo:om.hourly.time.slice(-1)[0]||null,modelInitializedAt:null,modelInitializationAvailable:false}};
}
// v7.31: the Open-Meteo query, extracted so the recovery sync below can
// rebuild it without re-entering fetchWeather (which would re-run NWS/AWC and
// repaint the whole tab).
function _buildOmPath(lat,lon){
  return `?latitude=${lat}&longitude=${lon}`
    +`&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day`
    +`&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height`
    +`&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max`
    +`&temperature_unit=celsius&wind_speed_unit=kmh&precipitation_unit=mm&timezone=auto&forecast_days=7&past_days=2`;
}
async function fetchWeather(){
  const reqId=S._locReqId;
  const el=document.getElementById('page-weather');
  if(_isOffline&&_hydrateLastWeather()){renderWeather(S._lastWeatherData);return}
  const _silentRefresh=S._lastWeatherData&&S._lastWeatherData._omPartial;
  if(!_silentRefresh)showSkel(el,6);
  if(typeof _bootStep==='function')_bootStep('wx','Fetching weather…');
  const _omPath=_buildOmPath(S.lat,S.lon);
  const _isUSLoc=isUSLocation(S.lat,S.lon);
  try{
    // v4.45: Fan out Open-Meteo + NWS + AWC in parallel — an Open-Meteo
    // outage no longer gates the rest of the tab. NWS/AWC are independent
    // services and will keep the hero populated even when OM is 502'ing.
    const _otherP=[fetchAWCNearest()];
    if(_isUSLoc)_otherP.push(fetchNWSCurrent(),fetchNWSForecast(),fetchNwsHourlyQpf());
    else console.log('[non-US] Skipped: NWS current obs, NWS forecast, NWS QPF');
    // v7.09: Open-Meteo gets a FIRST-PAINT budget. Its full sequence (12 s ×2
    // models, 2.5 s pause, retry, sibling host) can run 30 s+ when the service
    // is down, and the tab showed nothing that whole time even with NWS/AWC in
    // hand. Now the page renders from whatever is back by the budget, and the
    // still-running Open-Meteo request back-fills hourly/daily in place when
    // (if) it lands — the same back-fill the background retry already used.
    const _omP=_fetchOMSequence(_omPath,_isUSLoc,reqId);
    // v7.10: outside NWS coverage there is no other forecast source, so MET
    // Norway is requested alongside Open-Meteo from the start; inside the US it
    // is only fetched lazily, after a miss, and back-fills the partial render.
    const _metP=_isUSLoc?null:_fetchMetNo(S.lat,S.lon).catch(e=>{console.log('MET Norway failed: '+e.message);return null});
    const _omBudget=Math.min(20000,netWaitMs(9000));   // v8.76: a slow link gets longer, not shorter
    const _omCapped=Promise.race([_omP,new Promise(r=>setTimeout(()=>r('__om_pending'),_omBudget))]);
    const all=await Promise.allSettled([_omCapped,..._otherP]);
    if(reqId!==S._locReqId)return;
    let omRes=all[0].status==='fulfilled'?all[0].value:null;
    let _omLate=false;
    if(omRes==='__om_pending'){
      omRes=null;_omLate=true;
      console.log('OM models: past the '+_omBudget+' ms first-paint budget — rendering from NWS/AWC, Open-Meteo will back-fill');
      _omP.then(r=>{if(reqId!==S._locReqId)return;if(r&&r.blended&&S._lastWeatherData&&S._lastWeatherData._omPartial)_applyOMBackfill(r,'first-paint budget')}).catch(()=>{});
    }
    const awcCur=all[1].status==='fulfilled'?all[1].value:null;
    const nwsCur=_isUSLoc&&all[2]&&all[2].status==='fulfilled'?all[2].value:null;
    const nwsFc=_isUSLoc&&all[3]&&all[3].status==='fulfilled'?all[3].value:null;
    const nwsQpf=_isUSLoc&&all[4]&&all[4].status==='fulfilled'?all[4].value:null;
    let omData,isPartial=false,_usedMet=false;
    if(!(omRes&&omRes.blended)&&_metP){
      // non-US: MET Norway has been in flight since boot — give it a moment
      const met=await Promise.race([_metP,new Promise(r=>setTimeout(()=>r(null),3000))]);
      if(reqId!==S._locReqId)return;
      if(met&&met.blended){omRes=met;_usedMet=true;}
    }
    if(omRes&&omRes.blended){
      omData=omRes.blended;
      omData._omHost=omRes.host;
      omData._providerMeta=omRes.providerMeta||omData._providerMeta||null;
      if(_usedMet){isPartial=true;console.log('OM models: '+(_omLate?'still pending':'failed')+' — rendering the MET Norway forecast, Open-Meteo will back-fill');}
    } else if(awcCur||nwsCur||nwsFc){
      omData=_buildPartialOmData();
      isPartial=true;
      console.log('OM models: '+(_omLate?'still pending':'both hosts failed')+' — partial render via '+
        [nwsCur&&'NWS-current',nwsFc&&'NWS-forecast',awcCur&&'AWC-METAR'].filter(Boolean).join('+'));
    } else if(_omLate){
      // nothing else answered either — Open-Meteo is the only hope, wait it out
      const r=await _omP.catch(()=>null);
      if(reqId!==S._locReqId)return;
      if(r&&r.blended){omData=r.blended;omData._omHost=r.host;_omLate=false;}
      else throw new Error('All sources failed (Open-Meteo + NWS + AWC)');
    } else {
      throw new Error('All sources failed (Open-Meteo + NWS + AWC)');
    }
    if(reqId!==S._locReqId)return;
    S.forecast=omData;
    try{
      if(!_applyStationBlend(omData,nwsCur,awcCur,isPartial,_usedMet))_scheduleStationRetry(reqId);
      if(nwsFc&&nwsFc.length){
        omData._nwsForecast=nwsFc;
        console.log('Weather: NWS forecast loaded ('+nwsFc.length+' periods)');
      }
      // v4.54: Merge NWS gridpoint QPF into hourly.precipitation (per-hour
      // MAX). Catches the case where GFS+HRRR underforecast vs. NWS's own
      // official QPF — the Rain Forecast Bars graph stays honest even when
      // one model agrees with itself but disagrees with the official forecast.
      if(nwsQpf&&nwsQpf.size&&omData.hourly&&omData.hourly.time&&omData.hourly.time.length){
        try{
          const bumped=_mergeNwsQpfIntoOM(omData,nwsQpf);
          console.log('NWS QPF merged: '+nwsQpf.size+' NWS hours, '+bumped+' OM hours bumped upward');
        }catch(e){console.log('NWS QPF merge failed:',e.message)}
      }
    }catch(e){console.log('Multi-source blend failed:',e.message)}
    if(reqId!==S._locReqId)return;
    if(!omData._providerMeta){
      const source=omData.current._source||(_usedMet?'MET Norway':(nwsFc?'NWS forecast':'NWS/AWC observations'));
      omData._providerMeta={source,fetchedAt:Date.now(),downloadedAt:Date.now(),ageMs:0,cache:'MISS',
        validFrom:nwsFc&&nwsFc[0]&&nwsFc[0].startTime||null,
        validTo:nwsFc&&nwsFc.length&&nwsFc[nwsFc.length-1].endTime||null,
        modelInitializedAt:null,modelInitializationAvailable:false};
    }
    omData._providerMeta.estimatedFields=omData._estimatedFields||[];
    if(!isPartial&&omData.current._cloudSrc!=='METAR'&&omData.hourly&&omData.hourly.cloud_cover&&omData.hourly.time&&omData.hourly.time.length){
      const _cTime=omData.current.time;
      if(!_cTime) console.log('Cloud sync skipped: no current.time');
      const _nowISO=(_cTime||'').slice(0,13);
      const _hrIdx=omData.hourly.time.findIndex(t=>t&&t.startsWith(_nowISO));
      if(_hrIdx>=0){
        const _hrCC=omData.hourly.cloud_cover[_hrIdx];
        const _prevCC=omData.current.cloud_cover;
        if(_hrCC!==_prevCC){
          console.log('Cloud cover synced to hourly NOW: '+_prevCC+'% → '+_hrCC+'%');
          omData.current.cloud_cover=_hrCC;
        }
      }
    }
    const _finalCC=omData.current.cloud_cover;
    if(!omData.current._nwsDesc&&_finalCC!=null){
      omData.current._nwsDesc=cloudCategory(_finalCC);
    }
    S.weather=omData.current;S._lastWeatherFetch=Date.now();S._lastWeatherData=omData;
    S._lastWeatherLat=S.lat;S._lastWeatherLon=S.lon;
    try{localStorage.setItem('st_lastWeather',JSON.stringify({ts:S._lastWeatherFetch,lat:S.lat,lon:S.lon,data:omData}))}catch(e){}
    _resetMinMax();renderWeather(omData);if(typeof updateThreatTicker==='function')updateThreatTicker();if(_curLang!=='en')setTimeout(quickTranslate,300);setTimeout(checkWeatherThresholds,500);if(typeof V3D!=='undefined'&&V3D.active&&typeof refreshSky3D==='function')refreshSky3D();
    if(typeof _bootStepDone==='function')_bootStepDone('wx',isPartial?'Weather partial (waiting on Open-Meteo)':'Weather data received');
    if(isPartial){
      if(!omData._omPartialSince)omData._omPartialSince=Date.now();
      _scheduleOMRetry(reqId,_omPath,_isUSLoc,0);
    }
    // v7.10: a partial render with NO forecast at all (US: NWS text only, or
    // non-US when MET was slow too) — fetch MET Norway now and back-fill the
    // hourly/daily cards in place; Open-Meteo still overrides it when it returns.
    if(isPartial&&!_usedMet){
      const lazy=_metP||_fetchMetNo(S.lat,S.lon).catch(e=>{console.log('MET Norway failed: '+e.message);return null});
      lazy.then(met=>{
        if(reqId!==S._locReqId||!met||!met.blended)return;
        const cur=S._lastWeatherData;
        if(!cur||!cur._omPartial||cur._metFallback)return;   // Open-Meteo already landed, or MET already applied
        _applyOMBackfill(met,'MET Norway');
      }).catch(()=>{});
    }
  }catch(e){
    if(reqId!==S._locReqId)return;
    if(typeof hideLoadingScreen==='function')hideLoadingScreen();
    if(typeof _bootStepFail==='function')_bootStepFail('wx','Weather fetch failed');
    if(_hydrateLastWeather()){
      renderWeather(S._lastWeatherData);
    } else {
      el.innerHTML=`<div class="empty-state"><div class="empty-icon">⚠️</div><p>Could not load weather data.</p><button onclick="fetchWeather()" style="margin-top:8px;padding:6px 18px;border-radius:8px;background:var(--accent-blue,#3b82f6);color:#fff;border:none;cursor:pointer;font-size:0.85em">Retry</button></div>`;
    }
  }
}
// v4.45: Background retry after a partial render. When Open-Meteo finally
// returns, hourly/daily/UV/freeze-level cells back-fill in place without
// the user tapping Retry. Capped at 3 attempts so a sustained outage
// doesn't keep retrying forever — autorefresh / page switch picks it up.
// v4.58: tighter, more attempts. Old delays (15/30/60s, 3 tries) gave up
// after ~1m45s — on slow connections the user would see "Waiting on
// Open-Meteo" and have to manually close/reopen the app. New chain stays
// snappy early (5s) and stretches to ~3 minutes total before yielding to
// the hourly autorefresh.
// v7.09: apply a late Open-Meteo result over a partial (NWS/AWC-only) render —
// shared by the background retry and the first-paint-budget back-fill.
function _applyOMBackfill(r,why){
  const cached=S._lastWeatherData;
  if(!cached)return;
  const wasPartial=cached._omPartial===true;
  const om=r.blended;
  const isMet=!!r._met;                 // v7.10: MET Norway fills the forecast but stays "partial" so Open-Meteo still overrides
  cached.hourly=om.hourly;
  cached.daily=om.daily;
  cached.timezone=om.timezone;
  cached._modelBlend=om._modelBlend;
  cached._omHost=r.host;
  cached._providerMeta=r.providerMeta||om._providerMeta||cached._providerMeta;
  if(cached._providerMeta)cached._providerMeta.estimatedFields=om._estimatedFields||[];
  cached._omPartial=isMet;
  cached._metFallback=isMet;
  const cc=cached.current,oc=om.current;
  if(cc.temperature_2m==null)cc.temperature_2m=oc.temperature_2m;
  if(cc.apparent_temperature==null)cc.apparent_temperature=oc.apparent_temperature;
  if(cc.relative_humidity_2m==null)cc.relative_humidity_2m=oc.relative_humidity_2m;
  if(cc.pressure_msl==null)cc.pressure_msl=oc.pressure_msl;
  if(cc.cloud_cover==null)cc.cloud_cover=oc.cloud_cover;
  if(cc.wind_speed_10m==null)cc.wind_speed_10m=oc.wind_speed_10m;
  if(cc.wind_gusts_10m==null)cc.wind_gusts_10m=oc.wind_gusts_10m;
  if(cc.weather_code==null&&oc.weather_code!=null)cc.weather_code=oc.weather_code;
  if(cc.precipitation==null)cc.precipitation=oc.precipitation;
  cc.is_day=oc.is_day;
  const _modelTag=cached._modelBlend?` [${cached._modelBlend}]`:'';
  const _omHostLabel=isMet?'MET Norway':(r.host==='customer-api'?'Open-Meteo (customer-api)':'Open-Meteo');
  let base=(cc._source||'').replace(/ · ⏳ Open-Meteo$/,'');
  if(isMet)cc._source=(base&&!/MET Norway/.test(base)?base+' + ':'')+'MET Norway · ⏳ Open-Meteo';
  else{
    base=base.replace(/\s*\[MET Norway\]/g,'').replace(/MET Norway\s*\+\s*/g,'').replace(/\s*\+\s*MET Norway/g,'').replace(/^MET Norway$/,'').trim();
    cc._source=base||(_omHostLabel+_modelTag);
  }
  console.log((isMet?'MET Norway':'Open-Meteo')+' back-fill ('+(why||'background retry')+') via '+r.host+' — re-rendering');
  // v7.31: a back-fill is a full SYNC, not just a repaint. Everything the
  // Open-Meteo payload feeds gets refreshed, and the merged result is
  // persisted — without this the next launch re-read the stale partial from
  // st_lastWeather and went straight back to "waiting on Open-Meteo".
  if(isMet){ if(!cached._omPartialSince)cached._omPartialSince=Date.now(); }
  else { S._omPartialWasFor=wasPartial&&cached._omPartialSince?Date.now()-cached._omPartialSince:0; delete cached._omPartialSince; }
  S.forecast=cached;
  S._lastWeatherFetch=Date.now();
  S._lastWeatherLat=S.lat;S._lastWeatherLon=S.lon;
  try{localStorage.setItem('st_lastWeather',JSON.stringify({ts:S._lastWeatherFetch,lat:S.lat,lon:S.lon,data:cached}))}catch(e){}
  try{renderWeather(cached)}catch(e){console.log('partial-retry render failed:',e.message)}
  if(typeof refreshRainClock==='function')refreshRainClock(true);
  if(typeof updateThreatTicker==='function')try{updateThreatTicker()}catch(e){}
  if(typeof V3D!=='undefined'&&V3D.active&&typeof refreshSky3D==='function')try{refreshSky3D()}catch(e){}
  if(typeof _curLang!=='undefined'&&_curLang!=='en'&&typeof quickTranslate==='function')setTimeout(quickTranslate,300);
  if(typeof checkWeatherThresholds==='function')setTimeout(function(){try{checkWeatherThresholds()}catch(e){}},500);
  if(typeof _bootStepDone==='function')_bootStepDone('wx',isMet?'Forecast filled in (MET Norway) — waiting on Open-Meteo':'Weather data filled in');
  // Tell the user, but only when they actually sat through an outage — a
  // back-fill 8 s into a slow boot needs no announcement.
  if(!isMet&&wasPartial&&typeof toast==='function'&&(S._omPartialWasFor||0)>15000){
    toast('\u2705 Open-Meteo is back \u2014 forecast, UV and freezing level updated');
  }
}
const _OM_RETRY_DELAYS=[5000,10000,20000,45000,90000];
// v7.31: after the fast chain the retry SLOWS to a 60 s keep-alive instead of
// giving up. Giving up was the bug the owner hit: the chain expired, then
// Open-Meteo came back and nothing asked it again, so the tab sat on "waiting
// on Open-Meteo" indefinitely while winds aloft — which retries forever — was
// already being served by Open-Meteo again.
const _OM_KEEPALIVE_MS=60000;
function _omRetryDelay(attempt){return attempt<_OM_RETRY_DELAYS.length?_OM_RETRY_DELAYS[attempt]:_OM_KEEPALIVE_MS}
function _scheduleOMRetry(reqId,omPath,isUS,attempt){
  if(S._omRetryTimer){clearTimeout(S._omRetryTimer);S._omRetryTimer=null}
  const _omState=typeof OpenMeteoClient!=='undefined'?OpenMeteoClient.status('weather'):{};
  if(_omState.disabled)return;
  const _blockedUntil=Number(_omState.blockedUntil)||0;
  const _delay=_blockedUntil>Date.now()?Math.max(_omRetryDelay(attempt),_blockedUntil-Date.now()+1000):_omRetryDelay(attempt);
  S._omRetryTimer=setTimeout(async()=>{
    S._omRetryTimer=null;
    if(reqId!==S._locReqId)return;
    if(!S._lastWeatherData||!S._lastWeatherData._omPartial)return;   // already filled in
    // Backgrounded: don't burn a request the user can't see the result of —
    // re-arm and let the visibility handler pull it forward on return.
    if(typeof document!=='undefined'&&document.hidden){_scheduleOMRetry(reqId,omPath,isUS,attempt);return}
    if(S._omSyncing){_scheduleOMRetry(reqId,omPath,isUS,attempt);return}
    console.log('OM background retry '+(attempt+1)+(attempt<_OM_RETRY_DELAYS.length?('/'+_OM_RETRY_DELAYS.length):' (keep-alive)')+'…');
    S._omSyncing=true;
    let r=null;
    try{r=await _fetchOMSequence(omPath,isUS,reqId)}catch(e){}
    S._omSyncing=false;
    if(reqId!==S._locReqId)return;
    if(r&&r.blended){
      _applyOMBackfill(r,'background retry');
    } else {
      console.log('OM background retry '+(attempt+1)+' failed');
      _scheduleOMRetry(reqId,omPath,isUS,attempt+1);
    }
  },_delay);
}
// v7.31: "Open-Meteo just answered somewhere else in the app." Winds aloft
// retries Open-Meteo every 8 s forever, so its first success is the earliest
// possible proof the service is healthy again — far earlier than the weather
// tab's own next scheduled probe. Sync the pending forecast NOW.
const _OM_ALIVE_MIN_GAP_MS=15000;
function notifyOpenMeteoAlive(via){
  const cur=S._lastWeatherData;
  if(!cur||!cur._omPartial)return false;               // nothing is waiting
  if(S.lat==null||S.lon==null)return false;
  const _omState=typeof OpenMeteoClient!=='undefined'?OpenMeteoClient.status('weather'):{};
  if(_omState.disabled)return false;
  if(Number(_omState.blockedUntil)>Date.now()){
    _scheduleOMRetry(S._locReqId,_buildOmPath(S.lat,S.lon),isUSLocation(S.lat,S.lon),0);
    return false;
  }
  if(S._omSyncing)return false;                        // a probe is already running
  if(S._omAliveAt&&Date.now()-S._omAliveAt<_OM_ALIVE_MIN_GAP_MS)return false;
  S._omAliveAt=Date.now();
  if(S._omRetryTimer){clearTimeout(S._omRetryTimer);S._omRetryTimer=null}
  const reqId=S._locReqId,lat=S.lat,lon=S.lon;
  const omPath=_buildOmPath(lat,lon),isUS=isUSLocation(lat,lon);
  console.log('Open-Meteo reported alive via '+(via||'another request')+' — syncing the pending forecast now');
  S._omSyncing=true;
  _fetchOMSequence(omPath,isUS,reqId).then(r=>{
    S._omSyncing=false;
    if(reqId!==S._locReqId)return;
    if(r&&r.blended)_applyOMBackfill(r,'recovery sync via '+(via||'another request'));
    else _scheduleOMRetry(reqId,omPath,isUS,0);        // false alarm — resume the chain
  }).catch(()=>{S._omSyncing=false;_scheduleOMRetry(reqId,omPath,isUS,0)});
  return true;
}
// Coming back to the app is also a good moment to ask again.
if(typeof document!=='undefined'){
  document.addEventListener('visibilitychange',function(){
    if(document.hidden)return;
    const cur=S._lastWeatherData;
    if(cur&&cur._omPartial)notifyOpenMeteoAlive('app returned to foreground');
  });
}
if(typeof window!=='undefined')window.notifyOpenMeteoAlive=notifyOpenMeteoAlive;
// v7.95: aviationweather.gov sends no CORS header, so a browser on
// capflyingfun.github.io cannot read it directly (live play-test: blocked, and
// "current" wind fell back to the model alone). The StormTracker worker's
// /metar and /taf routes relay it with CORS; direct is kept as a fallback.
async function awcFetch(kind,query,timeoutMs){
  const base=(typeof _pushApiUrl==='function'?_pushApiUrl():'')||'';
  if(base){
    try{
      const r=await fetch(base.replace(/\/+$/,'')+'/'+kind+'?'+query,{signal:netTimeout(timeoutMs||8000)});
      if(r.ok)return r;
    }catch(e){console.log('AWC via worker failed: '+e.message)}
  }
  return fetch('https://aviationweather.gov/api/data/'+kind+'?'+query,{signal:netTimeout(timeoutMs||8000)});
}
if(typeof window!=='undefined')window.awcFetch=awcFetch;
// v8.02: the nearest station WITH A FRESH REPORT, using each station's newest
// report. Overnight the nearest field can stop reporting (NAS Pensacola, KNPA,
// Dec 13: last report >90 min old), and the stale report was then refused,
// leaving "Model estimate" while Pensacola airport (KPNS), a mile farther,
// reports around the clock. Falls back to the nearest station if none is fresh.
function pickAwcStation(data,lat,lon,nowMs){
  const _t=m=>Number(m.obsTime)||Date.parse(m.reportTime||'')/1000||0;
  const newest=new Map();
  for(const m of data||[]){
    if(m==null||m.lat==null||m.lon==null)continue;
    const k=m.icaoId||(m.lat+','+m.lon),cur=newest.get(k);
    if(!cur||_t(m)>_t(cur))newest.set(k,m);
  }
  let best=null,bestFresh=null;
  const maxAge=(typeof OBS_MAX_AGE_MIN!=='undefined'?OBS_MAX_AGE_MIN:90)*60;
  for(const m of newest.values()){
    const d=haversine(lat,lon,m.lat,m.lon),it={...m,_dist:d};
    if(!best||d<best._dist)best=it;
    const t=_t(m);
    if(t&&nowMs/1000-t<=maxAge&&(!bestFresh||d<bestFresh._dist))bestFresh=it;
  }
  return bestFresh||best;
}
async function _fetchAWCOnce(){
  const _isUS=isNWSCoverage(S.lat,S.lon);
  const _bboxLevels=_isUS?[1.0,2.0,3.5]:[1.5,3.0];
  const _timeout=_isUS?8000:4000;
  let data=[];
  for(const deg of _bboxLevels){
    const q=`ids=&format=json&taf=false&hours=3&bbox=${(S.lat-deg).toFixed(2)},${(S.lon-deg).toFixed(2)},${(S.lat+deg).toFixed(2)},${(S.lon+deg).toFixed(2)}`;
    console.log('AWC fetch (±'+deg+'°):',q);
    const r=await awcFetch('metar',q,_timeout);
    if(!r.ok){console.log('AWC fetch failed:',r.status);continue}
    data=await r.json();
    console.log('AWC returned',data.length,'stations');
    if(data.length)break;
  }
  if(!data.length)return null;
  const _t=m=>Number(m.obsTime)||Date.parse(m.reportTime||'')/1000||0;
  const nearest=pickAwcStation(data,S.lat,S.lon,Date.now());
  if(!nearest)return null;
  console.log('AWC nearest:',nearest.icaoId,'dist:',nearest._dist?.toFixed(1)+'mi');
  const _cloudPct=_metarCloudPct(nearest);
  if(_cloudPct!=null)console.log('AWC cloud cover:',_cloudPct+'% from',_metarCloudSummary(nearest));
  return{
    icao:nearest.icaoId,temp:nearest.temp,dewp:nearest.dewp,
    windKmh:nearest.wspd!=null?nearest.wspd*1.852:null,
    windDir:nearest.wdir!=null&&nearest.wdir!=='VRB'?Number(nearest.wdir):null,
    gustKmh:nearest.wgst!=null?nearest.wgst*1.852:null,
    presPa:nearest.altim!=null?nearest.altim*100:null,
    visMeter:nearest.visib!=null?(String(nearest.visib).includes('+')?16093:Number(nearest.visib)>100?Number(nearest.visib):Number(nearest.visib)*1609.34):null,
    wxString:nearest.wxString||'',cloudPct:_cloudPct,dist:nearest._dist,
    ageMin:_t(nearest)?Math.max(0,(Date.now()-_t(nearest)*1000)/60000):null
  };
}
function _metarCloudPct(m){
  let layers=m.clouds||(m.cldCvg1?[{cover:m.cldCvg1},{cover:m.cldCvg2},{cover:m.cldCvg3}]:null);
  // v8.79: a clear sky comes as clouds:[] with cover:"CLR" (KAJR, Dec 31 2026)
  if((!layers||!layers.length)&&m.cover)layers=[{cover:m.cover}];
  if(!layers||!layers.length)return null;
  const map={SKC:0,CLR:0,NCD:0,NSC:0,CAVOK:0,FEW:18,SCT:44,BKN:75,OVC:100,VV:100};
  let max=null;
  for(const l of layers){
    const code=(l&&(l.cover||l.coverage||l))||'';
    const v=map[String(code).toUpperCase()];
    if(v!=null&&(max==null||v>max))max=v;
  }
  return max;
}
function _metarCloudSummary(m){
  const layers=m.clouds||[];
  return layers.map(l=>(l.cover||'')+(l.base!=null?l.base:'')).join(' ')||'(no layers)';
}
function _heroBandFromZone(zone){
  if(!zone||!zone.length)return null;
  const z=zone[0];
  const dbz=z.maxDbz!=null?z.maxDbz:(z.cls==='trace'?0:z.min);
  // v5.79: the "raining now over you" floor must match the app-wide rain floor
  // (STORM_MIN_DBZ, 25 dBZ — the same threshold the Rain Clock, forecast ring and
  // 36 h graph use since v5.54). Previously this fired at >=5 dBZ, so a wisp of
  // 5-24 dBZ echo drifting within 1.5 mi lit the hero "Light rain · LIVE RADAR"
  // while the Rain Clock (25 dBZ floor) correctly said "not raining, nearest rain
  // 3 mi away." Now both agree: sub-25 echo is not "rain over you."
  const _floor=(typeof getRainFloorDbz==='function')?getRainFloorDbz():25;   // v6.56: USER rain floor — was fixed 25, so lowering the setting revived the dial but never this hero line
  if(dbz<_floor)return null;
  return Object.assign({},dbzColor(dbz),{maxDbz:dbz});
}
// v4.74: ONE shared "is it raining over the user right now?" signal. The hero
// conditions LIVE RADAR override (renderWeather / refreshHeroFromZone) AND the
// Rain Clock now-window both read THIS, so they can never disagree again
// ("pouring now but the clock says rain starts in an hour"). It reuses the exact
// dBZ-at-user zone the conditions card already uses — checkUserInZone() (the hex
// bin sitting on the user's spot) classified by _heroBandFromZone() — returning
// the band {cls,label,color,maxDbz} or null when radar shows nothing overhead.
// v8.00: how long the rain over you lasts, read from the radar field upstream
// along the rain area's MEASURED motion (LINE from RainViewer cores or an NWS
// line warning — not a wind guess). Echoes within ±3 mi of the upstream path
// are binned per mile; the rain ends at the first gap of at least ~10 minutes'
// travel (>= 5 mi). Assumes the field keeps its shape (new rain can still fill
// in), so it is an estimate. App tuning.
// v8.01 (Dec 13 replay of 35 "raining now" checks against when the rain really
// stopped): v8.00 ran long every time (median error 158 min). Rain upstream
// counts only from 30 dBZ — lighter fringes mostly fade before they arrive —
// and the rain passes at the FASTER of the rain-area (LINE) and cell-steering
// speeds: median error 20 min, 21 of 35 within 30 min, and no bias between
// hi-res and normal scans (16 vs 24 min). App tuning.
// v8.57 (replay of three storms, Dec 13, 23 and 24, 25 spots each): the 30 dBZ cut
// above ended rain too early for anyone with a lower rain setting, so rain upstream
// counts from the level the user calls rain (never under 20 dBZ, where light echo
// fades). The answer is the MEDIAN of paths fanned +/-8 degrees around BOTH measured
// motions (the rain area, LINE, and the rain itself, which arrivals already follow),
// so one hole or a small change in direction no longer moves the end by an hour.
// Paths widen when the scan's points are far apart (2.6 mi in a normal scan).
// Average miss at 15 dBZ on Dec 24: 30 -> 15 min. Rain lasting many hours still
// reads short: new rain keeps forming upstream. App tuning.
const _RCS_HALF_MI=1,_RCS_HALF_MAX_MI=2.5,_RCS_GAP_MIN=10,_RCS_GAP_MIN_MI=5,_RCS_MIN_DBZ=20,_RCS_FAN_DEG=[-8,-4,0,4,8];
// half-width of each path: at least a mile, wider when the scan's points are sparse
function _rcsHalfMi(near){
  const d=[],step=Math.max(1,Math.floor(near.length/40));
  for(let i=0;i<near.length;i+=step){
    let m=Infinity;
    for(let j=0;j<near.length;j++){const q=Math.hypot(near[i][0]-near[j][0],near[i][1]-near[j][1]);if(q>0.2&&q<m)m=q}
    if(m<Infinity)d.push(m);
  }
  if(!d.length)return _RCS_HALF_MI;
  d.sort((a,b)=>a-b);
  return Math.min(_RCS_HALF_MAX_MI,Math.max(_RCS_HALF_MI,d[d.length>>1]*0.77));
}
function _rcShieldAhead(span){
  try{
    const lm=typeof lineMotionBest==='function'?lineMotionBest():null;
    if(!lm||!(lm.speed>=3)||(lm.source!=='radar'&&lm.source!=='nws'))return null;
    const pts=S._rawScanPts;if(!pts||!pts.length||S.lat==null)return null;
    const floor=Math.max(_RCS_MIN_DBZ,typeof getRainFloorDbz==='function'?getRainFloorDbz():25);
    const st=typeof steeringNow==='function'?steeringNow():null;
    const rm=typeof rainMotionNow==='function'?rainMotionNow():null;
    const speed=Math.max(lm.speed,st&&st.speed>0?st.speed:0,rm&&rm.speed>0?rm.speed:0);
    const dirs=rm&&rm.speed>=3?[lm.direction,rm.direction]:[lm.direction];
    const kx=69.17*Math.cos(S.lat*Math.PI/180),ky=69.0;
    const maxMi=speed*span/60,N=Math.ceil(maxMi)+2;
    const near=[];
    for(const p of pts){
      if(!(p.dbz>=floor))continue;
      near.push([(p.lng-S.lon)*kx,(p.lat-S.lat)*ky,p.dbz]);
    }
    const half=_rcsHalfMi(near);
    const gapMi=Math.max(_RCS_GAP_MIN_MI,speed*_RCS_GAP_MIN/60);
    const paths=dirs.flatMap(d=>_RCS_FAN_DEG.map(o=>d+o)).map(dir=>{
      const th=dir*Math.PI/180,ux=Math.sin(th),uy=Math.cos(th),bins=new Float32Array(N);
      for(const [dx,dy,dbz] of near){
        const up=-(dx*ux+dy*uy);                     // miles upstream of you
        if(up<-1||up>=N-1)continue;
        if(Math.abs(dx*uy-dy*ux)>half)continue;
        const k=Math.max(0,Math.floor(up));
        if(dbz>bins[k])bins[k]=dbz;
      }
      let last=-1,gap=0;
      for(let k=0;k<N;k++){
        if(bins[k]>0){last=k;gap=0}
        else if(++gap>=gapMi)break;
      }
      return{last,bins};
    }).sort((a,b)=>a.last-b.last);
    const {last,bins}=paths[paths.length>>1];
    if(last<0)return null;
    const lengthMi=last+1,endMin=lengthMi/speed*60;
    return{endMin,lengthMi,speed,source:lm.source,
      dbzAt:t=>{const k=Math.floor(speed*t/60);let m=0;for(let j=Math.max(0,k-1);j<=Math.min(N-1,k+1);j++)if(bins[j]>m)m=bins[j];return m||floor}};
  }catch(e){return null}
}
function rainOverUserNow(){
  const zone=(typeof checkUserInZone==='function')?checkUserInZone():null;
  return _heroBandFromZone(zone);
}
function refreshHeroFromZone(){
  if(!S._lastWeatherData)return;
  const _ov=rainOverUserNow();
  const _k=_ov?_ov.cls+'|'+(typeof precipKindNow==='function'?precipKindNow().kind:'rain'):null;
  if(_k===(S._lastZoneOv??null))return;
  S._lastZoneOv=_k;
  try{renderWeather(S._lastWeatherData)}catch(e){console.log('hero refresh failed:',e.message)}
}
async function fetchAWCNearest(){
  try{
    const r=await _fetchAWCOnce();
    if(r)return r;
    if(!isNWSCoverage(S.lat,S.lon)){console.log('AWC: no nearby station (non-US, skipping retry)');return null}
    console.log('AWC retry in 2s...');
    await new Promise(ok=>setTimeout(ok,2000));
    return await _fetchAWCOnce();
  }catch(e){
    if(!isNWSCoverage(S.lat,S.lon)){console.log('AWC nearest failed (non-US, skipping retry):',e.message);return null}
    console.log('AWC nearest error:',e.message,', retrying...');
    try{await new Promise(ok=>setTimeout(ok,2000));return await _fetchAWCOnce()}
    catch(e2){console.log('AWC retry failed:',e2.message);return null}
  }
}
// v7.95/v7.96: CURRENT conditions are what a station measures. A station
// counts when it is within OBS_MAX_MI of you and its report is under
// OBS_MAX_AGE_MIN old; every field it reports comes from the stations alone.
// The model ("forecast") only fills a field no such station reports. Owner:
// "make sure it's live and not forecasted data".
// v8.01: one place that folds station reports into current conditions, so a
// retry can apply late reports the same way. Returns true when a live nearby
// station supplied any reading.
function _applyStationBlend(omData,nwsCur,awcCur,isPartial,_usedMet){
  const sources=[];
  if(!isPartial||_usedMet){
    const _omHostLabel=_usedMet?'MET Norway':'Open-Meteo';
    sources.push({src:_omHostLabel,temp:omData.current.temperature_2m,dewp:null,
      windKmh:omData.current.wind_speed_10m,windDir:omData.current.wind_direction_10m,
      gustKmh:omData.current.wind_gusts_10m,presMb:omData.current.pressure_msl,
      feelsC:omData.current.apparent_temperature,humidity:omData.current.relative_humidity_2m,
      visMeter:null,wxString:''});
  }
  if(nwsCur){
    sources.push({src:'NWS·'+nwsCur.station,temp:nwsCur.temp,dewp:nwsCur.dewp,
      windKmh:nwsCur.windKmh,windDir:nwsCur.windDir,gustKmh:nwsCur.gustKmh,
      presMb:nwsCur.presPa!=null?nwsCur.presPa/100:null,feelsC:nwsCur.feelsC,
      humidity:null,visMeter:nwsCur.visMeter,wxString:nwsCur.wxString,station:nwsCur.station,dist:nwsCur.dist,ageMin:nwsCur.ageMin,
      cloudPct:nwsCur.cloudPct});
  }
  if(awcCur){
    sources.push({src:'AWC·'+awcCur.icao,temp:awcCur.temp,dewp:awcCur.dewp,
      windKmh:awcCur.windKmh,windDir:awcCur.windDir,gustKmh:awcCur.gustKmh,
      presMb:awcCur.presPa!=null?awcCur.presPa/100:null,feelsC:null,dist:awcCur.dist,ageMin:awcCur.ageMin,
      cloudPct:awcCur.cloudPct,
      humidity:null,visMeter:awcCur.visMeter,wxString:awcCur.wxString||'',station:awcCur.icao});
  }
  // v8.58: a station coding snow in warm air has a faulty sensor; drop its weather text
  for(const x of sources)if(x.station&&x.wxString&&typeof wxCredible==='function'&&!wxCredible(_wxWords(x.wxString),x.temp)){console.log('[ptype] ignored '+x.station+' '+x.wxString+' at '+Number(x.temp).toFixed(1)+' °C');x.wxString=''}
  // v8.25: every nearby station's present weather, for precipKindNow() (ptype.js)
  S._ptypeObs=sources.filter(x=>x.station&&x.wxString&&!(x.dist>OBS_MAX_MI)).map(x=>({src:x.station,wx:_wxWords(x.wxString),ageMin:x.ageMin}));
  // v8.66: what each station says of the sky, for the false-echo test (radar.js)
  S._skyObs={lat:S.lat,lon:S.lon,at:Date.now(),list:sources.filter(x=>x.station).map(x=>({src:x.station,cloudPct:x.cloudPct,windKmh:x.windKmh,gustKmh:x.gustKmh,wx:x.wxString,ageMin:x.ageMin,dist:x.dist}))};
  if(sources.length){
    const blend=blendSources(sources);
    if(blend.temp!=null)omData.current.temperature_2m=blend.temp;
    if(blend.windKmh!=null)omData.current.wind_speed_10m=blend.windKmh;
    if(blend.windDir!=null)omData.current.wind_direction_10m=blend.windDir;
    if(blend.gustKmh!=null)omData.current.wind_gusts_10m=blend.gustKmh;
    S._sfcObs=blend.windSrc&&blend.windKmh!=null
      ?{kmh:blend.windKmh,dir:blend.windDir,gustKmh:blend.gustKmh,src:blend.windSrc,distMi:blend.windDistMi,at:Date.now(),lat:S.lat,lon:S.lon}:null;
    if(blend.presMb!=null)omData.current.pressure_msl=blend.presMb;
    if(blend.feelsC!=null)omData.current.apparent_temperature=blend.feelsC;
    if(blend.humidity!=null)omData.current.relative_humidity_2m=blend.humidity;
    if(blend.visMeter!=null)S._nwsVisM=blend.visMeter;
    if(blend.dewp!=null){
      omData.current._directDewC=blend.dewp;
      const _tFor=omData.current.temperature_2m!=null?omData.current.temperature_2m:blend.dewp;
      const rh=Math.round(100*Math.exp((17.27*blend.dewp)/(237.7+blend.dewp))/Math.exp((17.27*_tFor)/(237.7+_tFor)));
      omData.current.relative_humidity_2m=Math.min(100,Math.max(0,rh));
    }
    const _hasPrecipWx=blend.wxString&&/rain|snow|drizzle|thunder|storm|fog|mist|haze|sleet|hail|freezing|shower/i.test(blend.wxString);
    if(_hasPrecipWx) omData.current._nwsDesc=blend.wxString;
    omData.current._nwsStation=blend.station||null;
    if(blend.cloudPct!=null){
      const _omCC=omData.current.cloud_cover;
      omData.current.cloud_cover=blend.cloudPct;
      omData.current._cloudSrc='METAR';
      console.log('Cloud cover from METAR: '+_omCC+'% → '+blend.cloudPct+'% ('+blend.station+')');
    }
    const _modelTag=omData._modelBlend?` [${omData._modelBlend}]`:'';
    omData.current._source=blend.sourceLabel+_modelTag+(isPartial?' · ⏳ Open-Meteo':'');
    omData.current._obsInfo=blend.obsSrc?{src:blend.obsSrc,distMi:blend.obsDistMi,ageMin:blend.obsAgeMin,modelFields:blend.modelFields,at:Date.now()}:null;
    omData.current._sourceCount=sources.length;
    console.log('Weather blend: '+sources.map(s=>s.src).join(' + ')+' → '+blend.sourceLabel+_modelTag+(isPartial?' (PARTIAL — Open-Meteo down)':''));
  } else if(!isPartial){
    const _omHostLabel='Open-Meteo';
    omData.current._source=_omHostLabel+(omData._modelBlend?` [${omData._modelBlend}]`:'');
    omData.current._sourceCount=1;
  }
  return !!(omData.current&&omData.current._obsInfo);
}
// v8.01: when no nearby station answered on load (monitoring, Dec 13 7:01 PM:
// both feeds missed and every reading fell back to the model until the next
// full refresh), ask both again once, 45 s later, and apply them in place.
let _stationRetry=null;
function _scheduleStationRetry(reqId){
  if(_stationRetry)clearTimeout(_stationRetry);
  _stationRetry=setTimeout(async()=>{
    _stationRetry=null;
    const data=S._lastWeatherData;
    if(reqId!==S._locReqId||!data||!data.current||data.current._obsInfo)return;
    const _isUS=typeof isUSLocation==='function'&&isUSLocation(S.lat,S.lon);
    const [a,n]=await Promise.allSettled([fetchAWCNearest(),_isUS?fetchNWSCurrent():Promise.resolve(null)]);
    if(reqId!==S._locReqId)return;
    const awcCur=a.status==='fulfilled'?a.value:null,nwsCur=n.status==='fulfilled'?n.value:null;
    if(!awcCur&&!nwsCur){console.log('[Stations] retry: still no report');return}
    try{
      if(_applyStationBlend(data,nwsCur,awcCur,!!data._omPartial,!!data._metFallback)){
        S.weather=data.current;
        console.log('[Stations] retry: measured conditions applied');
        if(typeof renderWeather==='function')renderWeather(data);
        if(typeof drawMiniSonar==='function')try{drawMiniSonar()}catch(e){}
      }
    }catch(e){console.log('[Stations] retry failed: '+e.message)}
  },45000);
}
const OBS_MAX_MI=30,OBS_MAX_AGE_MIN=90,WIND_OBS_MAX_MI=OBS_MAX_MI;
// NWS feels-like: wind chill at or below 50°F with wind over 3 mph, heat index
// at or above 80°F (Rothfusz regression with the NWS adjustments), else the
// air temperature (NWS Weather Prediction Center formulas).
// v7.96: say plainly whether "now" is measured or modelled
function _heroSourceText(c){
  const o=c&&c._obsInfo;
  if(!o){
    const label=String(c&&c._source||'model').replace(/\s*\(×\d+ avg\)/,'');
    return 'Model estimate · '+label+' · no station within '+(S.radarMetric?Math.round(OBS_MAX_MI*1.609)+' km':OBS_MAX_MI+' mi');
  }
  const parts=['Measured · '+o.src];
  if(o.distMi!=null&&o.distMi>=2)parts.push(S.radarMetric?Math.round(o.distMi*1.609)+' km':Math.round(o.distMi)+' mi');
  if(o.ageMin!=null){
    const age=Math.round(o.ageMin+(Date.now()-(o.at||Date.now()))/60000);
    parts.push(age<1?'just now':age+' min ago');
  }
  const names={temp:'temperature',dewp:'dew point',windKmh:'wind',presMb:'pressure',visMeter:'visibility'};
  const m=(o.modelFields||[]).map(f=>names[f]).filter(Boolean);
  if(m.length)parts.push('model: '+m.join(', '));
  return parts.join(' · ');
}
// v8.23: which one applies, so every layout can label it "Wind Chill" /
// "Heat Index" (as the NWS does) instead of a generic "Feels Like".
// rh is a fallback when no dew point is reported.
function feelsInfo(tC,dewC,windKmh,rh){
  const c=_feelsLikeC(tC,dewC,windKmh,rh);
  if(c==null)return null;
  const tF=tC*9/5+32,mph=windKmh!=null&&Number.isFinite(Number(windKmh))?Number(windKmh)/1.609344:null;
  const hasRh=(dewC!=null&&Number.isFinite(dewC))||(rh!=null&&Number.isFinite(Number(rh)));
  const kind=(tF<=50&&mph!=null&&mph>3)?'chill':(tF>=80&&hasRh)?'heat':'air';
  return{c,kind,label:kind==='chill'?'Wind Chill':kind==='heat'?'Heat Index':'Feels Like'};
}
function _feelsLikeC(tC,dewC,windKmh,rhIn){
  if(tC==null||!Number.isFinite(tC))return null;
  const tF=tC*9/5+32,mph=windKmh!=null&&Number.isFinite(Number(windKmh))?Number(windKmh)/1.609344:null;
  let fF=tF;
  const hasDew=dewC!=null&&Number.isFinite(dewC),hasRh=rhIn!=null&&Number.isFinite(Number(rhIn));
  if(tF<=50&&mph!=null&&mph>3){
    fF=35.74+0.6215*tF-35.75*Math.pow(mph,0.16)+0.4275*tF*Math.pow(mph,0.16);
  }else if(tF>=80&&(hasDew||hasRh)){
    const rh=hasDew?Math.max(0,Math.min(100,100*Math.exp(17.625*dewC/(243.04+dewC))/Math.exp(17.625*tC/(243.04+tC)))):Math.max(0,Math.min(100,Number(rhIn)));
    let hi=0.5*(tF+61+(tF-68)*1.2+rh*0.094);
    if((hi+tF)/2>=80){
      hi=-42.379+2.04901523*tF+10.14333127*rh-0.22475541*tF*rh-0.00683783*tF*tF-0.05481717*rh*rh
        +0.00122874*tF*tF*rh+0.00085282*tF*rh*rh-0.00000199*tF*tF*rh*rh;
      if(rh<13&&tF<=112)hi-=((13-rh)/4)*Math.sqrt((17-Math.abs(tF-95))/17);
      else if(rh>85&&tF<=87)hi+=((rh-85)/10)*((87-tF)/5);
    }
    fF=hi;
  }
  return (fF-32)*5/9;
}
// v8.25: present weather. METAR codes (AWC: "-SN") are decoded to words
// ("Light Snow"), and a report of precipitation beats a plain sky report: on
// Dec 17 the NWS feed's older "Overcast" hid the airport's newer "-SN".
function _wxWords(wx){
  const s=String(wx||'').trim();if(!s)return '';
  if(/^[-+A-Z\s]+$/.test(s)&&/(^|\s)[-+]?(VC)?(MI|PR|BC|DR|BL|SH|TS|FZ)?(RA|SN|DZ|GR|GS|PL|IC|SG|UP|FG|BR|HZ)/.test(s)&&typeof _extractMetarWx==='function'){
    const d=_extractMetarWx(s);if(d)return d;
  }
  return s;
}
function _blendWxString(obs,models,rest){
  const withWx=obs.filter(s=>s.wxString).map(s=>({s,wx:_wxWords(s.wxString)}));
  const precip=withWx.filter(x=>typeof kindFromWx==='function'&&kindFromWx(x.wx)).sort((a,b)=>(a.s.ageMin??99)-(b.s.ageMin??99));
  if(precip.length)return precip[0].wx;
  if(withWx.length)return withWx[0].wx;
  const r=models.length?null:rest.find(s=>s.wxString);
  return r?_wxWords(r.wxString):'';
}
function blendSources(sources){
  const _isModel=s=>/^(Open-Meteo|MET Norway)/.test(s.src||'');
  const _live=s=>!_isModel(s)&&(s.dist==null||s.dist<=OBS_MAX_MI)&&!(s.ageMin>OBS_MAX_AGE_MIN);
  const obs=sources.filter(_live);
  const models=sources.filter(_isModel);
  // a distant or stale station is still better than nothing when the model
  // is missing too (Open-Meteo outage): kept only as the last resort
  const rest=sources.filter(s=>!_isModel(s)&&!_live(s));
  const has=(s,f)=>s[f]!=null&&!(typeof s[f]==='number'&&isNaN(s[f]))&&s[f]!=='';
  // distant/stale stations only when there is no model at all (outage)
  const tiers=models.length?[obs,models]:[obs,models,rest];
  const setFor=f=>{for(const g of tiers){const x=g.filter(s=>has(s,f));if(x.length)return x}return []};
  const avg=f=>{const v=setFor(f).map(s=>Number(s[f]));return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
  const first=f=>{const x=setFor(f);return x.length?x[0][f]:null};
  const avgDirOf=dirs=>{
    if(!dirs.length)return null;
    if(dirs.length===1)return dirs[0];
    let sx=0,sy=0;
    dirs.forEach(d=>{const r=d*Math.PI/180;sx+=Math.sin(r);sy+=Math.cos(r)});
    const a=Math.atan2(sx/dirs.length,sy/dirs.length)*180/Math.PI;
    return((a%360)+360)%360;
  };
  const avgDir=f=>{
    const dirs=setFor(f).map(s=>Number(s[f]));
    if(!dirs.length)return null;
    if(dirs.length===1)return dirs[0];
    let sx=0,sy=0;
    dirs.forEach(d=>{const r=d*Math.PI/180;sx+=Math.sin(r);sy+=Math.cos(r)});
    const a=Math.atan2(sx/dirs.length,sy/dirs.length)*180/Math.PI;
    return((a%360)+360)%360;
  };
  const fromObs=f=>obs.some(s=>has(s,f));
  const names=g=>g.map(s=>s.station||s.src).filter((v,i,a)=>a.indexOf(v)===i).join('+');
  const temp=avg('temp'),dewp=first('dewp'),windKmh=avg('windKmh');
  // v8.23: feels-like is always the NWS wind chill / heat index (else the air
  // temperature) worked out from the SAME temperature, dew point and wind the
  // app shows — measured when a station reports them, the model's otherwise.
  // (Was: a station's own reported value, or the model's apparent temperature.)
  let feelsC=temp!=null?_feelsLikeC(temp,dewp,windKmh,first('humidity')):null;
  if(feelsC==null)feelsC=first('feelsC');
  const windObs=obs.filter(s=>has(s,'windKmh'));
  const station=obs.find(s=>s.station)?.station||sources.find(s=>s.station)?.station||null;
  const sourceLabel=obs.length?obs.map(s=>s.src).join('+')
    :(models.length?models[0].src:(rest.length?rest.map(s=>s.src).join('+'):'Open-Meteo'));
  const modelFields=['temp','dewp','windKmh','presMb','visMeter'].filter(f=>!fromObs(f)&&setFor(f).some(_isModel));
  return{
    temp,dewp,windKmh,
    // a station reporting wind without a gust or direction (calm/variable)
    // means no gust / variable, never the model's numbers
    windDir:windObs.length?(windObs.some(s=>has(s,'windDir'))?avgDirOf(windObs.filter(s=>has(s,'windDir')).map(s=>Number(s.windDir))):null):avgDir('windDir'),
    gustKmh:windObs.length
      ?Math.max(...windObs.filter(s=>has(s,'gustKmh')).map(s=>Number(s.gustKmh)),windKmh||0)
      :Math.max(avg('gustKmh')||0,windKmh||0)||null,
    windSrc:windObs.length?names(windObs):null,
    windDistMi:windObs.length&&windObs.every(s=>s.dist!=null)?Math.max(...windObs.map(s=>s.dist)):null,
    presMb:avg('presMb'),
    feelsC,
    humidity:first('humidity'),
    visMeter:first('visMeter'),
    cloudPct:first('cloudPct'),
    wxString:_blendWxString(obs,models,rest),
    station,sourceLabel,
    obsSrc:obs.length?names(obs):null,
    obsAgeMin:obs.length&&obs.every(s=>s.ageMin!=null)?Math.max(...obs.map(s=>s.ageMin)):null,
    obsDistMi:obs.length&&obs.every(s=>s.dist!=null)?Math.max(...obs.map(s=>s.dist)):null,
    modelFields
  };
}
async function fetchNWSCurrent(){
  try{
    const pt={properties:await getNwsPointProps(6000).catch(()=>null)};   // v6.57 (QW1): memoized /points
    if(!pt.properties)return null;
    const stUrl=pt.properties?.observationStations;
    if(!stUrl)return null;
    const stRes=await fetch(stUrl,{...NWS_HDR,signal:netTimeout(6000)});
    if(!stRes.ok)return null;
    const stData=await stRes.json();
    // v8.02: the nearest station whose latest report is fresh (a field that
    // closes overnight would otherwise be refused as stale)
    const maxAge=typeof OBS_MAX_AGE_MIN!=='undefined'?OBS_MAX_AGE_MIN:90;
    let nearest=null,obs=null;
    for(const f of (stData.features||[]).slice(0,4)){
      const id=f.properties&&f.properties.stationIdentifier;if(!id)continue;
      const r=await fetch(`https://api.weather.gov/stations/${id}/observations/latest`,{...NWS_HDR,signal:netTimeout(6000)}).catch(()=>null);
      if(!r||!r.ok)continue;
      const o=await r.json().catch(()=>null),pp=o&&o.properties;
      if(!pp)continue;
      const age=pp.timestamp?(Date.now()-Date.parse(pp.timestamp))/60000:Infinity;
      if(!obs){nearest=f;obs=o}                               // fallback: the nearest that answered
      if(age<=maxAge&&(pp.windSpeed?.value!=null||pp.temperature?.value!=null)){nearest=f;obs=o;break}
    }
    if(!nearest||!obs)return null;
    const icao=nearest.properties?.stationIdentifier;
    const _c=nearest.geometry&&nearest.geometry.coordinates;
    const _stDist=Array.isArray(_c)&&typeof haversine==='function'?haversine(S.lat,S.lon,_c[1],_c[0]):null;
    const p=obs.properties||{};
    // v7.95: a report with a blank temperature can still carry a good wind
    // (KPNS, Dec 12: temperature null, wind 13 km/h from 40°) — keep it
    if(p.temperature?.value==null&&p.windSpeed?.value==null)return null;
    return{
      temp:p.temperature?.value??null,dewp:p.dewpoint?.value,
      windKmh:p.windSpeed?.value,windDir:p.windDirection?.value,
      // sea-level pressure: barometricPressure is the STATION pressure, a few
      // mb low wherever the station sits above sea level
      gustKmh:p.windGust?.value,presPa:p.seaLevelPressure?.value??null,
      ageMin:p.timestamp?Math.max(0,(Date.now()-Date.parse(p.timestamp))/60000):null,
      visMeter:p.visibility?.value,wxString:_validateWxString(p.textDescription||'',p.rawMessage||''),
      feelsC:p.windChill?.value??p.heatIndex?.value??null,
      station:icao,dist:_stDist,
      // v7.96: measured sky from the report's cloud layers (FEW/SCT/BKN/OVC)
      cloudPct:Array.isArray(p.cloudLayers)&&p.cloudLayers.length?_metarCloudPct({clouds:p.cloudLayers.map(l=>({cover:l.amount}))}):null
    };
  }catch(e){return null}
}
async function _nwsForecastOnce(ptTimeout,fcTimeout){
  const pt={properties:await getNwsPointProps(ptTimeout).catch(()=>null)};   // v6.57 (QW1): memoized /points
  if(!pt.properties)return null;
  const fcUrl=pt.properties?.forecast;
  if(!fcUrl)return null;
  const fcRes=await fetch(fcUrl,{...NWS_HDR,signal:netTimeout(fcTimeout)});
  if(!fcRes.ok)return null;
  const fc=await fcRes.json();
  return(fc.properties?.periods||[]).slice(0,14).map(p=>{
    const apiPop=p.probabilityOfPrecipitation?.value;
    const m=(p.detailedForecast||'').match(/[Cc]hance of precipitation is\s+(\d+)\s*%/);
    const textPop=m?Number(m[1]):null;
    return{
      name:p.name,temp:p.temperature,unit:p.temperatureUnit,
      wind:p.windSpeed,windDir:p.windDirection,
      short:p.shortForecast,detail:p.detailedForecast,
      precip:textPop!=null?textPop:(apiPop||0),
      isDaytime:p.isDaytime,icon:p.icon,start:p.startTime||''
    };
  });
}
async function fetchNWSForecast(){
  try{
    const r=await _nwsForecastOnce(7000,8000);
    if(r&&r.length)return r;
  }catch(e){console.log('NWS forecast: first attempt failed, retrying...',e.message)}
  try{
    await new Promise(r=>setTimeout(r,1500));
    const r=await _nwsForecastOnce(9000,10000);
    if(r&&r.length)return r;
  }catch(e){console.log('NWS forecast: retry failed',e.message)}
  return null;
}

// v4.54: NWS gridpoint QPF backup — when GFS+HRRR underforecast (or just
// disagree with NWS's official quantitative precip), pull NWS's own hourly
// precipitation forecast from /gridpoints/{wfo}/{x},{y} and merge per-hour
// max into the Open-Meteo precipitation array. US-only (NWS coverage).
// Returns a Map<hourMs, mm> aligned to clock hours.
function _parseNwsValidTime(vt){
  // "2026-05-26T18:00:00+00:00/PT3H" → {startMs, hours}
  const [iso,dur]=String(vt||'').split('/');
  if(!iso||!dur)return null;
  const startMs=new Date(iso).getTime();
  if(!isFinite(startMs))return null;
  // ISO 8601 period: P[nD]T[nH] — we care about days and hours
  const m=dur.match(/^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?)?$/);
  if(!m)return null;
  const days=+(m[1]||0),hrs=+(m[2]||0),mins=+(m[3]||0);
  const hours=days*24+hrs+mins/60;
  if(hours<=0)return null;
  return{startMs,hours};
}
async function _nwsQpfOnce(ptTimeout,fcTimeout){
  const pt={properties:await getNwsPointProps(ptTimeout).catch(()=>null)};   // v6.57 (QW1): memoized /points
  if(!pt.properties)return null;
  const gridUrl=pt.properties?.forecastGridData;
  if(!gridUrl)return null;
  const gRes=await fetch(gridUrl,{...NWS_HDR,signal:netTimeout(fcTimeout)});
  if(!gRes.ok)return null;
  const g=await gRes.json();
  // v8.32: keep the whole grid — fronts.js reads its hourly temperature, dew
  // point and wind (the official forecast) to time frontal passages
  if(g&&g.properties&&typeof S!=='undefined')S._nwsGrid={fetchedAt:Date.now(),lat:S.lat,lon:S.lon,props:g.properties};
  const qpf=g.properties?.quantitativePrecipitation;
  if(!qpf||!Array.isArray(qpf.values)||!qpf.values.length)return null;
  // NWS QPF unit is typically wmoUnit:mm. If it's in/inches, convert.
  const unit=(qpf.uom||'').toLowerCase();
  const toMm=unit.includes('inch')||unit.includes('[in_i]')?25.4:1;
  // Each entry covers a multi-hour period (1/3/6h). Spread evenly across
  // clock hours so the value lines up with Open-Meteo's hourly grid.
  const out=new Map();
  for(const v of qpf.values){
    const p=_parseNwsValidTime(v.validTime);
    if(!p||v.value==null||v.value<0)continue;
    const totalMm=v.value*toMm;
    const nHrs=Math.max(1,Math.round(p.hours));
    const perHr=totalMm/nHrs;
    for(let i=0;i<nHrs;i++){
      const hourMs=Math.floor((p.startMs+i*3600000)/3600000)*3600000;
      // If two periods cover the same hour, take the larger spread value
      const cur=out.get(hourMs)||0;
      if(perHr>cur)out.set(hourMs,perHr);
    }
  }
  return out;
}
async function fetchNwsHourlyQpf(){
  try{
    const r=await _nwsQpfOnce(7000,8000);
    if(r&&r.size)return r;
  }catch(e){console.log('NWS QPF: first attempt failed, retrying...',e.message)}
  try{
    await new Promise(r=>setTimeout(r,1500));
    const r=await _nwsQpfOnce(9000,10000);
    if(r&&r.size)return r;
  }catch(e){console.log('NWS QPF: retry failed',e.message)}
  return null;
}
// Merge a NWS QPF map into Open-Meteo hourly.precipitation by clock hour.
// Strategy: per-hour MAX (safety-conservative — mirrors how GFS and HRRR are
// blended). If OM says 0 and NWS says 0.5 mm, the bar reflects 0.5 mm.
// Returns count of hours touched for log visibility.
function _mergeNwsQpfIntoOM(omData,qpfMap){
  if(!omData||!omData.hourly||!omData.hourly.time||!qpfMap||!qpfMap.size)return 0;
  const t=omData.hourly.time;
  let p=omData.hourly.precipitation;
  if(!Array.isArray(p)||p.length!==t.length){
    p=new Array(t.length).fill(0);
    omData.hourly.precipitation=p;
  }
  let touched=0,bumped=0;
  for(let i=0;i<t.length;i++){
    const hourMs=Math.floor(new Date(t[i]).getTime()/3600000)*3600000;
    const nws=qpfMap.get(hourMs);
    if(nws==null)continue;
    const cur=p[i]||0;
    if(nws>cur){p[i]=+nws.toFixed(3);bumped++}
    touched++;
  }
  omData._nwsQpfMerged={touched,bumped};
  return bumped;
}

function getBaroPrediction(current,hourly){
  const presMb=current.pressure_msl;
  const windDir=current.wind_direction_10m==null?null:Number(current.wind_direction_10m);
  let trend='steady',trendMb=0;
  if(hourly&&hourly.pressure_msl&&hourly.time){
    const now=Date.now();
    const pts=hourly.time.map((t,i)=>({t:new Date(t).getTime(),p:hourly.pressure_msl[i]}))
      .filter(p=>p.p!=null&&Number.isFinite(Number(p.p))&&p.t<=now&&p.t>=now-3*3600000);
    if(pts.length>=2){trendMb=pts[pts.length-1].p-pts[0].p;trend=trendMb>0.5?'rising':trendMb<-0.5?'falling':'steady'}
  }
  const isSE=windDir!=null&&windDir>=135&&windDir<180,isS=windDir!=null&&windDir>=180&&windDir<225,isSW=windDir!=null&&windDir>=225&&windDir<270;
  const isW=windDir!=null&&windDir>=270&&windDir<315,isN=windDir!=null&&(windDir>=315||windDir<45),isNW=windDir!=null&&windDir>=315;
  const isNE=windDir!=null&&windDir>=45&&windDir<90,isE=windDir!=null&&windDir>=90&&windDir<135;
  let prediction='',icon='🌤️',confidence='Moderate';
  if(trend==='falling'){
    if(presMb<1005){prediction='Storm likely';icon='⛈️';confidence='High'}
    else if(presMb<1013){
      if(isSE||isS||isSW||isW){prediction='Rain within 12-24 hrs';icon='🌧️';confidence='High'}
      else if(isN||isNW){prediction='Unsettled, clearing possible';icon='🌥️';confidence='Moderate'}
      else{prediction='Cloudiness, rain possible';icon='🌦️';confidence='Moderate'}
    }else{
      if(isS||isSW||isSE){prediction='Rain within 24-36 hrs';icon='🌦️';confidence='Moderate'}
      else{prediction='Change approaching';icon='🌥️';confidence='Moderate'}
    }
  }else if(trend==='rising'){
    if(presMb>1022){prediction='Continued fair';icon='☀️';confidence='High'}
    else if(presMb>1013){
      if(isN||isNW||isW){prediction='Fair weather ahead';icon='🌤️';confidence='High'}
      else if(isSW||isS){prediction='Fair, warming';icon='🌤️';confidence='Moderate'}
      else{prediction='Clearing';icon='⛅';confidence='Moderate'}
    }else{
      if(isW||isNW){prediction='Clearing soon';icon='⛅';confidence='Moderate'}
      else{prediction='Slow improvement';icon='🌥️';confidence='Low'}
    }
  }else{
    if(presMb>1022){prediction='Fair and dry';icon='☀️';confidence='High'}
    else if(presMb>1013){
      if(isN||isNE||isE){prediction='Fair, no change';icon='🌤️';confidence='Moderate'}
      else{prediction='Mostly fair';icon='⛅';confidence='Moderate'}
    }else if(presMb>1005){
      if(isS||isSW||isSE){prediction='Rain possible';icon='🌦️';confidence='Low'}
      else{prediction='Mostly cloudy';icon='🌥️';confidence='Low'}
    }else{prediction='Unsettled, precip likely';icon='🌧️';confidence='Moderate'}
  }
  return{prediction,icon,confidence,trend,trendMb};
}

function _weatherMetaAgeText(data){
  const m=data&&data._providerMeta||{};
  const fetched=Number(m.fetchedAt)||Number(S._lastWeatherFetch)||0;
  if(!fetched)return 'age unavailable';
  const age=Math.max(0,Date.now()-fetched),min=Math.floor(age/60000);
  const ageText=min<1?'under 1m':min<60?min+'m':Math.floor(min/60)+'h '+(min%60)+'m';
  const stale=age>3*3600000?' · stale':'';
  const valid=m.validFrom?' · valid from '+String(m.validFrom).replace('T',' '):' · validity time unavailable';
  const run=m.modelInitializationAvailable&&m.modelInitializedAt
    ?' · model run '+String(m.modelInitializedAt).replace('T',' ')
    :' · model run time not provided';
  const estimates=Array.isArray(m.estimatedFields)&&m.estimatedFields.length
    ?' · estimated: '+m.estimatedFields.slice(0,2).join(', '):'';
  const text=`${m.source||'Weather source unavailable'} · downloaded ${ageText}${stale}${valid}${run}${estimates}`;
  return typeof escHtml==='function'?escHtml(text):text.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}
function renderWeather(data){
  S._nwsPeriods=data&&data._nwsForecast||null;   // v8.68: never the last place's NWS forecast
  if(typeof hideLoadingScreen==='function')hideLoadingScreen();
  if(typeof checkFirstLaunch==='function')setTimeout(checkFirstLaunch,1500);
  if(typeof initDesktopMode==='function'&&window.innerWidth>=1024)setTimeout(initDesktopMode,200);
  const el=document.getElementById('page-weather');
  const c=data.current,isDay=c.is_day===1;
  const tempC=c.temperature_2m,feelsC=c.apparent_temperature;
  const _feelsI=feelsInfo(tempC,c._directDewC!=null?c._directDewC:c.dew_point_2m,c.wind_speed_10m,c.relative_humidity_2m);
  const icon=wmoIcon(c.weather_code,isDay),desc=wmoDesc(c.weather_code,isDay);
  const wxNavBtn=document.querySelector('[data-page="weather"] .nav-icon');
  if(wxNavBtn)wxNavBtn.innerHTML=neonWx(c.weather_code,isDay,20);
  const _zoneOverride=rainOverUserNow();
  const _zoneDbzToWmo={sprinkles:51,drizzle:53,trace:3,light:61,light2:63,moderate:63,moderate2:65,heavy:65,intense:65,'mod-severe':65,severe:95,severe2:96,extreme:99};
  // v5.80/v5.81: reconcile the hero headline with the 1.5 mi radar-overhead truth.
  // The blended present-weather (_nwsDesc) is the NEAREST METAR station's report —
  // it can read "Thunderstorms and Rain" while the user's own spot is dry (station
  // is ~10 mi away). Only show a rain/storm headline when it is CONFIRMED over the
  // user: either radar shows >=25 dBZ overhead (_zoneOverride) OR the local rain
  // gauge (precipitation) is non-zero. Otherwise — including the initial load
  // BEFORE radar has come back — drop to the actual sky condition so we never
  // fabricate rain that then has to be corrected. (v5.81: dropped the old
  // "_radarLoaded" gate that let the first pre-radar render show the station's rain
  // and then fail to clear, since refreshHeroFromZone only re-renders on an
  // override-class change.) Storm cards + ticker still surface nearby/inbound rain.
  let _heroDesc,_heroWCode;
  if(_zoneOverride){
    // v8.72: same rain / snow words as the radar headline (lodge, Dec 27)
    _heroDesc=typeof ptypeText==='function'&&typeof precipKindNow==='function'?ptypeText(_zoneOverride.label,precipKindNow().kind):_zoneOverride.label;
    _heroWCode=_zoneDbzToWmo[_zoneOverride.cls]||63;
  }else{
    const _descPrecip=c._nwsDesc&&/rain|snow|drizzle|thunder|storm|shower|sleet|hail|freezing/i.test(c._nwsDesc);
    const _localPrecip=(c.precipitation!=null&&c.precipitation>=0.01);
    if(_descPrecip&&!_localPrecip&&c.cloud_cover!=null){
      // Station reports precip but nothing is confirmed on the user (radar clear or
      // still loading, gauge dry) — show the sky, not fabricated rain.
      _heroDesc=cloudCategory(c.cloud_cover);
      _heroWCode=c.cloud_cover>=70?3:c.cloud_cover>=30?2:c.cloud_cover>10?1:0;
    }else if(!c._nwsDesc&&c._cloudSrc==='METAR'&&c.cloud_cover!=null&&!_localPrecip){
      // v7.96: the sky the station MEASURES, not the model's weather code
      _heroDesc=cloudCategory(c.cloud_cover);
      _heroWCode=c.cloud_cover>=70?3:c.cloud_cover>=30?2:c.cloud_cover>10?1:0;
    }else{
      _heroDesc=c._nwsDesc||desc;
      _heroWCode=c.weather_code;
    }
  }
  // mixed or freezing rain has its own picture only in some icon sets; keep the rain one elsewhere
  let _heroPic=_heroDesc;
  if(_zoneOverride&&/rain\/snow|freezing/i.test(_heroDesc)){
    const _set=typeof _ICON_PACK_FILES!=='undefined'&&typeof _getIconPack==='function'?_ICON_PACK_FILES[_getIconPack()]:null;
    _heroPic=_set&&!_set.includes('sleet')?_zoneOverride.label:'Sleet';
  }
  const _dewSource=c._directDewC!=null?c._directDewC
    :(c.dew_point_2m!=null?c.dew_point_2m
    :(tempC!=null&&c.relative_humidity_2m!=null?calcDewC(tempC,Math.min(100,c.relative_humidity_2m)):null));
  const dewC=_dewSource==null?null:(tempC==null?_dewSource:Math.min(tempC,_dewSource));
  const hourly=data.hourly||{},daily=data.daily||{};
  S._hourlyData=hourly;
  if(typeof recheckFalseEchoes==='function')setTimeout(recheckFalseEchoes,0);   // v8.66: weather can arrive after the scan
  const baro=getBaroPrediction(c,hourly);
  S._baroTrendMb=baro.trendMb;S._baroTrend=baro.trend;
  const trendArrow=baro.trend==='rising'?'↑':baro.trend==='falling'?'↓':'→';
  const _windKnown=c.wind_speed_10m!=null&&Number.isFinite(Number(c.wind_speed_10m));
  const _windDirKnown=c.wind_direction_10m!=null&&Number.isFinite(Number(c.wind_direction_10m));
  const _gustKnown=c.wind_gusts_10m!=null&&Number.isFinite(Number(c.wind_gusts_10m));
  // v8.37: a station that reports wind but no gust means no gusts (airports log
  // one only when it runs ~10 kt over the lulls). The blend floors the gust at
  // the wind speed, so the box used to repeat the wind (owner, Dec 22).
  const _gustNone=_gustKnown&&!!S._sfcObs&&Number(c.wind_gusts_10m)<=Number(c.wind_speed_10m)+0.5;
  const windNum=_windKnown?kmhTo(c.wind_speed_10m,S.windUnit):'--';
  const windUnit=WIND_UNITS[S.windUnit];
  // v8.38: after windUnit — v8.37 read it here before it was declared and the
  // whole weather render threw whenever a station reported a real gust
  const _gustCell=_gustNone?'<span style="font-size:0.8em;color:var(--text-muted)">None reported</span>'
    :(_gustKnown?kmhTo(c.wind_gusts_10m,S.windUnit)+' '+windUnit:'--');
  const hasGust=_gustKnown;
  const gustNum=hasGust?kmhTo(c.wind_gusts_10m,S.windUnit):'--.-';
  const gustStr=hasGust?'G'+fmtWind(c.wind_gusts_10m):'Gust: --.- '+windUnit;

  const _simActive=_windCurSim.spd>0&&S._skipWindRestart&&_windKnown;
  const wd=_simActive?_windCurSim.dir:(_windDirKnown?Math.round(Number(c.wind_direction_10m)*10)/10:null);
  const windSpd=_simActive?_windCurSim.spd:(_windKnown?Number(c.wind_speed_10m):null);
  const windDisp=windSpd==null?0:parseFloat(kmhTo(windSpd,S.windUnit));
  const gustRaw=_simActive?_windCurSim.gust:(_gustKnown?Number(c.wind_gusts_10m):null);
  const gustDisp=gustRaw==null?0:parseFloat(kmhTo(gustRaw,S.windUnit));
  _trackMinMax(windSpd);
  const bf=windSpd==null?null:beaufortFromKmh(windSpd);
  const gaugeData={windSpd,wd,windDisp,gustDisp,gustRaw,windNum,windUnit,gustStr,bf,simActive:_simActive,pressure:c.pressure_msl};
  const gaugeHtml=windSpd==null||wd==null
    ?`<div style="height:160px;display:flex;align-items:center;justify-content:center;font-size:0.78em;color:var(--text-muted)">Wind gauge unavailable — current wind ${windSpd==null?'speed':'direction'} is unknown.</div>`
    :renderWindGauge(gaugeData);

  const _nowMs=Date.now();
  const _hIdx=hourly.time?hourly.time.findIndex(t=>new Date(t).getTime()>=_nowMs):-1;
  const _h1=_hIdx>=0&&_hIdx+1<(hourly.time||[]).length?_hIdx+1:-1;
  function _ta(nowV,nextV,thresh){
    if(nowV==null||nextV==null)return'';
    const d=nextV-nowV;
    if(Math.abs(d)<=thresh)return' <span style="color:var(--text-muted);font-size:0.6em">→</span>';
    if(d>0)return' <span style="color:#39ff14;font-size:0.6em;text-shadow:0 0 6px rgba(57,255,20,0.6)">⤴</span>';
    return' <span style="color:#ff3355;font-size:0.6em;text-shadow:0 0 6px rgba(255,51,85,0.6)">⤵</span>';
  }
  function _taC(nowV,nextV,thresh){
    if(nowV==null||nextV==null)return'';
    const d=nextV-nowV;
    if(Math.abs(d)<=thresh)return' <span style="color:var(--text-muted);font-size:0.6em">→</span>';
    if(d>0)return' <span style="color:#00FFFF;font-size:0.6em;text-shadow:0 0 6px rgba(0,255,255,0.5)">⤴</span>';
    return' <span style="color:#00FFFF;font-size:0.6em;text-shadow:0 0 6px rgba(0,255,255,0.5)">⤵</span>';
  }
  function _hv(key){return _hIdx>=0&&hourly[key]?hourly[key][_hIdx]:null}
  function _hv1(key){return _h1>=0&&hourly[key]?hourly[key][_h1]:null}

  const sections={
    wind:`<div class="weather-section" data-sec="wind"><div class="sec-header"><span class="card-title m-0"><span class="icon">💨</span> Wind</span>${secBtns('wind')}</div>
      <div class="wind-gauge-full">${gaugeHtml}</div>
      <div class="wind-stats-2x2">
        <div class="wind-stat-cell"><div class="wind-stat-label">Speed</div><div class="wind-stat-val">${windNum} ${windUnit}</div></div>
        <div class="wind-stat-cell"><div class="wind-stat-label">Direction</div><div class="wind-stat-val">${_dirWithDegrees(wd,'--')}</div></div>
        <div class="wind-stat-cell"><div class="wind-stat-label">Gusts</div><div class="wind-stat-val">${_gustCell}</div></div>
        <div class="wind-stat-cell"><div class="wind-stat-label">Beaufort</div><div class="wind-stat-val" style="color:${bf==null?'var(--text-muted)':_BFT_CLR[bf]}">${bf==null?'--':`F${bf} ${_BFT_NAME[bf]}`}</div></div>
      </div></div>`,
    trends:`<div class="weather-section" data-sec="trends"><div class="sec-header"><span class="card-title m-0"><span class="icon">📈</span> 48h Trends</span><div style="display:flex;gap:4px;align-items:center"><button onclick="openTrendZoom()" title="Enlarge chart" style="background:none;border:1px solid var(--accent-cyan);color:var(--accent-cyan);font-size:0.7em;width:24px;height:24px;border-radius:4px;cursor:pointer;line-height:1">⛶</button>${secBtns('trends')}</div></div>
      ${renderTrendCharts(hourly)}</div>`,
    hourly:`<div class="weather-section" data-sec="hourly"><div class="sec-header"><span class="card-title m-0"><span class="icon">🕐</span> 72h Hourly Forecast</span>${secBtns('hourly')}</div>
      ${renderHourlyForecast(hourly,daily)}</div>`,
    forecast:`<div class="weather-section" data-sec="forecast"><div class="sec-header"><span></span>${secBtns('forecast')}</div><div class="outlook-mount" style="display:none"></div><div class="fc16-mount"></div>${data._nwsForecast?'<details class="fc16-nws"><summary style="cursor:pointer;font-size:0.78em;color:var(--text-muted);padding:6px 2px">📄 NWS forecast text · 7 days</summary>'+renderNWSForecast(data._nwsForecast)+'</details>':renderDailyForecast(daily,data.timezone)}</div>`
  };
  const order=getSecOrder();

  const _omPartial=data._omPartial===true;
  const _omStatus=typeof OpenMeteoClient!=='undefined'?OpenMeteoClient.status('weather'):{};
  const _omPaused=!!(_omStatus.blockedUntil>Date.now());
  const _omLabel=_omStatus.disabled?'Open-Meteo disabled':(_omPaused?'Open-Meteo paused':'Open-Meteo');
  const _omChip=_omPartial?`<span style="display:inline-block;font-size:0.55em;color:var(--accent-cyan);background:rgba(0,229,255,0.08);border:1px solid rgba(0,229,255,0.3);border-radius:4px;padding:1px 5px;line-height:1.4;font-weight:600">⏳ ${_omLabel}</span>`:null;
  // v7.11: say what is ACTUALLY missing — with MET Norway in, the hourly bars
  // and 7-day forecast are already on screen; only the Open-Meteo-only fields wait
  const _omBanner=_omPartial?`<div style="margin-bottom:8px;padding:8px 10px;background:rgba(0,229,255,0.08);border:1px solid rgba(0,229,255,0.25);border-radius:8px;font-size:0.7em;color:var(--text-secondary);text-align:center"><strong style="color:var(--accent-cyan)">${data._metFallback?'Forecast from MET Norway':(_omStatus.disabled?'Open-Meteo disabled for this test':(_omPaused?'Open-Meteo paused by request budget':'Open-Meteo forecast unavailable'))}</strong> — ${data._metFallback?'hourly and daily forecast data is available; UV, freezing level and instability are not supplied by this fallback.':(_omStatus.disabled?'NWS/AWC observations and independent providers remain active.':'Showing NWS/AWC observations while the forecast provider is unavailable.')}</div>`:'';
  const _humStr=c.relative_humidity_2m!=null?Math.min(100,c.relative_humidity_2m)+'%':(_omChip||'--');
  const _ccStr=c.cloud_cover!=null?c.cloud_cover+'%':(_omChip||'--');
  const _presStr=c.pressure_msl!=null?fmtPres(c.pressure_msl):(_omChip||'--');
  const _tempOk=tempC!=null&&!isNaN(tempC);
  const _dewOk=dewC!=null&&!isNaN(dewC);
  const _spreadOk=_tempOk&&_dewOk;
  // v4.46: emit rain-clock / rain-forecast-bars placeholders in user-saved
  // order so the user's up/down choice survives every renderWeather() pass
  // (autorefresh, OM retry, unit changes, etc.) — not just the explicit
  // moveSection click.
  const _topOrder=getSecOrder();
  const _rainPlaceholders=_topOrder.filter(k=>k==='rainclock'||k==='rainbars')
    .map(k=>k==='rainclock'?'<div id="rain-clock"></div>':'<div id="rain-forecast-bars"></div>').join('');
  el.innerHTML=`
    ${_rainPlaceholders}
    <div class="weather-hero">
      ${_omBanner}
      <div class="hero-icon-showcase">${animEmoji(_heroWCode,isDay,'340px',_heroPic)}</div>
      <div class="hero-temp-line" style="font-size:2.8em;font-weight:800;line-height:1;background:linear-gradient(180deg,var(--text-primary) 0%,var(--text-secondary) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin:6px 0 2px">${_tempOk?fmtTempShort(tempC):'--'}<span style="-webkit-text-fill-color:initial;background:none">${_taC(_hv('temperature_2m'),_hv1('temperature_2m'),1)}</span></div>
      <div class="hero-desc-line" style="font-size:0.85em;color:${_zoneOverride?_zoneOverride.color:'var(--text-secondary)'};margin-bottom:2px">${_heroDesc}${_zoneOverride?'<span style="display:inline-block;margin-left:6px;font-size:0.65em;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(255,60,60,0.15);color:'+_zoneOverride.color+';border:1px solid '+_zoneOverride.color+'40;vertical-align:middle;letter-spacing:0.04em">LIVE RADAR</span>':''}</div>
       ${c._source||c._obsInfo?`<div class="hero-source-line" style="font-size:0.55em;color:var(--accent-cyan);opacity:0.7;margin-bottom:2px">${_heroSourceText(c)}</div>`:''}
       <div class="hero-source-line" style="font-size:0.49em;color:var(--text-muted);opacity:0.9;margin-bottom:4px">${_weatherMetaAgeText(data)}</div>
      <div class="aq-line-mount"></div>
      <div class="hero-stats-grid">
        <div class="hero-stat-cell"><div class="hero-side-label">${_feelsI?_feelsI.label:'Feels Like'}</div><div class="hero-side-val">${(_feelsI?_feelsI.c:feelsC)!=null?fmtTemp(_feelsI?_feelsI.c:feelsC):'--'}${_taC(_hv('apparent_temperature'),_hv1('apparent_temperature'),1)}</div></div>
        <div class="hero-stat-cell"><div class="hero-side-label">Humidity</div><div class="hero-side-val">${_humStr}${_taC(_hv('relative_humidity_2m'),_hv1('relative_humidity_2m'),3)}</div></div>
        <div class="hero-stat-cell"><div class="hero-side-label">☁️ Clouds</div><div class="hero-side-val">${_ccStr}${_taC(_hv('cloud_cover'),_hv1('cloud_cover'),10)}</div></div>
        <div class="hero-stat-cell"><div class="hero-side-label">Pressure</div><div class="hero-side-val">${_presStr}${_ta(_hv('pressure_msl'),_hv1('pressure_msl'),0.5)}</div></div>
         <div class="hero-stat-cell"><div class="hero-side-label">Precip</div><div class="hero-side-val">${c.precipitation!=null?fmtPrecip(c.precipitation):'--'}${_taC(_hv('precipitation'),_hv1('precipitation'),0.1)}</div></div>
        <div class="hero-stat-cell"><div class="hero-side-label">🌡️ Dew Pt</div><div class="hero-side-val">${_dewOk?fmtTemp(dewC):'--'}${_taC(_hv('dew_point_2m'),_hv1('dew_point_2m'),1)}</div></div>
        ${(()=>{
  const _uv=_hv('uv_index');
  const _uvColor=_uv==null?'var(--text-muted)':_uv<=2?'#4caf50':_uv<=5?'#ffeb3b':_uv<=7?'#ff9800':_uv<=10?'#f44336':'#ce93d8';
  const _uvLabel=_uv==null?(_omPartial?'waiting…':'--'):_uv<=2?'Low':_uv<=5?'Moderate':_uv<=7?'High':_uv<=10?'Very High':'Extreme';
  const _uvVal=_uv!=null?_uv.toFixed(1):(_omChip||'--');
  const _flM=_hv('freezing_level_height');
  const _flFt=_flM!=null?Math.round(_flM*3.281):null;
  const _flVal=_flFt!=null?fmtAlt(_flFt):(_omChip||'--');
  return`<div class="hero-stat-cell"><div class="hero-side-label">☀️ UV Index</div><div class="hero-side-val" style="color:${_uvColor}">${_uvVal}${_taC(_uv,_hv1('uv_index'),0.5)}</div><div style="font-size:0.38em;color:${_uvColor};margin-top:1px">${_uvLabel}</div></div>`
    +`<div class="hero-stat-cell"><div class="hero-side-label">❄️ Freeze Level</div><div class="hero-side-val">${_flVal}${_taC(_hv('freezing_level_height'),_hv1('freezing_level_height'),100)}</div><div style="font-size:0.38em;color:var(--text-muted);margin-top:1px">${_flFt!=null?'MSL · ice/snow line':(_omPartial?'waiting on Open-Meteo':'')}</div></div>`;
})()}
        <div class="hero-stat-cell"><div class="hero-side-label">Spread</div><div class="hero-side-val">${_spreadOk?fmtTempDiff(tempC-dewC):'--'}</div><div style="font-size:0.42em;color:var(--text-muted);margin-top:1px;line-height:1.2">${_spreadOk?getSpreadLabel(tempC-dewC):''}</div>${(()=>{
  if(!_spreadOk)return'';
  const _spread=tempC-dewC;
  const _estB=adjustCloudBaseForUser(calcCloudBase(_spread));
  const _s0=_hIdx>=0&&hourly.temperature_2m&&hourly.dew_point_2m?hourly.temperature_2m[_hIdx]-hourly.dew_point_2m[_hIdx]:null;
  const _s1=_h1>=0&&hourly.temperature_2m&&hourly.dew_point_2m?hourly.temperature_2m[_h1]-hourly.dew_point_2m[_h1]:null;
  const _arrow=_ta(_s0,_s1,0.5);
  return`<div id="weather-spread-cb" data-spread="${_spread}" style="font-size:0.38em;color:var(--accent-cyan);margin-top:1px;line-height:1.1">Est. base ~${fmtAlt(_estB)} AGL ${_arrow}</div>`;
})()}</div>
        ${(()=>{if(!_spreadOk)return'';const spread=tempC-dewC;const windKt=c.wind_speed_10m!=null?(c.wind_speed_10m/1.852):null;const fog=getFogRisk(spread,windKt,isDay,c.cloud_cover);const stab=getStabilityLabel(spread,Math.min(100,c.relative_humidity_2m||0),tempC);const inv=detectInversion(spread,windKt,isDay,c.cloud_cover);return`<div class="hero-stat-cell"><div class="hero-side-label">🌫️ Fog Risk</div><div class="hero-side-val" style="font-size:0.85em;color:${fog.color}">${fog.level}</div><div style="font-size:0.38em;color:var(--text-muted);margin-top:1px;line-height:1.2">${fog.desc}</div></div><div class="hero-stat-cell"><div class="hero-side-label">🌡️ Stability</div><div class="hero-side-val" style="font-size:0.75em;color:${stab.color}">${stab.label}</div><div style="font-size:0.38em;color:var(--text-muted);margin-top:1px;line-height:1.2">${stab.desc}</div></div><div class="hero-stat-cell aq-cell-mount" style="display:none;cursor:pointer" onclick="aqToggle()"></div>${inv.detected?`<div class="hero-stat-cell" style="grid-column:1/-1"><div style="font-size:0.5em;color:var(--accent-orange);text-align:center;padding:2px 6px;background:rgba(255,152,0,0.1);border-radius:4px">⚠️ ${inv.text}</div></div>`:''}`})()}
      </div>
      <div class="aq-detail-mount"></div>
      <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin:6px 0 0">
        <span style="position:relative;display:inline-flex;align-items:center">${(()=>{const bm={'☀️':0,'🌤️':1,'⛅':2,'🌥️':3,'☁️':3,'🌦️':51,'🌧️':61,'⛈️':95};const bc2=bm[baro.icon]!=null?bm[baro.icon]:3;return neonWx(bc2,true,36)})()}<span style="position:absolute;bottom:-2px;right:-4px;font-size:8px;background:rgba(0,180,255,0.25);color:var(--accent-cyan);border-radius:3px;padding:0 3px;line-height:1.4;font-weight:700;letter-spacing:0.03em;border:1px solid rgba(0,229,255,0.3)">FCST</span></span>
        <span style="font-size:0.75em;font-weight:600;color:var(--text-secondary)">${baro.prediction}</span>
        <span class="baro-trend ${baro.trend}" style="font-size:0.6em;color:${baro.trend==='rising'?'var(--accent-green)':baro.trend==='falling'?'var(--accent-red)':'var(--text-muted)'};text-shadow:0 0 6px ${baro.trend==='rising'?'rgba(0,255,136,0.4)':baro.trend==='falling'?'rgba(255,51,85,0.4)':'none'}">${trendArrow} ${(()=>{const isI=S.presUnit===0;if(isI){const v=Math.abs(baro.trendMb/33.8639);return(baro.trendMb>=0?'+':'-')+(v<0.05?v.toFixed(3):v.toFixed(2))+' inHg'}return(baro.trendMb>=0?'+':'')+baro.trendMb.toFixed(1)+' mb'})()}</span>
      </div>
    </div>
    ${_staleDataLabel()}
    <div class="card" style="margin-top:8px;padding:8px" id="mini-sonar-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
        <span class="card-title m-0"><span class="icon">📡</span> Radar Sonar</span>
        <div style="display:flex;gap:4px;align-items:center">
          <button id="sonar-zoom-in" onclick="event.stopPropagation();sonarZoomIn()" style="background:none;border:1px solid var(--accent-cyan);color:var(--accent-cyan);font-size:0.7em;width:24px;height:24px;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;font-weight:700;opacity:0.8" title="Zoom in">＋</button>
          <button id="sonar-zoom-out" onclick="event.stopPropagation();sonarZoomOut()" style="background:none;border:1px solid var(--accent-cyan);color:var(--accent-cyan);font-size:0.7em;width:24px;height:24px;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;font-weight:700;opacity:0.8" title="Zoom out">ー</button>
          <button onclick="event.stopPropagation();_toggleSonarSettings()" style="background:none;border:1px solid var(--accent-cyan);color:var(--accent-cyan);font-size:0.7em;width:24px;height:24px;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;opacity:0.8" title="Dot size settings">⚙</button>
          <button onclick="event.stopPropagation();switchPage('radar')" style="background:none;border:1px solid var(--accent-cyan);color:var(--accent-cyan);font-size:0.6em;padding:3px 8px;border-radius:4px;cursor:pointer">Open Radar →</button>
        </div>
      </div>
      <div class="sonar-reading-layout">
        <div id="mini-sonar-wrap" style="width:100%;position:relative">
          <div id="mini-sonar-key-top" style="display:none;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 12px;padding:4px 5px"></div>
          <canvas id="mini-sonar-canvas" onclick="_scopeTap(event)" style="width:100%;display:block;border-radius:8px;cursor:pointer"></canvas>
          <div id="mini-sonar-key-bottom" style="display:none;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 12px;padding:4px 5px"></div>
        </div>
        <div id="mini-sonar-rc-info" style="display:none;margin-top:6px"></div>
      </div>
      <div id="mini-sonar-info" style="font-size:0.6em;color:var(--text-muted);text-align:center;margin-top:4px"></div>
    </div>
    ${order.map(k=>sections[k]||'').join('')}
    <div id="wx-tropical-section"></div>`;
  setTimeout(initPrecipTaps,0);
  setTimeout(()=>{startSonarSweep();_syncSonarZoomBtns()},50);
  // v8.24: 16-day strip (fc16.js): paint from what we have, then fetch the 16 days (hourly cache)
  setTimeout(()=>{if(typeof fc16RenderAll==='function')try{fc16RenderAll();fc16Fetch()}catch(e){}},0);
  setTimeout(()=>{if(typeof aqFetch==='function')try{aqRenderAll();aqFetch()}catch(e){}},0);   // v8.74: air quality (hourly cache)
  setTimeout(()=>{if(typeof maybeFetchOutlooks==='function')try{maybeFetchOutlooks()}catch(e){}},0);   // v8.35: SPC / WPC / HWO outlooks
  // v8.24: the Cards 48 h timeline was drawn only while the cards were being
  // assembled; a re-render (e.g. the Open-Meteo back-fill) left it missing
  // until its 10-minute refresh. Draw it after every render.
  setTimeout(()=>{if(typeof renderForecastTimeline==='function')try{renderForecastTimeline()}catch(e){}},60);
  // v8.25: when falling snow lowers the radar floor (ptype.js), redraw what reads it now
  setTimeout(()=>{try{const sf=typeof snowFloorDbz==='function'?snowFloorDbz():null;
    if(S._lastSnowFloor!==sf){S._lastSnowFloor=sf;if(typeof refreshRainClock==='function')refreshRainClock(true);if(typeof refreshHeroFromZone==='function')refreshHeroFromZone()}
    // the last radar scan read only >=25 dBZ: scan again now so falling snow shows up
    if(sf!=null&&S._lastScanMinDbz!=null&&S._lastScanMinDbz>sf&&!S._snowRescanAt&&typeof scanRadarForStorms==='function'&&!S._fullScanActive){
      S._snowRescanAt=Date.now();console.log('[Snow] radar floor '+sf+' dBZ — rescanning');scanRadarForStorms()}
    if(sf==null)S._snowRescanAt=0}catch(e){}},120);
  if(!S._skipWindRestart) startWindSim();
  _updateTropicalUI();
  if(typeof renderRainClock==='function')renderRainClock();
  if(typeof renderRainForecastBars==='function')renderRainForecastBars();
}
function _updateTropicalUI(){
  const el=document.getElementById('wx-tropical-section');
  if(!el)return;
  el.innerHTML=_renderTropicalSection();
}
function _renderTropicalHazardSection(){
  const nhc=_getFilteredSystems();
  if(!nhc||!nhc.length)return '<div id="hz-tropical"></div>';
  const nearStorms=nhc.filter(s=>s.dist!=null&&s.dist<=S._nhcProxRadius);
  if(!nearStorms.length)return '<div id="hz-tropical"></div>';
  let html=`<div id="hz-tropical" style="border-top:1px solid var(--border-subtle);padding-top:10px;margin-top:8px"><div style="font-size:0.8em;font-weight:700;color:#9333EA;margin-bottom:6px">🌀 Tropical Cyclones Nearby</div>`;
  nearStorms.forEach(s=>{
    const cat=s.category||_saffirSimpson(s.maxWind);
    const distStr=s.dist!=null?Math.round(s.dist)+' mi':'?';
    html+=`<div style="display:flex;align-items:center;gap:8px;padding:6px 8px;background:${cat.color}0a;border-left:3px solid ${cat.color};border-radius:0 6px 6px 0;margin-bottom:4px">
      <span class="text-1">🌀</span>
      <div class="flex-1"><div style="font-size:0.75em;font-weight:700;color:var(--text-primary)">${s.type} ${s.name}</div><div style="font-size:0.6em;color:${cat.color};font-weight:600">${cat.label} · ${distStr}</div></div>
      ${s.maxWind?`<div style="font-size:0.7em;font-weight:700;color:${cat.color}">${s.maxWind} mph</div>`:''}</div>`;
  });
  html+=`</div>`;
  return html;
}
// v6.84 → v6.88 "Storm Scope v2": the dial is THREE concentric instruments
// instead of one circle asked to speak clock, compass, radar range, storm
// motion and lightning all at once —
//     radar disc  →  compass bezel (N/E/S/W)  →  time bezel (the Rain Clock).
// Separating them kills the old ambiguity where a geographic label (E) sat at
// the same radius as a time label (+3h). The time bezel gets its own annulus,
// cyan inner/outer edges, a 60-tick minute ring, four applied markers carrying
// the LOCAL CLOCK TIME (offset secondary), the observed radar rain windows in
// its outer lane, and the hourly FORECAST as a dashed hairline on its inner
// edge — the same outer=observed / inner=forecast split the classic Rain Clock
// card has always used.
// Everything reads the SAME projection the Rain Clock card renders
// (S._rainClockData: dynamic span, rain windows with peak dBZ, per-minute
// forecast dBZ), so the two instruments can never disagree.
// Angles: top = now, clockwise = forward in time, full circle = the span.
// Canvas-only + cached data → no DOM churn, negligible per-frame cost.
function _fmtRingOffset(min){
  min=Math.round(min);
  if(min<60)return '+'+min+'m';
  const h=Math.floor(min/60),r=min%60;
  return '+'+h+'h'+(r?String(r).padStart(2,'0'):'');
}
function _ringDbzColor(dbz){
  // v8.12: the radar colours from Settings, like every other dBZ colour
  if(typeof dbzHex==='function')return dbzHex(Math.max(20,Number(dbz)||0));
  if(dbz>=55)return '#f87171';
  if(dbz>=45)return '#fb923c';
  if(dbz>=35)return '#facc15';
  return '#4ade80';
}
// v6.88: one place that decides where every ring lives, so the bezels, the
// compass and the radar disc can never drift apart. Ring off → the classic
// plain sonar disc with its compass letters just outside the rim.
function _scopeGeom(size,ring){
  const R=size/2;
  if(!ring){const maxR=R-20;return{ring:false,maxR:maxR,cmpR:maxR+12}}
  const BEZ_OUT=R-3;
  const BEZ_W=Math.max(20,Math.min(30,size*0.088));
  const BEZ_IN=BEZ_OUT-BEZ_W;
  const ARC_W=Math.max(7,BEZ_W*0.37);
  const ARC_R=BEZ_OUT-ARC_W/2-1.5;
  const TICK_OUT=BEZ_OUT-ARC_W-3;
  const LAB_R=BEZ_IN+Math.max(9,BEZ_W*0.33);
  const GAP=Math.max(6,size*0.021);
  const FC_R=BEZ_IN-GAP/2;
  const CMP_OUT=BEZ_IN-GAP;
  const CMP_W=Math.max(12,size*0.044);
  const CMP_IN=CMP_OUT-CMP_W;
  return{ring:true,maxR:CMP_IN-2,BEZ_OUT:BEZ_OUT,BEZ_IN:BEZ_IN,BEZ_W:BEZ_W,
    ARC_R:ARC_R,ARC_W:ARC_W,TICK_OUT:TICK_OUT,LAB_R:LAB_R,FC_R:FC_R,
    CMP_OUT:CMP_OUT,CMP_IN:CMP_IN,cmpR:(CMP_OUT+CMP_IN)/2};
}
// An "applied marker" on the time bezel: a small plate with the wall-clock time
// on top and its offset (or NOW / 💧 RAIN) underneath. Width is measured, not
// assumed, so 12-hour strings like "1:38 PM" don't overflow the plate.
function _scopeMarkerBounds(ctx,x,y,txt,sub,size,measured=null){
  const f1=Math.max(9,size*0.029),f2=Math.max(7,size*0.022);
  let w=measured?.w,h=measured?.h;
  if(!measured){
    ctx.save();
    ctx.font=`bold ${f1}px Inter,sans-serif`;
    const w1=ctx.measureText(txt).width;
    ctx.font=`${f2}px Inter,sans-serif`;
    const w2=ctx.measureText(sub).width;
    ctx.restore();
    w=Math.max(w1,w2)+10;h=f1+f2+7;
  }
  // Keep 12-hour labels inside the canvas at the east/west positions.
  x=Math.max(w/2+2,Math.min(size-w/2-2,x));
  y=Math.max(h/2+2,Math.min(size-h/2-2,y));
  return{x,y,left:x-w/2,top:y-h/2,w,h,f1,f2};
}
function _scopeRainMarkerLayout(ctx,cx,cy,r,a,txt,size,occupied){
  let best=null;
  const measured=_scopeMarkerBounds(ctx,0,0,txt,'💧 RAIN',size);
  // Search nearby radial/tangential positions using measured boxes, not an
  // angular threshold: a 12-hour clock string is wider than a 24-hour one.
  for(let inward=0;inward<=Math.min(96,r*0.55);inward+=8){
    for(let slide=-64;slide<=64;slide+=8){
      const x=cx+Math.cos(a)*(r-inward)-Math.sin(a)*slide;
      const y=cy+Math.sin(a)*(r-inward)+Math.cos(a)*slide;
      const box=_scopeMarkerBounds(ctx,x,y,txt,'💧 RAIN',size,measured);
      if(occupied.some(b=>box.left<b.left+b.w+5&&box.left+box.w>b.left-5
        &&box.top<b.top+b.h+5&&box.top+box.h>b.top-5))continue;
      const score=(box.x-(cx+Math.cos(a)*r))**2+(box.y-(cy+Math.sin(a)*r))**2;
      if(!best||score<best.score)best={...box,score};
    }
  }
  return best;
}
function _scopeMarker(ctx,x,y,txt,sub,kind,size){
  const box=_scopeMarkerBounds(ctx,x,y,txt,sub,size);
  const {f1,f2,w:pw,h:ph,left:px,top:py}=box,rr=4;
  x=box.x;y=box.y;
  ctx.save();
  ctx.shadowBlur=0;
  ctx.beginPath();
  ctx.moveTo(px+rr,py);ctx.arcTo(px+pw,py,px+pw,py+ph,rr);ctx.arcTo(px+pw,py+ph,px,py+ph,rr);
  ctx.arcTo(px,py+ph,px,py,rr);ctx.arcTo(px,py,px+pw,py,rr);ctx.closePath();
  ctx.fillStyle='rgba(10,16,26,0.94)';ctx.fill();
  ctx.strokeStyle=kind==='now'?'rgba(251,191,36,0.5)':kind==='rain'?'rgba(255,255,255,0.55)':'rgba(0,220,255,0.16)';
  ctx.lineWidth=kind==='rain'?1.2:1;ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font=`bold ${f1}px Inter,sans-serif`;
  ctx.fillStyle=kind==='now'?'#fbbf24':kind==='rain'?'#ffffff':'rgba(226,240,255,0.94)';
  ctx.fillText(txt,x,y-f2*0.55);
  ctx.font=`${f2}px Inter,sans-serif`;
  ctx.fillStyle=kind==='now'?'rgba(251,191,36,0.85)':kind==='rain'?'rgba(226,240,255,0.85)':'rgba(125,150,175,0.95)';
  ctx.fillText(sub,x,y+f1*0.55);
  ctx.restore();
  return box;
}
function _drawScopeBezel(ctx,cx,cy,G,size){
  const rcd=S._rainClockData;
  const span=(rcd&&rcd.span)?rcd.span:720;
  const angOf=(m)=>((m/span)*2*Math.PI-Math.PI/2);
  const now=Date.now();
  const _clock=(off)=>(typeof fmtClock==='function')?fmtClock(new Date(now+off*60000)):_fmtRingOffset(off);
  ctx.save();
  // the annulus itself + its cyan edges — this is what makes the eye read the
  // bezel as a separate instrument layer rather than a decorative rim
  ctx.beginPath();ctx.arc(cx,cy,(G.BEZ_OUT+G.BEZ_IN)/2,0,Math.PI*2);
  ctx.strokeStyle='#111a28';ctx.lineWidth=G.BEZ_W;ctx.stroke();
  ctx.beginPath();ctx.arc(cx,cy,G.BEZ_OUT,0,Math.PI*2);
  ctx.strokeStyle='rgba(0,220,255,0.30)';ctx.lineWidth=1.2;ctx.stroke();
  ctx.beginPath();ctx.arc(cx,cy,G.BEZ_IN,0,Math.PI*2);
  ctx.strokeStyle='rgba(0,220,255,0.22)';ctx.lineWidth=1;ctx.stroke();
  // 60-tick minute ring, major every 5th — the classic Rain Clock's tick language
  const minL=Math.max(3,size*0.012),majL=Math.max(6,size*0.026);
  for(let i=0;i<60;i++){
    const a=(i/60)*2*Math.PI-Math.PI/2,major=(i%5===0);
    const r1=G.TICK_OUT-(major?majL:minL);
    ctx.beginPath();
    ctx.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);
    ctx.lineTo(cx+Math.cos(a)*G.TICK_OUT,cy+Math.sin(a)*G.TICK_OUT);
    ctx.strokeStyle=major?'rgba(159,179,200,0.75)':'rgba(120,140,165,0.34)';
    ctx.lineWidth=major?1.7:1;ctx.stroke();
  }
  // INNER hairline: the hourly FORECAST, dashed, coloured by peak dBZ — the same
  // data (and the same outer=observed / inner=forecast split) as the Rain Clock
  // card's inner ring, so forecast rain shows on the scope too instead of only
  // whatever live radar can already see.
  if(rcd&&rcd.ready&&rcd.fcReady&&rcd.fcMinutes){
    const fm=rcd.fcMinutes;
    ctx.save();
    ctx.setLineDash([4,3]);ctx.lineWidth=Math.max(2.5,size*0.009);ctx.globalAlpha=0.55;
    const flush=(a,b)=>{
      let peak=0;for(let t=a;t<=b;t++)if(fm[t]>peak)peak=fm[t];
      ctx.beginPath();ctx.arc(cx,cy,G.FC_R,angOf(a),angOf(Math.min(span,b+1)));
      ctx.strokeStyle=_ringDbzColor(peak);ctx.stroke();
    };
    let run=null;
    for(let m=0;m<=span;m++){
      if(fm[m]>0){if(run==null)run=m}
      else if(run!=null){flush(run,m-1);run=null}
    }
    if(run!=null)flush(run,span);
    ctx.restore();
  }
  // OUTER lane: observed radar rain, minute by minute (v8.12). Each minute is
  // its own small segment in the app's radar colours, the same as the Rain
  // card's radar strip, so intensity changes show along the ring instead of one
  // flat arc per window. Segments are grouped by colour so each colour is one
  // stroke (cheap, and the glow stays soft).
  if(rcd&&rcd.ready&&Array.isArray(rcd.minutes)&&rcd.minutes.some(v=>v>=20)){
    ctx.save();ctx.lineCap='butt';
    const mins=rcd.minutes,byCol=new Map();
    const step=span>180?2:1;                       // 6 h dial: 2-minute segments
    for(let m=0;m<span;m+=step){
      let v=0;for(let k=m;k<m+step&&k<=span;k++)v=Math.max(v,Number(mins[k])||0);
      if(v<20)continue;
      const col=(typeof dbzHex==='function')?dbzHex(v):_ringDbzColor(v);
      if(!byCol.has(col))byCol.set(col,[]);
      byCol.get(col).push(m);
    }
    const gap=(angOf(step)-angOf(0))*0.22;
    for(const [col,list] of byCol){
      ctx.shadowColor=col;ctx.shadowBlur=5;
      ctx.beginPath();
      for(const m of list){const a0=angOf(m)+gap/2,a1=angOf(Math.min(span,m+step))-gap/2;ctx.moveTo(cx+Math.cos(a0)*G.ARC_R,cy+Math.sin(a0)*G.ARC_R);ctx.arc(cx,cy,G.ARC_R,a0,a1)}
      ctx.strokeStyle=col;ctx.lineWidth=G.ARC_W;ctx.stroke();
    }
    ctx.restore();
  }
  // four applied markers — wall-clock time primary, offset secondary
  const markerBoxes=[];
  for(let q=0;q<4;q++){
    const m=span*q/4,a=angOf(m);
    markerBoxes.push(_scopeMarker(ctx,cx+Math.cos(a)*G.LAB_R,cy+Math.sin(a)*G.LAB_R,
      _clock(m),q===0?'NOW':_fmtRingOffset(m),q===0?'now':null,size));
  }
  // NOW hand
  ctx.fillStyle='#fbbf24';
  ctx.beginPath();
  ctx.moveTo(cx,cy-G.BEZ_OUT+9);
  ctx.lineTo(cx-6,cy-G.BEZ_OUT-2);
  ctx.lineTo(cx+6,cy-G.BEZ_OUT-2);
  ctx.closePath();ctx.fill();
  // first-rain marker — the one mark that makes the whole bezel legible at a
  // glance. Its label moves to free space; its tick always stays at the ETA.
  const w0=(rcd&&rcd.ready&&rcd.windows&&rcd.windows.length)?rcd.windows[0]:null;
  if(w0&&w0.startMin>0.5){
    const a=angOf(w0.startMin);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx+Math.cos(a)*(G.ARC_R-G.ARC_W/2-4),cy+Math.sin(a)*(G.ARC_R-G.ARC_W/2-4));
    ctx.lineTo(cx+Math.cos(a)*(G.ARC_R+G.ARC_W/2+4),cy+Math.sin(a)*(G.ARC_R+G.ARC_W/2+4));
    ctx.strokeStyle='#fff';ctx.lineWidth=2.4;ctx.stroke();
    const rainTime=_clock(w0.startMin);
    const pos=_scopeRainMarkerLayout(ctx,cx,cy,G.LAB_R,a,rainTime,size,markerBoxes);
    if(pos){
      const tickX=cx+Math.cos(a)*G.ARC_R,tickY=cy+Math.sin(a)*G.ARC_R;
      ctx.beginPath();ctx.moveTo(tickX,tickY);ctx.lineTo(pos.x,pos.y);
      ctx.strokeStyle='rgba(226,240,255,0.7)';ctx.lineWidth=1;ctx.stroke();
      _scopeMarker(ctx,pos.x,pos.y,rainTime,'💧 RAIN','rain',size);
    }
    ctx.restore();
  }
  ctx.restore();
  return markerBoxes;
}
// v6.88: the compass gets its own thin bezel immediately outside the radar
// disc, so geographic labels and time labels never share a radius again.
function _drawScopeCompass(ctx,cx,cy,G,size){
  ctx.save();
  ctx.beginPath();ctx.arc(cx,cy,G.cmpR,0,Math.PI*2);
  ctx.strokeStyle='rgba(0,150,190,0.10)';ctx.lineWidth=G.CMP_OUT-G.CMP_IN;ctx.stroke();
  ctx.beginPath();ctx.arc(cx,cy,G.CMP_OUT,0,Math.PI*2);
  ctx.strokeStyle='rgba(0,220,255,0.16)';ctx.lineWidth=1;ctx.stroke();
  for(let d=0;d<360;d+=15){
    if(d%90===0)continue;
    const a=(d-90)*Math.PI/180,inter=(d%45===0);
    const r1=G.CMP_IN+(inter?2:5);
    ctx.beginPath();
    ctx.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);
    ctx.lineTo(cx+Math.cos(a)*G.CMP_OUT,cy+Math.sin(a)*G.CMP_OUT);
    ctx.strokeStyle=inter?'rgba(0,220,255,0.32)':'rgba(0,220,255,0.16)';
    ctx.lineWidth=1;ctx.stroke();
  }
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font=`bold ${Math.max(9,size*0.032)}px Inter,sans-serif`;
  ctx.shadowColor='rgba(0,0,0,0.9)';ctx.shadowBlur=4;
  const lr=G.CMP_IN-Math.max(8,size*0.028);
  for(const [l,deg] of [['N',0],['E',90],['S',180],['W',270]]){
    const a=(deg-90)*Math.PI/180;
    ctx.fillStyle=l==='N'?'rgba(0,240,255,0.95)':'rgba(0,220,255,0.62)';
    ctx.fillText(l,cx+Math.cos(a)*lr,cy+Math.sin(a)*lr);
  }
  ctx.restore();
}
// v7.64: a custom Background colour paints the whole sonar card, so the area
// around the dial matches the dial face
function _applySonarCardColor(){
  const c=document.getElementById('mini-sonar-card');if(!c)return;
  const v=(typeof _sonarCfg==='object'&&_sonarCfg.colFace)||'';
  if(c.dataset.bg!==v){c.style.background=v;c.dataset.bg=v}
}
function _passDistance(mi){
  return S.radarMetric?Math.round(mi*1.609344)+' km':Math.round(mi)+' mi';
}
function _dirWithDegrees(deg,fallback=''){
  if(deg==null||deg===''||!Number.isFinite(Number(deg)))return fallback;
  const n=((Number(deg)%360)+360)%360;
  const rounded=Math.round(n)%360;
  return `${degToDir(rounded)} (${rounded}°)`;
}
function _scopeNormalizeDir(deg){
  if(deg==null||deg===''||!Number.isFinite(Number(deg)))return null;
  return ((Number(deg)%360)+360)%360;
}
function _scopeReciprocalDir(deg){
  const n=_scopeNormalizeDir(deg);
  return n==null?null:(n+180)%360;
}
function _scopeEscapeHtml(value){
  return String(value==null?'':value).replace(/[&<>"']/g,ch=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[ch]);
}
// v7.90: say WHY a motion corner has no value instead of a row of dashes
// (owner's ask). Nothing missing here is an error unless the winds failed.
// v7.95: the nearest station's measured wind, if it is recent and for here
// v8.11: "Gusts 37 mph" under the surface speed, when gusts beat the steady wind
function _scopeGustLine(item,mph){
  if(!item||item.lbl!=='surface'||item.calm)return '';
  const g=Number(item.gustMph);
  if(!Number.isFinite(g)||!(g>=(Number(mph)||0)+3))return '';
  const t=S.radarMetric?Math.round(g*1.60934)+' km/h':Math.round(g)+' mph';
  return `<div data-surface-gust style="color:${item.col};font-size:11px;font-weight:700;opacity:.9">Gusts ${_scopeEscapeHtml(t)}</div>`;
}
function _scopeSurfaceObs(){
  const o=typeof S!=='undefined'?S._sfcObs:null;
  if(!o||!Number.isFinite(o.kmh)||Date.now()-o.at>90*60000)return null;
  if(o.lat!=null&&(Math.abs(o.lat-S.lat)>0.05||Math.abs(o.lon-S.lon)>0.05))return null;
  return o;
}
function _scopeMissingReason(item){
  const winds=(typeof S!=='undefined'&&S._aloftData&&S._aloftData.length)
    ?null:((typeof S!=='undefined'&&S._aloftLastErr)?'Winds unavailable':'Waiting for winds');
  if(item&&item.lbl==='line'){
    if(typeof _lineRainInRange==='function'&&!_lineRainInRange())return 'No rain in range';
    if(S._falseEcho&&S._falseEcho.line)return 'No clear rain to measure';   // v8.67
    // v8.00: radar could not measure it (no wind-based guess is shown)
    const lmState=typeof _LM!=='undefined'?_LM:null;
    if(lmState&&(lmState.fRunning||!lmState.fLastAt))return 'Measuring…';
    return 'Too little rain to measure';
  }
  return winds||'Not reported';
}
function _scopeMotionProvenance(items){
  const has=lbl=>items.some(item=>item.lbl===lbl||((lbl==='cells')&&['storm','hybrid'].includes(item.lbl)));
  const info=S._aloftProviderInfo||{};
  const provider=String(info.label||info.provider||'winds-aloft profile').replace(/\s*[·(].*$/,'');
  const age=info.fetchedAt?Math.max(0,Date.now()-Number(info.fetchedAt)):null;
  const ageText=age==null?'':` · ${age<60000?'under 1m':age<3600000?Math.floor(age/60000)+'m':Math.floor(age/3600000)+'h'} old`;
  const profile=provider+ageText;
  const notes=[];
  const cells=items.find(item=>item.lbl==='cells'||item.lbl==='storm'||item.lbl==='hybrid');
  if(cells){
    if(cells.source==='frames'){
      notes.push('CELLS: radar-frame motion'+(cells.confidence>0?' · '+Math.round(cells.confidence*100)+'% radar confidence':' · insufficient frame-correlation evidence'));
    }else if(cells.source==='observed'||cells.source==='storm'){
      notes.push('CELLS: radar-tracked cells'+(cells.confidence>0?' · '+Math.round(cells.confidence*100)+'% track confidence':''));
    }else if(cells.source==='hybrid'){
      notes.push('CELLS: winds aloft + radar tracks · '+Math.round((cells.confidence||0)*100)+'% radar blend weight');
    }else{
      notes.push('CELLS: winds-aloft steering · '+profile+' · radar motion unavailable: '+(cells.evidenceReason||'no matched cell-track evidence'));
    }
  }
  const line=items.find(item=>item.lbl==='line');
  if(line){
    const cvl=typeof lineMotionBest==='function'?lineMotionBest():null;
    notes.push(cvl&&typeof lineSourceText==='function'?lineSourceText(cvl,'note')
      :line.source==='radar'?'LINE: radar echo-field motion'
      :line.source==='corfidi'?'LINE: Corfidi estimate · same winds-aloft profile':'LINE: motion source unavailable');
  }
  const upper=items.find(item=>item.lbl==='upper');
  if(upper){
    const level=Array.isArray(S._aloftData)&&S._aloftData.length?S._aloftData[S._aloftData.length-1].p:null;
    notes.push('UPPER: '+(level!=null?level+' hPa':'upper-level')+' wind · same '+profile);
  }
  const surfaceItem=items.find(item=>item.lbl==='surface');
  if(surfaceItem){
    if(surfaceItem.obs){
      const ob=_scopeSurfaceObs();
      const age=ob?Math.max(0,Math.round((Date.now()-ob.at)/60000)):null;
      notes.push('SURFACE: measured at '+surfaceItem.obs+(age!=null?' · fetched '+(age<1?'under 1m':age+'m')+' ago':''));
    }else{
      const surface=Array.isArray(S._aloftData)?S._aloftData.find(item=>item.isSfc):null;
      notes.push('SURFACE: model '+(surface&&surface.p?'surface-level':'10 m')+' wind (no station within 30 mi) · same '+profile);
    }
  }
  const sharedProfileUses=(cells&&['aloft','hybrid'].includes(cells.source)?1:0)
    +(line&&(line.source==='corfidi'||line.source==='radar-wind')?1:0)+(upper?1:0)+(surfaceItem&&!surfaceItem.obs?1:0);
  if(sharedProfileUses>1)notes.push('Input overlap: these estimates share the winds-aloft profile; agreement is not independent confirmation.');
  return notes;
}
function _renderScopeKeyBands(items,place){
  const wrap=document.getElementById('mini-sonar-wrap');
  const top=wrap&&wrap.querySelector('#mini-sonar-key-top');
  const bottom=wrap&&wrap.querySelector('#mini-sonar-key-bottom');
  if(!top||!bottom)return;
  const show=place!=='off'&&place!=='dial';
  const bands=[top,bottom];
  if(!show){
    for(const band of bands)if(band.style.display!=='none')band.style.display='none';
    return;
  }
  const slots={cells:0,storm:0,hybrid:0,line:1,upper:2,surface:3};
  const bySlot=[[],[]];
  for(const item of items){
    const slot=slots[item.lbl];
    if(slot==null)continue;
    const mph=Number(item.mph),hasSpeed=item.mph!=null&&Number.isFinite(mph);
    const speed=!hasSpeed?'—':item.calm?'Calm':S.radarMetric
      ?Math.round(mph*1.60934)+' km/h':Math.round(mph)+' mph';
    const to=item.dir==null?'—':_dirWithDegrees(item.dir);
    const from=item.from==null
      ?(item.dir==null?'—':_dirWithDegrees(_scopeReciprocalDir(item.dir)))
      :_dirWithDegrees(item.from);
    const arrow=item.dir==null?'':`<svg aria-hidden="true" viewBox="0 0 12 12" style="width:12px;height:12px;flex:none;transform:rotate(${_scopeNormalizeDir(item.dir)}deg);color:${item.col}"><path d="M6 11V2M2.8 5.2 6 2l3.2 3.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const right=slot%2===1;
    bySlot[slot<2?0:1].push({slot,html:`<div data-motion="${slot===0?'cells':item.lbl}" style="grid-column:${slot%2+1};min-width:0;text-align:${right?'right':'left'};border-${right?'right':'left'}:2px solid ${item.col};padding-${right?'right':'left'}:6px;line-height:1.22">
      <div style="display:flex;align-items:center;justify-content:${right?'flex-end':'flex-start'};gap:4px;color:${item.col};font-size:10.5px;font-weight:800;letter-spacing:.035em">${_scopeEscapeHtml(item.lbl==='cells'||item.lbl==='storm'||item.lbl==='hybrid'?'CELLS':item.lbl.toUpperCase())}${arrow}</div>
      ${hasSpeed
        ?`<div style="color:${item.col};font-size:15px;font-weight:750;line-height:1.2">${_scopeEscapeHtml(speed)}</div>${_scopeGustLine(item,mph)}
      ${item.calm?'':`<div style="color:#abc8dd;font-size:10px;font-weight:550">To: ${_scopeEscapeHtml(to)}</div>
      <div style="color:#8fa9bd;font-size:10px;font-weight:550">From: ${_scopeEscapeHtml(from)}</div>`}${(item.lbl==='line'||item.lbl==='cells')&&item.srcText?`<div data-line-src style="color:#6f8aa0;font-size:9.5px;font-weight:600">${_scopeEscapeHtml(item.srcText)}</div>`:''}${item.lbl==='surface'
        ?`<div data-surface-src style="color:#6f8aa0;font-size:9.5px;font-weight:600">${item.obs?'Measured · '+_scopeEscapeHtml(item.obs)+(item.obsMi!=null&&item.obsMi>=2?' · '+_scopeEscapeHtml(S.radarMetric?Math.round(item.obsMi*1.609)+' km':Math.round(item.obsMi)+' mi'):''):'Model estimate'}</div>`:''}`
        :`<div data-motion-reason style="color:#abc8dd;font-size:11.5px;font-weight:650;line-height:1.3;margin-top:2px">${_scopeEscapeHtml(_scopeMissingReason(item))}</div>`}
    </div>`});
  }
  for(let i=0;i<bands.length;i++){
    const band=bands[i],content=bySlot[i].sort((a,b)=>a.slot-b.slot).map(x=>x.html).join('');
    const display=content?'grid':'none';
    if(band.style.display!==display)band.style.display=display;
    if(band.dataset.keyHtml!==content){
      band.dataset.keyHtml=content;
      band.innerHTML=content;
    }
  }
}
function _drawBandPass(ctx,pass,cx,cy,maxR,viewR){
  const miles=pass.distanceMi??pass.mi;
  if(miles>viewR||!Number.isFinite(pass.bearing))return;
  const angle=(pass.bearing-90)*Math.PI/180;
  const x=cx+Math.cos(angle)*maxR*miles/viewR;
  const y=cy+Math.sin(angle)*maxR*miles/viewR;
  const label='Projected rain pass: '+_passDistance(miles)+' '+_dirWithDegrees(pass.bearing,pass.dir);
  ctx.save();
  ctx.font='bold '+Math.max(11,Math.round(cx*0.059))+'px Inter,sans-serif';
  const width=ctx.measureText(label).width+10;
  const left=Math.max(3,Math.min(2*cx-width-3,x-width/2));
  const top=y>cy?y-32:y+13;
  ctx.fillStyle='#a78bfa';
  ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#a78bfa';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,top>y?top:top+19);ctx.stroke();
  ctx.fillStyle='#101322';ctx.fillRect(left,top,width,19);
  ctx.fillStyle='#dbcfff';ctx.textAlign='left';ctx.textBaseline='middle';
  ctx.fillText(label,left+5,top+10);
  ctx.restore();
}
function _scopeTap(event){
  const canvas=event.currentTarget,rect=canvas.getBoundingClientRect();
  const scale=canvas.clientWidth/rect.width;
  const x=(event.clientX-rect.left)*scale,y=(event.clientY-rect.top)*scale;
  let nearest=null,bestDistance=18;
  for(const cell of canvas._cellPassTargets||[]){
    const distance=Math.hypot(x-cell.x,y-cell.y);
    if(distance<=bestDistance){nearest=cell;bestDistance=distance}
  }
  if(nearest){toast('Cell passes '+_passDistance(nearest.mi)+' '+nearest.dir,4000);return}
  _scopeToggleText();
}
function drawMiniSonar(){
  const canvas=document.getElementById('mini-sonar-canvas');
  if(!canvas||!S.lat)return;
  _applySonarCardColor();
  const wrap=document.getElementById('mini-sonar-wrap');
  if(!wrap)return;
  const dpr=window.devicePixelRatio||1;
  // v8.20: Station full screen (landscape) sets the radar's own width when the
  // motion readouts sit in columns beside it inside the same wrap
  const size=wrap._stnCanvasW||wrap.clientWidth;
  if(size<10)return;
  canvas.width=size*dpr;canvas.height=size*dpr;
  canvas.style.width=size+'px';canvas.style.height=size+'px';
  const ctx=canvas.getContext('2d');
  ctx.scale(dpr,dpr);
  // v6.84: "Storm Scope" — the Rain Clock's time dial wraps AROUND the sonar
  // rim (user idea: space in the center, time on the edge, one instrument).
  // When the ring is on, the radar disc gives up 24px of radius for the band.
  const _tr=_sonarCfg.showTimeRing!==false;
  const cx=size/2,cy=size/2;
  const _G=_scopeGeom(size,_tr);
  const maxR=_G.maxR;
  ctx.fillStyle=_sonarCfg.colFace||'#0a0e14';
  ctx.beginPath();ctx.arc(cx,cy,_tr?size/2:maxR+10,0,Math.PI*2);ctx.fill();
  const scanR=S.scanRadius||80;
  const viewR=_sonarZoomMi;
  canvas._cellPassTargets=[];
  let _scopeKeyNotes=[];
  if(_tr){
    // radar disc sits a shade darker than the bezels so the three layers read
    // as three instruments rather than one flat circle
    ctx.beginPath();ctx.arc(cx,cy,maxR,0,Math.PI*2);ctx.fillStyle=_sonarCfg.colDisc||'#070b12';ctx.fill();
    _drawScopeBezel(ctx,cx,cy,_G,size);
    _drawScopeCompass(ctx,cx,cy,_G,size);
  }
  // v7.53: state / county / country lines, under everything else on the dial
  if(typeof drawSonarBorders==='function'){try{drawSonarBorders(ctx,cx,cy,maxR,viewR)}catch(e){}}
  if(typeof drawSonarIsobars==='function'){try{drawSonarIsobars(ctx,cx,cy,maxR,viewR)}catch(e){console.log('isobars',e.message)}}
  // 👀 watch sector — the same steering-reciprocal hint the Rain Clock footer
  // prints ("Keep an eye to the NNW"), drawn as an actual sector on the dial.
  // v6.90: only the SHADING lands here. On a busy dial the echoes were painting
  // straight over the eyes — the cone peeking out from behind the storms is the
  // charm, the eyes being buried is not — so the label is deferred to the very
  // end of the frame (see _watchLbl below) and drawn on top of everything.
  let _watchLbl=null,_keyRect=null;   // v7.55: (unused while the key lives in the corners)
  const _occ=[];                       // v7.63: where the rain is drawn, for isobar labels
  if(_sonarCfg.showWatchWedge!==false&&typeof watchDirHint==='function'){
    // v7.33: draw from the SAME steering the Watch tile prints. This is the
    // bug the owner hit under the Kaua'i hurricane: tile populated, wedge absent.
    const _wh=watchDirHint((typeof steeringNow==='function')?steeringNow():S.stormMovement);
    if(_wh){
      const a0=(_wh.fromDeg-15-90)*Math.PI/180,a1=(_wh.fromDeg+15-90)*Math.PI/180;
      ctx.save();
      const outer0=(_wh.fromDeg-70-90)*Math.PI/180,outer1=(_wh.fromDeg+70-90)*Math.PI/180;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,maxR,outer0,outer1);ctx.closePath();
      ctx.fillStyle='rgba(0,210,225,0.055)';ctx.fill();
      ctx.setLineDash([5,5]);ctx.strokeStyle='rgba(0,210,225,0.38)';ctx.lineWidth=1;ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,maxR,a0,a1);ctx.closePath();
      ctx.fillStyle='rgba(255,196,0,0.07)';ctx.fill();
      ctx.setLineDash([4,4]);ctx.strokeStyle='rgba(255,196,0,0.30)';ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a0)*maxR,cy+Math.sin(a0)*maxR);ctx.stroke();
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a1)*maxR,cy+Math.sin(a1)*maxR);ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      _watchLbl={am:(_wh.fromDeg-90)*Math.PI/180,er:maxR*0.82,from:_wh.from};
    }
  }
  let zoneCount=0,maxDbz=0;
  let allLightningDots=[];
  if(S._rawScanPts&&S._rawScanPts.length){
    const useRaw=viewR<=40;
    const dots=[];
    if(useRaw){
      const src=S._sonarClusteredPts&&S._sonarClusteredPts.length?S._sonarClusteredPts:S._rawScanPts;
      for(const p of src){
        const distMi=haversine(S.lat,S.lon,p.lat,p.lng);
        if(distMi>viewR)continue;
        const bear=(bearingDeg(S.lat,S.lon,p.lat,p.lng)+360)%360;
        const aMid=(bear-90)*Math.PI/180;
        const rMid=maxR*(distMi/viewR);
        if(rMid<=0)continue;
        dots.push({x:cx+Math.cos(aMid)*rMid,y:cy+Math.sin(aMid)*rMid,dbz:p.dbz,dist:rMid,angDeg:bear,count:p.count||1});
        if(p.dbz>maxDbz)maxDbz=p.dbz;
        zoneCount++;
      }
    }else{
      const cells=hexGridBin(S._rawScanPts,S.lat,S.lon,scanR);
      for(const[k,c]of cells){
        if(c.dist>viewR)continue;
        const aMid=(c.bearing-90)*Math.PI/180;
        const rMid=maxR*(c.dist/viewR);
        if(rMid<=0)continue;
        dots.push({x:cx+Math.cos(aMid)*rMid,y:cy+Math.sin(aMid)*rMid,dbz:c.maxDbz,dist:rMid,angDeg:c.bearing});
        if(c.maxDbz>maxDbz)maxDbz=c.maxDbz;
        zoneCount++;
      }
    }
    dots.sort((a,b)=>a.dbz-b.dbz);
    const sweepDeg=S._sonarSweepAngle||0;
    const totalSwept=S._sonarTotalSwept||0;
    const zoomScale=80/viewR;
    const minDot=Math.max(2.5,size*0.012)*Math.min(zoomScale,6),maxDot=Math.max(6,size*0.028)*Math.min(zoomScale,6);
    const rawDotR=useRaw?Math.max(2,size*0.007)*Math.min(zoomScale,3):0;
    const cfg=_sonarCfg;
    const sweepDps=cfg.sweepSpeed;
    const holdDegs=cfg.fadeDur*sweepDps;
    const fadeDegs=(cfg.fadeDur+1)*sweepDps;
    const totalDegs=holdDegs+fadeDegs;
    const opacMul=cfg.dotOpacity/100;
    const dbzFloor=cfg.dbzFloor;
    const isAlwaysOn=cfg.alwaysOn;
    const glowMul=cfg.glowInt;
    allLightningDots=[];
    for(const d of dots){
      if(d.dbz<dbzFloor)continue;
      if(d.dbz>=48&&cfg.showLightning&&!(typeof ltgLive==='function'&&ltgLive()))allLightningDots.push(d);
      const frac=Math.min(1,d.dist/maxR);
      const dbzCls=_dbzEntry(d.dbz).cls;
      const dbzSc=_getDbzScale(dbzCls);
      const cntSc=useRaw?Math.min(1.8,1+Math.log2(d.count||1)*0.15):1;
      const dotR=(useRaw?rawDotR*(0.8+0.4*frac):(minDot+(maxDot-minDot)*frac))*dbzSc*cntSc;
      const hex=dbzHex(d.dbz);
      _occ.push({x:d.x,y:d.y,r:dotR+1});   // every echo, swept or not, is occupied space
      let sweepAlpha=1;
      if(!isAlwaysOn){
        const dotAng=((d.angDeg-90)%360+360)%360;
        let angDiff=((sweepDeg-dotAng)%360+360)%360;
        const hasBeenSwept=totalSwept>=360||angDiff<totalSwept;
        if(!hasBeenSwept){
          ctx.beginPath();ctx.arc(d.x,d.y,dotR,0,Math.PI*2);
          ctx.fillStyle='rgba(20,25,35,0.5)';ctx.fill();
          continue;
        }
        if(angDiff<holdDegs){sweepAlpha=1}
        else if(angDiff<totalDegs){sweepAlpha=Math.max(0.06,1-(angDiff-holdDegs)/fadeDegs)}
        else{sweepAlpha=0.06}
      }
      const baseA=Math.min(0.95,0.4+d.dbz/60)*opacMul;
      const alpha=baseA*sweepAlpha;
      ctx.beginPath();ctx.arc(d.x,d.y,dotR,0,Math.PI*2);
      ctx.fillStyle=hexToRgba(hex,alpha);ctx.fill();
      if(d.dbz>=40&&sweepAlpha>0.15&&glowMul>0){
        ctx.save();ctx.shadowColor=hex;ctx.shadowBlur=dotR*3*glowMul;
        ctx.beginPath();ctx.arc(d.x,d.y,dotR*0.8,0,Math.PI*2);
        ctx.fillStyle=hexToRgba(hex,alpha*0.7);ctx.fill();
        ctx.restore();
        if(sweepAlpha>0.5&&glowMul>=1){
          ctx.beginPath();ctx.arc(d.x,d.y,dotR*(1+0.6*glowMul),0,Math.PI*2);
          ctx.strokeStyle=hexToRgba(hex,sweepAlpha*0.3);ctx.lineWidth=1;ctx.stroke();
        }
      }
    }
    const hookStorms=(S.storms||[]).filter(s=>s._rotation&&s.distance<=viewR);
    if(hookStorms.length){
      ctx.save();
      ctx.font=`${Math.max(14,size*0.05)}px sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.shadowColor='rgba(255,23,68,0.9)';ctx.shadowBlur=10;
      for(const hs of hookStorms){
        const distMi=hs.distance;
        const bear=(bearingDeg(S.lat,S.lon,hs.lat,hs.lng)+360)%360;
        const aMid=(bear-90)*Math.PI/180;
        const rMid=maxR*(distMi/viewR);
        const hx=cx+Math.cos(aMid)*rMid,hy=cy+Math.sin(aMid)*rMid;
        ctx.fillStyle='rgba(255,23,68,0.9)';ctx.fillText('🌪️',hx,hy-Math.max(8,size*0.025));
        ctx.font=`bold ${Math.max(7,size*0.022)}px Inter,sans-serif`;
        ctx.shadowColor='rgba(0,0,0,0.95)';ctx.shadowBlur=6;
        ctx.fillStyle='rgba(255,23,68,0.8)';ctx.fillText('ROTATION',hx,hy+Math.max(10,size*0.03));
        ctx.font=`${Math.max(14,size*0.05)}px sans-serif`;
        ctx.shadowColor='rgba(255,23,68,0.9)';ctx.shadowBlur=10;
      }
      ctx.restore();
    }
  }
  const gB=(_sonarCfg.gridBright||100)/100;
  if(gB>0){
    const nRings=4;
    for(let i=1;i<=nRings;i++){
      const r=maxR*(i/nRings);
      ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);
      ctx.strokeStyle=`rgba(0,220,255,${0.18*gB})`;ctx.lineWidth=0.8;ctx.stroke();
      const dist=Math.round(viewR*(i/nRings));
      const label=S.radarMetric?Math.round(dist*1.60934)+'km':dist+'mi';
      ctx.save();ctx.shadowColor='rgba(0,0,0,0.95)';ctx.shadowBlur=6;
      ctx.fillStyle=`rgba(0,220,255,${0.5*gB})`;ctx.font=`${Math.max(8,size*0.028)}px Inter,sans-serif`;
      ctx.textAlign='center';
      if(_tr){
        // v6.88: tilted off the vertical so the range labels stop colliding with
        // the compass N (which now rides the disc rim) and the NOW marker above it
        const _la=(-72)*Math.PI/180;
        ctx.fillText(label,cx+Math.cos(_la)*(r-10),cy+Math.sin(_la)*(r-10)+4);
      }else{
        ctx.fillText(label,cx,cy-r+10);
      }
      // v7.63: the range label is occupied space for the isobar labels
      {const _w=ctx.measureText(label).width,_h=Math.max(8,size*0.028),_a=(-72)*Math.PI/180;
       const _x=_tr?cx+Math.cos(_a)*(r-10):cx,_y=(_tr?cy+Math.sin(_a)*(r-10)+4:cy-r+10)-_h*0.35;
       for(const f of [-0.33,0,0.33])_occ.push({x:_x+f*_w,y:_y,r:_h*0.75})}
      ctx.restore();
    }
    ctx.beginPath();ctx.moveTo(cx,cy-maxR);ctx.lineTo(cx,cy+maxR);ctx.strokeStyle=`rgba(0,220,255,${0.1*gB})`;ctx.lineWidth=0.5;ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx-maxR,cy);ctx.lineTo(cx+maxR,cy);ctx.stroke();
    // v6.88: with the Storm Scope bezels on, N/E/S/W live on their own compass
    // ring (_drawScopeCompass) — drawing them here too would put a geographic
    // label back at the time bezel's radius, the exact confusion v2 removes.
    if(!_tr){
      const dirs=[['N',0],['S',180],['E',90],['W',270]];
      ctx.save();ctx.shadowColor='rgba(0,0,0,0.95)';ctx.shadowBlur=6;
      ctx.fillStyle=`rgba(0,220,255,${0.6*gB})`;ctx.font=`bold ${Math.max(9,size*0.035)}px Inter,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
      for(const[l,deg]of dirs){
        const a=(deg-90)*Math.PI/180;
        const lx=cx+Math.cos(a)*(maxR+12),ly=cy+Math.sin(a)*(maxR+12);
        ctx.fillText(l,lx,ly);
      }
      ctx.restore();
    }
  }
  try{
    const topInbound=(S._topStorms||[]).filter(s=>s.distance<=viewR);
    const mv=(typeof getSteeringMv==='function')?getSteeringMv():(S.stormMovement||null);
    const _hasObs=mv&&mv.source&&mv.source!=='aloft';
    // v7.55: owner's call — the motion arrows can live in a KEY at the foot of
    // the dial (default) instead of across the radar. Each key row carries a
    // mini arrow pointing the way that motion is GOING (toward, not from).
    const _arrDial=_sonarCfg.arrowPlace==='dial';
    const _mKey=[];
    if(_sonarCfg.showStormArrows&&mv){
      const mvDir=Number(mv.speed)>=2?_scopeNormalizeDir(mv.direction):null;
      const mvRad=mvDir==null?0:(mvDir-90)*Math.PI/180;
      if(_hasObs&&topInbound.length>0){
        const shown=topInbound.slice(0,12);
        for(const st of shown){
          const dist=st.distance||0;
          const bearing=st.bearing||0;
          const stAng=(bearing-90)*Math.PI/180;
          const r=Math.min(maxR-8,maxR*(dist/viewR));
          const sx=cx+Math.cos(stAng)*r,sy=cy+Math.sin(stAng)*r;
          const _sh=(typeof getHybridMovement==='function')?getHybridMovement(st):null;
          const _sdir=(_sh&&_sh.speed>=2)?_scopeNormalizeDir(_sh.direction):mvDir;
          if(_sdir==null)continue;
          const _smvRad=(_sdir-90)*Math.PI/180;
          const neonC=dbzHex(st.dbz);
          const arrLen=Math.max(10,Math.min(20,maxR*0.12));
          const tipX=sx+Math.cos(_smvRad)*arrLen,tipY=sy+Math.sin(_smvRad)*arrLen;
          const headL=6,ha1=_smvRad-Math.PI+0.5,ha2=_smvRad-Math.PI-0.5;
          ctx.save();ctx.shadowColor='rgba(0,0,0,0.9)';ctx.shadowBlur=6;ctx.shadowOffsetX=1;ctx.shadowOffsetY=1;
          ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(tipX,tipY);
          ctx.strokeStyle=neonC;ctx.lineWidth=2.5;ctx.stroke();
          ctx.beginPath();ctx.moveTo(tipX,tipY);ctx.lineTo(tipX+Math.cos(ha1)*headL,tipY+Math.sin(ha1)*headL);ctx.moveTo(tipX,tipY);ctx.lineTo(tipX+Math.cos(ha2)*headL,tipY+Math.sin(ha2)*headL);
          ctx.strokeStyle=neonC;ctx.lineWidth=2.5;ctx.stroke();
          ctx.beginPath();ctx.arc(sx,sy,3.5,0,Math.PI*2);ctx.fillStyle=neonC;ctx.fill();
          ctx.restore();
        }
      }
      const isAir=!_hasObs;
      const neonC=isAir?'#ffe14d':pathArrowNeonColor(maxDbz);
      const _srcLbl=isAir?'CELLS':(mv.source==='hybrid'?'HYBRID':'STORM');
      if(_arrDial&&mvDir!=null){
        const arrLen=maxR*0.6;
        const ax=cx+Math.cos(mvRad)*arrLen,ay=cy+Math.sin(mvRad)*arrLen;
        const la=mvRad-Math.PI+0.4,ra=mvRad-Math.PI-0.4;
        ctx.save();ctx.shadowColor='rgba(0,0,0,0.9)';ctx.shadowBlur=6;
        ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ax+Math.cos(la)*12,ay+Math.sin(la)*12);ctx.moveTo(ax,ay);ctx.lineTo(ax+Math.cos(ra)*12,ay+Math.sin(ra)*12);
        ctx.strokeStyle=neonC;ctx.lineWidth=2.5;ctx.stroke();
        ctx.beginPath();ctx.moveTo(cx+Math.cos(mvRad)*15,cy+Math.sin(mvRad)*15);ctx.lineTo(ax,ay);
        ctx.strokeStyle=hexToRgba(neonC,isAir?0.7:0.5);ctx.lineWidth=1.5;
        if(isAir)ctx.setLineDash([5,3]); else ctx.setLineDash([4,3]);
        ctx.stroke();ctx.setLineDash([]);
        const slx=ax+Math.cos(mvRad)*10,sly=ay+Math.sin(mvRad)*10;
        ctx.fillStyle=hexToRgba(neonC,0.9);ctx.font=`bold ${Math.max(9,size*0.028)}px Inter,sans-serif`;
        ctx.shadowColor='rgba(0,0,0,0.95)';ctx.shadowBlur=6;
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(_srcLbl,slx,sly);
        ctx.restore();
      }
      _mKey.push({lbl:'cells',dir:mvDir,mph:mv.speed,col:neonC,source:mv.source,confidence:mv.confidence,still:mvDir==null,evidenceReason:mv.radarEvidence&&mv.radarEvidence.reason,
        srcText:mv.nws?(mv.source==='nws'?'NWS warning':(mv.source==='aloft'?'Winds aloft':'Radar')+' + NWS'):null});
    }
    if(_sonarCfg.showRelMotion&&typeof calcStormETAForBriefing==='function'&&topInbound.length){
      const shown=topInbound.slice(0,6);
      ctx.save();
      ctx.shadowColor='rgba(0,0,0,0.9)';ctx.shadowBlur=4;
      ctx.font=`${Math.max(8,size*0.022)}px Inter,sans-serif`;
      const _rmLblBoxes=[];
      for(const st of shown){
        let b;try{b=calcStormETAForBriefing(st)}catch(e){continue}
        if(!b||b.classification==='unknown')continue;
        // v8.80: weak rain 6+ h off on a dry forecast is not "DIRECT": the card and badge leave it out
        const _fw=typeof stormFarWeak==='function'&&stormFarWeak(st);
        const sc=stormClass(b.classification);
        const col=_fw?'#94a3b8':sc.color;
        const stAng=((st.bearing||0)-90)*Math.PI/180;
        const dist=st.distance||0;
        const r=Math.min(maxR-6,maxR*(dist/viewR));
        const sx=cx+Math.cos(stAng)*r,sy=cy+Math.sin(stAng)*r;
        if(b.closingMph>0){
          const closeFrac=Math.min(1,Math.abs(b.closingMph)/30);
          const lineEnd=Math.max(8,closeFrac*r*0.85);
          const ux=(cx-sx),uy=(cy-sy);
          const um=Math.sqrt(ux*ux+uy*uy)||1;
          const ex=sx+(ux/um)*lineEnd,ey=sy+(uy/um)*lineEnd;
          ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(ex,ey);
          ctx.strokeStyle=col;ctx.lineWidth=1.6;ctx.setLineDash([3,2]);ctx.stroke();ctx.setLineDash([]);
          const head=5,ang=Math.atan2(ey-sy,ex-sx);
          ctx.beginPath();
          ctx.moveTo(ex,ey);ctx.lineTo(ex-Math.cos(ang-0.5)*head,ey-Math.sin(ang-0.5)*head);
          ctx.moveTo(ex,ey);ctx.lineTo(ex-Math.cos(ang+0.5)*head,ey-Math.sin(ang+0.5)*head);
          ctx.strokeStyle=col;ctx.lineWidth=1.6;ctx.stroke();
          // v6.59: the DIRECT % is CLOSENESS, not cone confidence — anchored to
          // the shared 1.5-mi direct band (owner spec): 0mi=100%, 0.75mi=75%,
          // 1.5mi=50%. Non-direct labels show the literal miss distance instead
          // of an opaque sub-% ("list how close to the user").
          const _xd=(typeof XTRK_DIRECT_MI!=='undefined')?XTRK_DIRECT_MI:1.5;
          const pctStr=sc.showPct?((b.classification==='direct'&&b.perpMissMi!=null&&b.perpMissMi<=_xd)?` ${Math.round(100-(b.perpMissMi/_xd)*50)}%`:(b.perpMissMi!=null?` ${b.perpMissMi}mi`:'')):'';
          const lbl=_fw?'6+ h away':b.classification==='direct'?`${sc.badge}${pctStr} @ ${b.closingMph} mph`
                   :b.classification==='near_miss'?`${sc.badge}${pctStr}`
                   :b.classification==='passing'?sc.badge:'';
          if(lbl){
            // v7.69: arrows of several cells converge on you, so their labels
            // stacked into an unreadable pile ("DIRECT 90%…31mph" drawn twice).
            // Draw a label only where no other is; reserve its space so the
            // isobar labels place around it.
            const _lw=ctx.measureText(lbl).width,_lh=Math.max(8,size*0.022)+2,_lx=ex+4,_ly=ey-_lh/2;
            const _hit=_rmLblBoxes.some(q=>_lx<q.x+q.w+3&&_lx+_lw+3>q.x&&_ly<q.y+q.h+2&&_ly+_lh+2>q.y);
            if(!_hit){
              ctx.fillStyle=col;ctx.textAlign='left';ctx.textBaseline='middle';
              ctx.fillText(lbl,_lx,ey);
              _rmLblBoxes.push({x:_lx,y:_ly,w:_lw,h:_lh});
              const _n=Math.max(1,Math.ceil(_lw/(_lh*1.2)));
              for(let k=0;k<=_n;k++)_occ.push({x:_lx+_lw*k/_n,y:ey,r:_lh*0.75});
            }
          }
        }
        if(b.perpMissMi>0&&b.sideBearing!=null&&b.classification!=='direct'){
          canvas._cellPassTargets.push({x:sx,y:sy,mi:b.perpMissMi,dir:_dirWithDegrees(b.sideBearing)});
        }
      }
      ctx.restore();
    }
    const aloftDir=_scopeNormalizeDir(S._upperWindDir);
    if(_sonarCfg.showAloft!==false&&(aloftDir!=null||S._upperWindSpd!=null)){
      const toDir=_scopeReciprocalDir(aloftDir);
      if(_arrDial&&toDir!=null){
        const aloftRad=(toDir-90)*Math.PI/180;
        const aLen=maxR*0.44;
        const aStart=15;
        const ax1=cx+Math.cos(aloftRad)*aStart,ay1=cy+Math.sin(aloftRad)*aStart;
        const ax2=cx+Math.cos(aloftRad)*aLen,ay2=cy+Math.sin(aloftRad)*aLen;
        ctx.save();ctx.shadowColor='rgba(0,0,0,0.9)';ctx.shadowBlur=6;
        ctx.beginPath();ctx.moveTo(ax1,ay1);ctx.lineTo(ax2,ay2);
        ctx.strokeStyle='rgba(255,0,220,0.55)';ctx.lineWidth=1.8;ctx.setLineDash([6,4]);ctx.stroke();ctx.setLineDash([]);
        const headL=8,ha1=aloftRad-Math.PI+0.4,ha2=aloftRad-Math.PI-0.4;
        ctx.beginPath();ctx.moveTo(ax2,ay2);ctx.lineTo(ax2+Math.cos(ha1)*headL,ay2+Math.sin(ha1)*headL);
        ctx.moveTo(ax2,ay2);ctx.lineTo(ax2+Math.cos(ha2)*headL,ay2+Math.sin(ha2)*headL);
        ctx.strokeStyle='rgba(255,0,220,0.65)';ctx.lineWidth=2;ctx.stroke();
        const lx=ax2+Math.cos(aloftRad)*10,ly=ay2+Math.sin(aloftRad)*10;
        ctx.fillStyle='rgba(255,0,220,0.8)';ctx.font=`bold ${Math.max(9,size*0.028)}px Inter,sans-serif`;
        ctx.shadowColor='rgba(0,0,0,0.95)';ctx.shadowBlur=6;
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('UPPER',lx,ly);   // v7.55: ALOFT→UPPER (~18k ft / 500 hPa)
        ctx.restore();
      }
      // S._upperWindSpd is km/h (the S.* wind convention)
      _mKey.push({lbl:'upper',dir:toDir,from:aloftDir,mph:S._upperWindSpd!=null?S._upperWindSpd/1.60934:null,col:'#ff3fe0'});
    }
    // v7.55: LINE arrow — Corfidi downwind vector (see corfidiVectors in
    // storms.js). Cells ride the AIR/STORM arrow; the line as a whole moves
    // this way because new cells keep forming on its leading side.
    const _cv=(_sonarCfg.showLineMotion!==false&&typeof lineMotionBest==='function')?lineMotionBest():null;
    if(_cv){
      if(_sonarCfg.arrowPlace!=='off'&&_cv.training)_scopeKeyNotes.push('Line motion: training risk');
      if(_sonarCfg.arrowPlace!=='off'&&_cv.source&&_cv.source!=='radar')
        _scopeKeyNotes.push('Line motion: '+(typeof lineSourceText==='function'?lineSourceText(_cv,'corner'):_cv.source));
      const lc='#a78bfa';
      const lineDir=Number(_cv.speed)>=2?_scopeNormalizeDir(_cv.direction):null;
      const lRad=lineDir==null?0:(lineDir-90)*Math.PI/180;
      const lLen=maxR*0.52,l1=15;
      const lx1=cx+Math.cos(lRad)*l1,ly1=cy+Math.sin(lRad)*l1,lx2=cx+Math.cos(lRad)*lLen,ly2=cy+Math.sin(lRad)*lLen;
      if(_arrDial&&lineDir!=null){
        ctx.save();ctx.shadowColor='rgba(0,0,0,0.9)';ctx.shadowBlur=6;
        ctx.beginPath();ctx.moveTo(lx1,ly1);ctx.lineTo(lx2,ly2);ctx.strokeStyle=hexToRgba(lc,0.8);ctx.lineWidth=2.2;ctx.stroke();
        const hl=10,h1=lRad-Math.PI+0.42,h2=lRad-Math.PI-0.42;
        ctx.beginPath();ctx.moveTo(lx2,ly2);ctx.lineTo(lx2+Math.cos(h1)*hl,ly2+Math.sin(h1)*hl);ctx.moveTo(lx2,ly2);ctx.lineTo(lx2+Math.cos(h2)*hl,ly2+Math.sin(h2)*hl);
        ctx.strokeStyle=lc;ctx.lineWidth=2.4;ctx.stroke();
        ctx.fillStyle=lc;ctx.font=`bold ${Math.max(9,size*0.028)}px Inter,sans-serif`;ctx.shadowBlur=6;
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('LINE',lx2+Math.cos(lRad)*12,ly2+Math.sin(lRad)*12);
        ctx.restore();
      }
      // v7.59: a stalled line is the case that matters most (training / flooding) — never drop the corner for it
      _mKey.push({lbl:'line',dir:lineDir,mph:_cv.speed,col:lc,source:_cv.source,still:lineDir==null,
        srcText:typeof lineSourceText==='function'?lineSourceText(_cv,'corner'):null});
    }
    // The key bands live outside the square canvas, leaving its geometry and
    // pointer-to-radar mapping unchanged.
    if(_sonarCfg.arrowPlace!=='off'&&_sonarCfg.showSurfaceWind!==false&&(S._aloftData||S.weather||_scopeSurfaceObs())){
      const sf=S._aloftData?S._aloftData.find(x=>x.isSfc):null;
      const ob=_scopeSurfaceObs();
      if(ob||sf||(S.weather&&Number.isFinite(Number(S.weather.wind_speed_10m)))){
        const pw=(typeof pressureWindNow==='function')?pressureWindNow():null;
        if(pw){
          const gradient=S.radarMetric?Math.round(pw.mph*1.60934)+' km/h':Math.round(pw.mph)+' mph';
          _scopeKeyNotes.push('Gradient wind '+gradient+(pw.trend&&pw.trend!=='steady'?' · '+(pw.trend==='up'?'building':'easing'):''));
        }
        // v7.95: what the nearest station measures, not the model's 10 m value
        // no station close by: the same model "current" wind the Wind section
        // shows, so the two never disagree; the wind profile as a last resort
        const cw=!ob&&S.weather&&Number.isFinite(Number(S.weather.wind_speed_10m))?S.weather:null;
        const fromDir=_scopeNormalizeDir(ob?ob.dir:cw&&cw.wind_direction_10m!=null?Number(cw.wind_direction_10m):sf?sf.dir:null);
        _mKey.push({lbl:'surface',dir:fromDir==null?null:_scopeReciprocalDir(fromDir),from:fromDir,
          mph:ob?ob.kmh/1.609344:cw?Number(cw.wind_speed_10m)/1.609344:(sf&&sf.rawMs!=null?sf.rawMs*2.23694:null),col:'#5eead4',
          obs:ob?ob.src:null,obsMi:ob?ob.distMi:null,calm:!!(ob&&ob.kmh<1),
          // v8.11: gusts. A station reports a gust only when there is one; with no
          // station nearby, the same model gust the Wind section shows.
          gustMph:ob?(Number.isFinite(ob.gustKmh)?ob.gustKmh/1.609344:null):cw&&Number.isFinite(Number(cw.wind_gusts_10m))?Number(cw.wind_gusts_10m)/1.609344:null});
        if(_mKey[_mKey.length-1].calm){_mKey[_mKey.length-1].dir=null;_mKey[_mKey.length-1].from=null}   // v8.03: calm has no direction (METAR reports 0°)
      }
    }
    // Keep every enabled slot present while waiting on data; unavailable
    // readings are explicit dashes rather than an omitted indicator.
    if(_sonarCfg.arrowPlace!=='off'&&!_arrDial){
      const have=new Set(_mKey.map(k=>({storm:'cells',hybrid:'cells'})[k.lbl]||k.lbl));
      const want=[['cells',_sonarCfg.showStormArrows!==false,'#ffe14d'],['line',_sonarCfg.showLineMotion!==false,'#a78bfa'],
        ['upper',_sonarCfg.showAloft!==false,'#ff3fe0'],['surface',_sonarCfg.showSurfaceWind!==false,'#5eead4']];
      for(const [l,on,col] of want)if(on&&!have.has(l))_mKey.push({lbl:l,dir:null,mph:null,col,extra:'',missing:true});
    }
    if(_sonarCfg.arrowPlace!=='off')_scopeKeyNotes.push(..._scopeMotionProvenance(_mKey));
    _renderScopeKeyBands(_mKey,_sonarCfg.arrowPlace);
  }catch(e){console.log('Sonar storm overlay error:',e.message)}
  if(!S._sonarSweepAngle)S._sonarSweepAngle=0;
  if(!_sonarCfg.alwaysOn){
    const sweepRad=S._sonarSweepAngle*Math.PI/180;
    ctx.save();
    const sweepEndX=cx+Math.cos(sweepRad)*maxR,sweepEndY=cy+Math.sin(sweepRad)*maxR;
    const tailSpan=0.6;
    for(let i=0;i<12;i++){
      const frac=i/12;
      const aOff=sweepRad-tailSpan*frac;
      const ex=cx+Math.cos(aOff)*maxR,ey=cy+Math.sin(aOff)*maxR;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(ex,ey);
      ctx.strokeStyle=`rgba(0,220,255,${0.18*(1-frac)})`;ctx.lineWidth=1.5*(1-frac*0.5);ctx.stroke();
    }
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(sweepEndX,sweepEndY);
    ctx.strokeStyle='rgba(0,255,255,0.35)';ctx.lineWidth=2;ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  ctx.shadowColor='#00dcff';ctx.shadowBlur=10;
  ctx.beginPath();ctx.arc(cx,cy,7,0,Math.PI*2);ctx.fillStyle='#00eeff';ctx.fill();
  ctx.restore();
  ctx.beginPath();ctx.arc(cx,cy,11,0,Math.PI*2);ctx.strokeStyle='rgba(0,220,255,0.6)';ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.arc(cx,cy,16,0,Math.PI*2);ctx.strokeStyle='rgba(0,220,255,0.25)';ctx.lineWidth=1;ctx.stroke();
  // v5.69: real WarPulse strikes replace the ≥48 dBZ radar estimate on the
  // sonar when fresh (the estimate collection above is gated off via ltgLive()).
  if(_sonarCfg.showLightning&&typeof ltgLive==='function'&&ltgLive()){
    for(const f of S._ltgStrikes.flashes){
      const distMi=(f.distMi!=null)?f.distMi:haversine(S.lat,S.lon,f.lat,f.lon);
      if(distMi>viewR)continue;
      const bear=(f.bear!=null)?f.bear:(bearingDeg(S.lat,S.lon,f.lat,f.lon)+360)%360;
      const aMid=(bear-90)*Math.PI/180,rMid=maxR*(distMi/viewR);
      allLightningDots.push({x:cx+Math.cos(aMid)*rMid,y:cy+Math.sin(aMid)*rMid});
    }
  }
  if(_sonarCfg.showLightning&&allLightningDots.length&&(typeof _ltgShown!=='function'||_ltgShown())){
    const clR=Math.max(15,size*0.06);
    const lGroups=[];
    for(const d of allLightningDots){
      let merged=false;
      for(const g of lGroups){
        const dx=d.x-g.sx/g.n,dy=d.y-g.sy/g.n;
        if(dx*dx+dy*dy<clR*clR){g.sx+=d.x;g.sy+=d.y;g.n++;g.dots.push(d);merged=true;break}
      }
      if(!merged)lGroups.push({sx:d.x,sy:d.y,n:1,dots:[d]});
    }
    const now=performance.now();
    // v5.71: REAL (observed WarPulse) strikes PULSE — a flashing bolt with an
    // expanding cyan ring — while radar-derived ESTIMATES render as a solid,
    // steady bolt, so you can tell live data from a guess at a glance.
    const _ltgReal=(typeof ltgLive==='function'&&ltgLive());
    if(!_lightningFlashState)_lightningFlashState=[];
    while(_lightningFlashState.length<lGroups.length)_lightningFlashState.push({on:true,nextToggle:now+100+Math.random()*700});
    _lightningFlashState.length=lGroups.length;
    ctx.save();
    const boltSz=Math.max(10,size*0.035);
    ctx.font=`${boltSz}px sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.shadowColor='rgba(255,255,0,0.8)';ctx.shadowBlur=6;
    for(let gi=0;gi<lGroups.length;gi++){
      const g=lGroups[gi];
      const gx=g.sx/g.n,gy=g.sy/g.n;
      let flashAlpha;
      if(_ltgReal){
        // v5.75: real = a SLOW expanding ring (~2.6 s) + a slow, readable alpha
        // pulse. The bolt never fully blanks now, so it and its count stay legible
        // instead of the fast on/off flicker that was hard to read.
        const ph=(now/2600+gi*0.37)%1;
        ctx.save();ctx.shadowBlur=0;
        ctx.beginPath();ctx.arc(gx,gy,boltSz*0.45+ph*boltSz*0.9,0,Math.PI*2);
        ctx.strokeStyle=`rgba(120,210,255,${0.5*(1-ph)})`;ctx.lineWidth=2;ctx.stroke();
        ctx.restore();
        flashAlpha=0.65+0.3*Math.sin(now/520+gi*1.3);
      }else{
        // estimated: solid steady bolt (no pulse)
        flashAlpha=0.85;
      }
      ctx.fillStyle=`rgba(255,255,50,${flashAlpha})`;ctx.fillText('⚡',gx,gy);
      if(g.n>1){
        ctx.save();ctx.shadowBlur=0;
        ctx.font=`bold ${Math.max(7,boltSz*0.55)}px Inter,sans-serif`;
        ctx.fillStyle=`rgba(255,255,50,${Math.min(1,flashAlpha+0.05)})`;ctx.strokeStyle='rgba(0,0,0,0.6)';ctx.lineWidth=2;
        const tx=gx+boltSz*0.45,ty=gy-boltSz*0.35;
        ctx.strokeText(String(g.n),tx,ty);ctx.fillText(String(g.n),tx,ty);
        ctx.restore();
        ctx.font=`${boltSz}px sans-serif`;
      }
    }
    ctx.restore();
  }else{_lightningFlashState=null}
  // v6.90: the deferred watch label, painted over everything so the eyes stay
  // readable no matter how much precip is stacked in the cone.
  for(const l of (allLightningDots||[]))_occ.push({x:l.x,y:l.y,r:Math.max(14,size*0.045)});
  // v7.63: isobar labels last-but-one: they dodge the rain and the 👀 label
  if(typeof drawSonarIsobarLabels==='function'){try{
    const ex=[];if(_watchLbl){const r=_watchLbl.er,a=_watchLbl.am;ex.push({x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r,r:Math.max(14,size*0.045)},{x:cx+Math.cos(a)*(r-Math.max(12,size*0.04)),y:cy+Math.sin(a)*(r-Math.max(12,size*0.04)),r:Math.max(12,size*0.04)})}
    drawSonarIsobarLabels(ctx,_occ,ex)}catch(e){console.log('isobar labels',e.message)}}
  if(_watchLbl){
    const {am,from}=_watchLbl;let er=_watchLbl.er;
    // slide the eyes + label inward along their bearing until clear of the key
    if(_keyRect){const m=Math.max(14,size*0.045),off=Math.max(12,size*0.04);
      const hit=(r)=>[r,r-off].some(rr=>{const x=cx+Math.cos(am)*rr,y=cy+Math.sin(am)*rr;
        return x>_keyRect.x-m&&x<_keyRect.x+_keyRect.w+m&&y>_keyRect.y-m*0.6&&y<_keyRect.y+_keyRect.h+m*0.6});
      while(hit(er)&&er>maxR*0.3)er-=4;}
    const ex=cx+Math.cos(am)*er,ey=cy+Math.sin(am)*er;
    const lx=cx+Math.cos(am)*(er-Math.max(12,size*0.04)),ly=cy+Math.sin(am)*(er-Math.max(12,size*0.04));
    ctx.save();
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.shadowColor='rgba(0,0,0,0.95)';ctx.shadowBlur=8;
    ctx.font=`${Math.max(10,size*0.032)}px sans-serif`;
    ctx.fillStyle='#fff';
    ctx.fillText('👀',ex,ey);ctx.fillText('👀',ex,ey);   // twice: deepens the drop shadow
    ctx.font=`bold ${Math.max(7,size*0.024)}px Inter,sans-serif`;
    ctx.shadowBlur=0;
    ctx.lineWidth=3;ctx.strokeStyle='rgba(6,10,18,0.9)';
    ctx.strokeText(from,lx,ly);
    ctx.fillStyle='rgba(255,196,0,0.95)';
    ctx.fillText(from,lx,ly);
    ctx.restore();
  }
  if(_sonarCfg.showLineMotion!==false&&S._scopeBandPass){
    _drawBandPass(ctx,S._scopeBandPass,cx,cy,maxR,viewR);
  }
  const infoEl=document.getElementById('mini-sonar-info');
  if(infoEl){
    const base=zoneCount>0
      ?`${zoneCount} zone${zoneCount>1?'s':''} · Peak ${maxDbz} dBZ · ${S.radarMetric?Math.round(viewR*1.60934)+'km':viewR+'mi'} radius`
      :(S.scanTime?`All clear · ${S.radarMetric?Math.round(viewR*1.60934)+'km':viewR+'mi'} radius`:`Waiting for radar scan...`);
    // v6.66: data-source credit wherever observed strikes actually render —
    // WarPulse's EULA (Section 6) requires visible attribution on display
    // surfaces, and the GLM line keeps the same honesty for the satellite feed.
    let attrib='';
    if(_sonarCfg.showLightning&&(typeof _ltgShown!=='function'||_ltgShown())&&typeof ltgLive==='function'&&ltgLive()&&S._ltgStrikes){
      attrib=S._ltgStrikes.src==='glm'
        ?'<br><span class="sonar-ltg-credit">⚡ Lightning data: NOAA GOES GLM satellite</span>'
        :'<br><span class="sonar-ltg-credit">⚡ Lightning data: <a href="https://lightningapi.dev/" target="_blank" rel="noopener" style="color:#facc15;text-decoration:none">WarPulse Lightning API</a></span>';
    }else if(_sonarCfg.showLightning&&(typeof _ltgShown!=='function'||_ltgShown())&&allLightningDots.length){
      // v8.19: the bolts on the sonar are the radar estimate (cells >=48 dBZ),
      // not observed strikes, so say so where the credit would be
      const _why=(typeof getLightningSource==='function'&&getLightningSource()==='radar')?'source set to radar estimate'
        :(S._ltgStrikes&&Date.now()-S._ltgStrikes.ts<15*60000)?'no observed strikes in 15 min':'no live strike feed';
      attrib='<br><span class="sonar-ltg-credit sonar-ltg-est" style="color:#9ca3af">⚡ Radar-estimated lightning — '+_why+'</span>';
    }
    // v6.82: THE primary frozen-buttons regression. drawMiniSonar runs every
    // animation frame (60 Hz), and v6.66 turned this line into an innerHTML
    // write containing an <a> element — so the caption's DOM was destroyed,
    // re-parsed and rebuilt 60×/second, forever, whenever the sonar was
    // rendered (i.e. the Weather tab, from the moment weather loaded — the
    // day-one correlation of the bug). iOS Safari cancels any tap whose
    // gesture window overlaps DOM churn, so EVERY button on screen died —
    // header, Settings above, bottom nav — while compositor scrolling kept
    // working. Only write when the caption actually changed (≈ once per
    // scan/zoom change instead of 60 Hz).
    const _hint=(_tr&&S._rainClockData&&S._rainClockData.ready)
      ?`<br><span style="font-style:italic">${canvas._cellPassTargets.length?'Tap a cell for its pass · ':''}Tap open radar ${S._scopeTextView?'to hide':'for'} arrival details</span>`
      :'';
    S._scopeMotionNotes=_scopeKeyNotes;
    const keyNotes=!_tr&&_scopeKeyNotes.length
      ?'<br><span style="opacity:.72">'+_scopeKeyNotes.map(_scopeEscapeHtml).join(' · ')+'</span>':'';
    // changes once a minute at most, so the tap problem above stays fixed
    const _clr=_sonarCfg.showLightning&&(typeof _ltgShown!=='function'||_ltgShown())&&typeof ltgClearState==='function'?ltgClearText(ltgClearState(Date.now())):'';
    const _infoHtml=base+(_clr?'<br><b>'+_scopeEscapeHtml(_clr)+'</b>':'')+attrib+keyNotes+_hint;
    if(infoEl._lastHtml!==_infoHtml){infoEl._lastHtml=_infoHtml;infoEl.innerHTML=_infoHtml}
  }
}
let _sonarAnimId=0;
function startSonarSweep(){
  if(_sonarAnimId)return;
  S._sonarSweepAngle=S._sonarSweepAngle||0;
  let last=0;
  function tick(ts){
    if(!document.getElementById('mini-sonar-canvas')){_sonarAnimId=0;return;}
    const dt=last?ts-last:16;last=ts;
    const prevAngle=S._sonarSweepAngle||0;
    if(_sonarCfg.alwaysOn){S._sonarTotalSwept=720;drawMiniSonar();_sonarAnimId=requestAnimationFrame(tick);return}
    const advance=dt*(_sonarCfg.sweepSpeed/1000);
    S._sonarSweepAngle=(prevAngle+advance)%360;
    S._sonarTotalSwept=Math.min(720,(S._sonarTotalSwept||0)+advance);
    drawMiniSonar();
    _sonarAnimId=requestAnimationFrame(tick);
  }
  _sonarAnimId=requestAnimationFrame(tick);
}
function stopSonarSweep(){if(_sonarAnimId){cancelAnimationFrame(_sonarAnimId);_sonarAnimId=0;}}
const _wn={p:[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180],
  g:[[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],
  fade(t){return t*t*t*(t*(t*6-15)+10)},
  lerp(a,b,t){return a+(b-a)*t},
  dot(g,x,y){return g[0]*x+g[1]*y},
  noise(x,y){
    const p=_wn.p,g=_wn.g,X=Math.floor(x)&255,Y=Math.floor(y)&255;
    x-=Math.floor(x);y-=Math.floor(y);
    const u=_wn.fade(x),v=_wn.fade(y);
    const aa=p[(p[X]+Y)&255]%8,ab=p[(p[X]+Y+1)&255]%8,ba=p[(p[(X+1)&255]+Y)&255]%8,bb=p[(p[(X+1)&255]+Y+1)&255]%8;
    return _wn.lerp(_wn.lerp(_wn.dot(g[aa],x,y),_wn.dot(g[ba],x-1,y),u),_wn.lerp(_wn.dot(g[ab],x,y-1),_wn.dot(g[bb],x-1,y-1),u),v);
  }
};
let _windSimTimer=null;
let _windRefreshTimer=null;
let _gustSamples=[];
let _windBase={spd:0,dir:0,gust:0};
let _windCurSim={spd:0,dir:0,gust:0};
let _windFloor=0;
let _windCeil=0;
let _windLerpFrom={spd:0,dir:0};
let _windLerpTo={spd:0,dir:0};
let _windLerpT0=0;
let _WIND_LERP_DUR=5000;
let _windTrend=0;
let _windSweepRaf=null;
let _windSweepPaused=false;
let _windSweepAfterRender=false;
function _pickWindTarget(){
  const tSec=Date.now()/1000;
  const n=_wn.noise(tSec*0.2,0);
  const u=(n+1)/2;
  const range=_windCeil-_windFloor;
  if(!Number.isFinite(range)||range<=0)return{spd:_windFloor||0,dir:_windBase.dir||0};
  const ws=Number(_windBase.spd)||0;
  let center=Math.max(0.01,Math.min(0.99,(ws-_windFloor)/range));
  const fc=_getForecastWind();
  if(fc&&Number.isFinite(fc.spd)&&ws>0){
    const trendRatio=Math.max(-0.5,Math.min(0.5,(fc.spd-ws)/ws));
    _windTrend=trendRatio;
    const shift=trendRatio*0.3;
    center=Math.max(0.01,Math.min(0.99,center+shift));
  }else{_windTrend=0;}
  const dn=_wn.noise(tSec*0.2,100);
  const dir=((_windBase.dir+dn*5)%360+360)%360;
  if(Math.random()<0.08){
    const gustSpd=_windCeil-(Math.random()*range*0.08);
    return{spd:Math.max(_windFloor,Math.min(_windCeil,gustSpd)),dir};
  }
  const d=u-center;
  const exp=1.8;
  let biased;
  if(d<0){
    const nd=Math.min(1,Math.abs(d)/center);
    biased=center-Math.pow(nd,exp)*center;
  }else{
    const nd=Math.min(1,d/(1-center));
    biased=center+Math.pow(nd,exp)*(1-center);
  }
  if(!Number.isFinite(biased))biased=center;
  const spd=_windFloor+Math.max(0,Math.min(1,biased))*range;
  return{spd,dir};
}
function _updateWindRange(){
  const ws=Number(_windBase.spd)||0;
  const wg=Number(_windBase.gust)||ws;
  _windFloor=Math.max(0,ws*0.5);
  // v8.08: never animate above a measured gust (Dec 14: 32 kt gust shown as
  // 38.7 mph). With no gust reported, allow a small 10% flutter over the wind.
  _windCeil=wg>ws?wg:ws*1.1;
  if(_windCeil<=_windFloor)_windCeil=_windFloor+1;
}
function _getForecastWind(now){
  const h=S._hourlyData;
  if(!h||!h.time||!h.wind_speed_10m||!h.wind_direction_10m)return null;
  const times=h.time;const spds=h.wind_speed_10m;const dirs=h.wind_direction_10m;
  const gusts=h.wind_gusts_10m;
  const nowMs=now||Date.now();
  let i0=-1;
  for(let i=0;i<times.length-1;i++){
    const t0=new Date(times[i]).getTime(),t1=new Date(times[i+1]).getTime();
    if(nowMs>=t0&&nowMs<t1){i0=i;break}
  }
  if(i0<0)return null;
  const t0=new Date(times[i0]).getTime(),t1=new Date(times[i0+1]).getTime();
  const frac=(nowMs-t0)/(t1-t0);
  if([spds[i0],spds[i0+1],dirs[i0],dirs[i0+1]].some(v=>v==null||!Number.isFinite(Number(v))))return null;
  const spd=spds[i0]+(spds[i0+1]-spds[i0])*frac;
  let dd=dirs[i0+1]-dirs[i0];if(dd>180)dd-=360;if(dd<-180)dd+=360;
  const dir=((dirs[i0]+dd*frac)%360+360)%360;
  const gust=gusts&&gusts[i0]!=null&&gusts[i0+1]!=null?(gusts[i0]+(gusts[i0+1]-gusts[i0])*frac):null;
  return{spd,dir,gust};
}
function startWindSim(){
  if(_windSimTimer)clearInterval(_windSimTimer);
  if(_windRefreshTimer)clearInterval(_windRefreshTimer);
  if(S._windPickTimer)clearInterval(S._windPickTimer);
  if(!S.weather)return;
  if(S.weather.wind_speed_10m==null||!Number.isFinite(Number(S.weather.wind_speed_10m))
    ||S.weather.wind_direction_10m==null||!Number.isFinite(Number(S.weather.wind_direction_10m))){
    _windCurSim={spd:0,dir:0,gust:0};S._skipWindRestart=false;return;
  }
  _windBase={spd:Number(S.weather.wind_speed_10m),
    dir:Number(S.weather.wind_direction_10m),
    gust:S.weather.wind_gusts_10m==null?Number(S.weather.wind_speed_10m):Number(S.weather.wind_gusts_10m)};
  _updateWindRange();
  const initGust=Number(S.weather.wind_gusts_10m)||_windBase.spd;
  const now=Date.now();
  _gustSamples=[{t:now,v:initGust}];
  _windCurSim={spd:_windBase.spd,dir:_windBase.dir,gust:initGust};
  _windLerpFrom={spd:_windBase.spd,dir:_windBase.dir};
  _windLerpTo=_pickWindTarget();
  _windLerpT0=Date.now();
  _windRefreshTimer=setInterval(async()=>{
    if(document.hidden)return;   // v6.57 (QW5): no AWC refetch while backgrounded
    try{
      const awc=await fetchAWCNearest();
      if(awc&&awc.windKmh!=null){
        const newSpd=awc.windKmh;
        const newDir=awc.windDir!=null?awc.windDir:_windBase.dir;
        console.log('Wind refresh from AWC·'+awc.icao+': spd='+newSpd.toFixed(1)+'kmh dir='+newDir+'°');
        // A report with no gust means no gust now, not "keep the last one".
        const newGust=awc.gustKmh!=null?awc.gustKmh:newSpd;
        _windBase={spd:newSpd,dir:newDir,gust:newGust};
        if((awc.dist==null||awc.dist<=WIND_OBS_MAX_MI)&&!(awc.ageMin>OBS_MAX_AGE_MIN))
          S._sfcObs={kmh:newSpd,dir:awc.windDir,gustKmh:awc.gustKmh,src:awc.icao,distMi:awc.dist,at:Date.now(),lat:S.lat,lon:S.lon};
        _updateWindRange();
        _windLerpFrom={spd:_windCurSim.spd,dir:_windCurSim.dir};
        _windLerpTo=_pickWindTarget();
        _windLerpT0=Date.now();
      }
    }catch(e){console.log('Wind refresh error:',e.message)}
  },120000);
  _WIND_LERP_DUR=_getSimInterval();
  S._windPickTimer=setInterval(()=>{
    if(document.hidden)return;   // v6.57 (QW5)
    _windLerpFrom={spd:_windCurSim.spd,dir:_windCurSim.dir};
    _windLerpTo=_pickWindTarget();
    _windLerpT0=Date.now();
  },_WIND_LERP_DUR);
  _windSimTimer=setInterval(()=>{
    if(document.hidden)return;   // v6.57 (QW5): freeze the 100-ms sim while backgrounded
    const now=Date.now();
    const elapsed=now-_windLerpT0;
    const p=Math.min(1,elapsed/_WIND_LERP_DUR);
    const ep=p*p*(3-2*p);
    let simSpd=_windLerpFrom.spd+(_windLerpTo.spd-_windLerpFrom.spd)*ep;
    simSpd=Math.max(_windFloor,Math.min(_windCeil,simSpd));
    let dd=_windLerpTo.dir-_windLerpFrom.dir;
    if(dd>180)dd-=360;if(dd<-180)dd+=360;
    let simDir=((_windLerpFrom.dir+dd*ep)%360+360)%360;
    _gustSamples.push({t:now,v:simSpd});
    const gw=_getGustWindow();
    while(_gustSamples.length&&now-_gustSamples[0].t>gw)_gustSamples.shift();
    const displayGust=_gustSamples.length>0?Math.max(..._gustSamples.map(s=>s.v)):0;
    _windCurSim={spd:simSpd,dir:simDir,gust:displayGust};
    _trackMinMax(simSpd);
    const gStyle=getGaugeStyle();
    if(gStyle==='neon'){
      const dirEl=document.querySelector('.wrc-dir');
      if(dirEl)dirEl.textContent=_dirWithDegrees(simDir);
      const cx=50,cy=50;
      if(!_windSweepPaused){
        const numEl=document.querySelector('.wrc-num');
        const gustEl=document.querySelector('.wrc-gust');
        if(numEl)numEl.textContent=kmhTo(simSpd,S.windUnit);
        if(gustEl)gustEl.textContent=displayGust>0?'G'+fmtWind(displayGust)+' ('+_fmtWindowLabel(_getGustWindow())+')':'';
        const simSpdDisp=parseFloat(kmhTo(simSpd,S.windUnit));
        const gustDispSim=parseFloat(kmhTo(displayGust,S.windUnit));
        updateGaugeSegments(simSpdDisp,gustDispSim);
      }
      const compass=document.querySelector('.wind-rose svg');
      if(compass){
        const ptr=compass.querySelector('polygon');
        const dot=compass.querySelector('polygon+circle');
        if(ptr&&dot){
          const r=42,pBase=10;
          const ptrAng=(simDir-90)*Math.PI/180;
          const px=cx+Math.cos(ptrAng)*r,py=cy+Math.sin(ptrAng)*r;
          const pLx=cx+Math.cos(ptrAng-0.2)*pBase,pLy=cy+Math.sin(ptrAng-0.2)*pBase;
          const pRx=cx+Math.cos(ptrAng+0.2)*pBase,pRy=cy+Math.sin(ptrAng+0.2)*pBase;
          const pBx=cx+Math.cos(ptrAng+Math.PI)*5,pBy=cy+Math.sin(ptrAng+Math.PI)*5;
          ptr.setAttribute('points',`${px.toFixed(1)},${py.toFixed(1)} ${pLx.toFixed(1)},${pLy.toFixed(1)} ${pBx.toFixed(1)},${pBy.toFixed(1)} ${pRx.toFixed(1)},${pRy.toFixed(1)}`);
          dot.setAttribute('cx',px.toFixed(1));dot.setAttribute('cy',py.toFixed(1));
        }
      }
    }else{
      const gyroActive=_gyroEnabled&&_gyroHeading!=null;
      if(!S._gaugeTickLast||now-S._gaugeTickLast>(gyroActive?150:300)){
        S._gaugeTickLast=now;
        const wr=document.querySelector('.wind-rose,[data-gauge]');
        // v6.80: THE Weather-tab frozen-buttons bug lived here. Non-neon gauge
        // styles rebuilt the whole gauge via replaceChild every 150–300ms —
        // and iOS Safari cancels tap→click when the DOM churns between
        // finger-down and finger-up, so with the gauge visible (Weather tab,
        // or Settings floating over it) a rebuild landed inside every tap
        // window and EVERY button on screen went dead, while compositor
        // scrolling kept working. Neon was immune (in-place text updates),
        // which is why the bug tracked the gauge-style setting, not app
        // versions. Fix: never swap while a finger is down (defer, flush
        // ~180ms after release so the click dispatches first) and skip swaps
        // entirely while the gauge isn't rendered (hidden tab).
        if(wr&&S.weather&&wr.offsetParent){
          const c2=S.weather;
          const wn2=kmhTo(simSpd,S.windUnit);
          const wu2=WIND_UNITS[S.windUnit];
          const gd2=parseFloat(kmhTo(displayGust,S.windUnit));
          const gs2=displayGust>0?'G'+fmtWind(displayGust)+' ('+_fmtWindowLabel(_getGustWindow())+')':'';
          const bf2=beaufortFromKmh(simSpd);
          const d2={windSpd:simSpd,wd:simDir,windDisp:parseFloat(wn2),gustDisp:gd2,gustRaw:displayGust,windNum:wn2,windUnit:wu2,gustStr:gs2,bf:bf2,simActive:true,pressure:c2.pressure_msl};
          const newHtml=renderWindGauge(d2);
          if(_gaugeTouchHeld)_gaugePendingHtml=newHtml;
          else _gaugeSwap(newHtml);
        }
      }
    }
  },100);
  if(_windSweepAfterRender){
    _windSweepAfterRender=false;
    windSweepAnim();
  }
}
// v6.80: gauge-swap touch guard (see comment in the sim timer above). A swap
// requested while a finger is on the screen is parked in _gaugePendingHtml and
// flushed 180ms after the touch ends — after iOS has dispatched the tap's
// click — so the gauge stays perfectly live to the eye but never yanks the
// DOM out from under an in-progress tap.
let _gaugeTouchHeld=false,_gaugePendingHtml=null,_gaugeFlushTimer=null;
function _gaugeSwap(html){
  const wr=document.querySelector('.wind-rose,[data-gauge]');
  const parent=wr&&wr.parentElement;
  if(!parent)return;
  const temp=document.createElement('div');
  temp.innerHTML=html;
  if(temp.firstElementChild)parent.replaceChild(temp.firstElementChild,wr);
}
document.addEventListener('touchstart',()=>{_gaugeTouchHeld=true;if(_gaugeFlushTimer){clearTimeout(_gaugeFlushTimer);_gaugeFlushTimer=null}},{capture:true,passive:true});
function _gaugeTouchRelease(){
  _gaugeTouchHeld=false;
  if(_gaugePendingHtml&&!_gaugeFlushTimer){
    _gaugeFlushTimer=setTimeout(()=>{
      _gaugeFlushTimer=null;
      if(_gaugeTouchHeld)return; // a new touch started — keep deferring
      const html=_gaugePendingHtml;_gaugePendingHtml=null;
      if(html)_gaugeSwap(html);
    },180);
  }
}
document.addEventListener('touchend',_gaugeTouchRelease,{capture:true,passive:true});
document.addEventListener('touchcancel',_gaugeTouchRelease,{capture:true,passive:true});
function secBtns(key){return`<div class="sec-btns"><button onclick="moveSection('${key}',-1)" title="Move up">▲</button><button onclick="moveSection('${key}',1)" title="Move down">▼</button></div>`}
// v4.46: Reorder system now also covers the Rain Clock and Rain Forecast Bars
// cards at the top of the Weather tab (they render their own card wrapper so
// they re-render in place after a swap rather than going through renderWeather).
const _defaultSecOrder=['rainclock','rainbars','wind','trends','forecast'];
function getSecOrder(){try{const o=JSON.parse(localStorage.getItem('st_sec_order'));if(Array.isArray(o)&&o.length>=2){const valid=['rainclock','rainbars','wind','trends','forecast','hourly'];const filtered=o.filter(k=>valid.includes(k));_defaultSecOrder.forEach(k=>{if(!filtered.includes(k))filtered.push(k)});return filtered}}catch(e){}return _defaultSecOrder.slice()}
function moveSection(key,dir){
  const order=getSecOrder();const i=order.indexOf(key);
  if(i<0)return;const ni=i+dir;
  if(ni<0||ni>=order.length)return;
  [order[i],order[ni]]=[order[ni],order[i]];
  try{localStorage.setItem('st_sec_order',JSON.stringify(order))}catch(e){}
  if(S.forecast)renderWeather(S.forecast);
  // v4.46: re-render the top cards that own their own card wrapper
  try{if(typeof renderRainClock==='function')renderRainClock()}catch(e){}
  try{if(typeof renderRainForecastBars==='function')renderRainForecastBars()}catch(e){}
  // v4.46: physically reorder the top placeholder divs in the DOM so the
  // user-chosen order persists between rain-clock and rain-bars cards.
  try{
    const parent=document.getElementById('rain-clock')?.parentNode;
    if(parent){
      const rc=document.getElementById('rain-clock');
      const rb=document.getElementById('rain-forecast-bars');
      if(rc&&rb){
        const rcIdx=order.indexOf('rainclock'),rbIdx=order.indexOf('rainbars');
        if(rcIdx>rbIdx&&rc.previousElementSibling===rb){/*already*/}
        else if(rbIdx>rcIdx&&rb.previousElementSibling===rc){/*already*/}
        else if(rcIdx>rbIdx)parent.insertBefore(rb,rc);
        else parent.insertBefore(rc,rb);
      }
    }
  }catch(e){}
}

function get48hData(h){
  if(!h||!h.time)return null;
  const nowMs=Date.now();
  const all=h.time.map((t,i)=>({t:new Date(t).getTime(),idx:i}));
  const pastStart=all.findIndex(p=>p.t>=nowMs-24*3600000);
  const futEnd=all.findIndex(p=>p.t>=nowMs+24*3600000);
  const start=Math.max(0,pastStart);
  const end=futEnd>0?futEnd:all.length;
  const nowIdx=all.findIndex(p=>p.t>=nowMs);
  return{start,end,nowIdx:nowIdx>=0?nowIdx-start:24,count:end-start};
}
const TREND_SERIES=[
  {id:'temp',label:'Temp',icon:'🌡️',color:'#ef4444',key:'temperature_2m',fmt:v=>fmtTemp(v),group:'temp'},
  {id:'feels',label:'Feels Like',icon:'🤔',color:'#f97316',key:'apparent_temperature',fmt:v=>fmtTemp(v),group:'temp'},
  {id:'dewpt',label:'Dew Point',icon:'💧',color:'#06b6d4',key:'dew_point_2m',fmt:v=>fmtTemp(v),group:'temp'},
  {id:'humidity',label:'Humidity',icon:'💦',color:'#22d3ee',key:'relative_humidity_2m',fmt:v=>v.toFixed(0)+'%',unit:'%',group:'pct'},
  {id:'cloud',label:'Clouds',icon:'☁️',color:'#94a3b8',key:'cloud_cover',fmt:v=>v.toFixed(0)+'%',unit:'%',group:'pct'},
  {id:'precip',label:'Precip',icon:'🌧️',color:'#3b82f6',key:'precipitation',fmt:v=>fmtPrecip(v),bar:true,group:'precip'},
  {id:'precipProb',label:'Rain %',icon:'☂️',color:'#818cf8',key:'precipitation_probability',fmt:v=>v==null?'--':Number(v).toFixed(0)+'%',unit:'%',group:'pct'},
  {id:'wind',label:'Wind',icon:'💨',color:'#10b981',key:'wind_speed_10m',fmt:v=>fmtWind(v),group:'wind'},
  {id:'gust',label:'Gusts',icon:'🌬️',color:'#f59e0b',key:'wind_gusts_10m',fmt:v=>fmtWind(v),group:'wind'},
  {id:'pres',label:'Pressure',icon:'📊',color:'#00e5ff',key:'pressure_msl',fmt:v=>fmtPres(v),group:'pres'},
];
if(!S._trendSel)S._trendSel=['temp','feels'];
function toggleTrendSeries(id){
  const idx=S._trendSel.indexOf(id);
  if(idx>=0)S._trendSel.splice(idx,1);
  else{if(S._trendSel.length>=4)S._trendSel.shift();S._trendSel.push(id)}
  if(S.forecast)renderTrendChartUpdate(S.forecast.hourly);
  if(document.getElementById('trend-zoom'))_trendZoomRender();
}

// v6.93: trend chart zoom. The inline card has to fit a phone's width, which
// caps how much of a 48-hour series can be legible at once — so the enlarged
// view renders the same SVG at a fixed 1180px and lets it scroll sideways,
// which is real magnification rather than just bigger type. Series pills come
// along so you can change what's plotted without closing it, and the whole
// thing re-lays out on rotate (landscape is the good way to read this).
function openTrendZoom(){
  if(!S.forecast||!S.forecast.hourly)return;
  closeTrendZoom();
  const ov=document.createElement('div');
  ov.id='trend-zoom';
  ov.style.cssText='position:fixed;inset:0;z-index:10050;background:rgba(5,8,15,0.97);display:flex;flex-direction:column;padding:10px 8px calc(10px + env(safe-area-inset-bottom,0px));-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)';
  ov.innerHTML=
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-shrink:0">'
    +'<span class="card-title m-0"><span class="icon">📈</span> 48h Trends</span>'
    +'<button onclick="closeTrendZoom()" style="background:none;border:1px solid var(--text-muted);color:var(--text-secondary);font-size:0.8em;padding:4px 12px;border-radius:6px;cursor:pointer">✕ Close</button></div>'
    +'<div id="trend-zoom-pills" style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;flex-shrink:0"></div>'
    +'<div id="trend-zoom-scroll" style="flex:1;min-height:0;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;display:flex;align-items:center">'
    +'<div id="trend-zoom-chart" style="height:100%;display:inline-block"></div></div>'
    +'<div style="font-size:0.6em;color:var(--text-muted);text-align:center;margin-top:6px;font-style:italic;flex-shrink:0">swipe sideways to pan · rotate to landscape for the widest view</div>';
  document.body.appendChild(ov);
  _trendZoomRender();
  S._trendZoomRot=()=>_trendZoomRender();
  window.addEventListener('orientationchange',S._trendZoomRot);
}
function _trendZoomRender(){
  const h=S.forecast&&S.forecast.hourly;if(!h)return;
  const info=get48hData(h);if(!info)return;
  const pills=document.getElementById('trend-zoom-pills');
  if(pills){
    pills.innerHTML=TREND_SERIES.map(s=>{
      const on=S._trendSel.includes(s.id);
      return`<button onclick="toggleTrendSeries('${s.id}')" style="padding:4px 10px;border-radius:12px;border:1px solid ${on?s.color:'#334155'};background:${on?s.color+'22':'transparent'};color:${on?s.color:'#94a3b8'};font-size:0.7em;font-weight:600;cursor:pointer;white-space:nowrap">${s.icon} ${s.label}</button>`;
    }).join('');
  }
  const sc=document.getElementById('trend-zoom-scroll');
  const availW=sc?sc.clientWidth:360,availH=sc?sc.clientHeight:320;
  // Portrait gets a squarer box (3:1) so the chart isn't forced flat, landscape a
  // wide one (5.3:1). Height is capped at 340 regardless: the SVG scales by
  // height, so letting it fill a tall portrait screen would magnify every label
  // along with the plot.
  const vbw=(availW<availH)?900:1600;
  const hpx=Math.max(180,Math.min(availH-4,340));
  const c=document.getElementById('trend-zoom-chart');
  if(c){c.style.height=hpx+'px';c.innerHTML=buildTrendSVG(h,info,vbw)}
}
function closeTrendZoom(){
  const ov=document.getElementById('trend-zoom');
  if(ov)ov.remove();
  if(S._trendZoomRot){window.removeEventListener('orientationchange',S._trendZoomRot);S._trendZoomRot=null}
}
if(typeof window!=='undefined'){
  window.openTrendZoom=openTrendZoom;window.closeTrendZoom=closeTrendZoom;
}
function renderTrendCharts(h){
  if(!h||!h.time)return'';
  const info=get48hData(h);if(!info)return'';
  const pills=TREND_SERIES.map(s=>{
    const on=S._trendSel.includes(s.id);
    return`<button onclick="toggleTrendSeries('${s.id}')" style="padding:3px 8px;border-radius:12px;border:1px solid ${on?s.color:'#334155'};background:${on?s.color+'22':'transparent'};color:${on?s.color:'#94a3b8'};font-size:0.65em;font-weight:600;cursor:pointer;white-space:nowrap">${s.icon} ${s.label}</button>`;
  }).join('');
  return`<div class="card" id="trend-card">
    <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px">${pills}</div>
    <div id="trend-chart-area">${buildTrendSVG(h,info)}</div></div>`;
}
function renderTrendChartUpdate(h){
  const info=get48hData(h);if(!info)return;
  const pills=TREND_SERIES.map(s=>{
    const on=S._trendSel.includes(s.id);
    return`<button onclick="toggleTrendSeries('${s.id}')" style="padding:3px 8px;border-radius:12px;border:1px solid ${on?s.color:'#334155'};background:${on?s.color+'22':'transparent'};color:${on?s.color:'#94a3b8'};font-size:0.65em;font-weight:600;cursor:pointer;white-space:nowrap">${s.icon} ${s.label}</button>`;
  }).join('');
  const card=document.getElementById('trend-card');
  if(card)card.innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px">${pills}</div><div id="trend-chart-area">${buildTrendSVG(h,info)}</div>`;
}
// v6.93: the chart's text was authored in viewBox units against a 600-wide
// viewBox that renders into ~366 CSS px on a phone — a 0.61x squeeze, so a
// font-size of 5 landed at about 3 CSS px. Every label is now scaled through
// fs(), and the side padding actually reserves room for the axis labels, which
// were being drawn outside the viewBox and clipped.
// `big` is the zoom viewBox WIDTH (falsy = the inline card). A 48 h series needs
// a wide, short box in landscape and a squarer one in portrait — a single aspect
// ratio either shrinks the type to nothing or blows it up into billboards.
function buildTrendSVG(h,info,big){
  const sel=S._trendSel.map(id=>TREND_SERIES.find(s=>s.id===id)).filter(Boolean);
  if(!sel.length)return'<div style="text-align:center;color:var(--text-muted);font-size:0.8em;padding:20px">Select data series above</div>';
  const FSC=big?2.3:1.95;
  const fs=n=>+(n*FSC).toFixed(1);
  const W=big||600,H=big?300:190,PAD_L=big?46:26,PAD_R=big?52:30,PAD_T=big?30:22,PAD_B=big?34:26;
  const cW=W-PAD_L-PAD_R,cH=H-PAD_T-PAD_B;
  const {start,end,nowIdx,count}=info;
  if(count<4)return'';
  const hasBars=sel.some(s=>s.bar);
  const lineData=sel.filter(s=>!s.bar);
  const barData=sel.filter(s=>s.bar);
  // big mode is sized by HEIGHT and overflows sideways into a scroll container;
  // scaling by width would just magnify the labels along with the plot
  let svg=`<svg viewBox="0 0 ${W} ${H}" style="${big?'height:100%;width:auto;max-width:none':'width:100%;height:auto'};display:block">`;
  svg+=`<defs><linearGradient id="tg-now" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="rgba(0,229,255,0.15)"/><stop offset="100%" stop-color="rgba(0,229,255,0)"/></linearGradient></defs>`;
  for(let g=0;g<=4;g++){
    const y=PAD_T+cH*(g/4);
    svg+=`<line x1="${PAD_L}" y1="${y}" x2="${W-PAD_R}" y2="${y}" stroke="rgba(148,163,184,0.1)" stroke-width="0.5"/>`;
  }
  const nowX=PAD_L+(nowIdx/(count-1))*cW;
  svg+=`<rect x="${PAD_L}" y="${PAD_T}" width="${nowX-PAD_L}" height="${cH}" fill="rgba(148,163,184,0.03)"/>`;
  svg+=`<line x1="${nowX}" y1="${PAD_T-4}" x2="${nowX}" y2="${H-PAD_B}" stroke="rgba(0,229,255,0.5)" stroke-width="1" stroke-dasharray="3,2"/>`;
  svg+=`<text x="${nowX}" y="${PAD_T-6}" fill="#00e5ff" font-size="${fs(7)}" font-weight="700" text-anchor="middle">NOW</text>`;
  // v5.84: day-boundary lines — a faint vertical rule + weekday label at each local
  // midnight across the window, so you can tell which day each part of the trend is.
  {
    let _pd=null;
    for(let i=0;i<count;i++){
      const _d=new Date(h.time[start+i]);
      const _dk=_d.toDateString();
      if(_pd!==null&&_dk!==_pd){
        const dx=PAD_L+(i/(count-1))*cW;
        svg+=`<line x1="${dx.toFixed(1)}" y1="${PAD_T}" x2="${dx.toFixed(1)}" y2="${H-PAD_B}" stroke="rgba(148,163,184,0.22)" stroke-width="0.75" stroke-dasharray="2,2"/>`;
        svg+=`<text x="${(dx+2).toFixed(1)}" y="${(PAD_T+7).toFixed(1)}" fill="#7c8aa0" font-size="${fs(6)}" font-weight="700">${_d.toLocaleDateString(undefined,{weekday:'short'})}</text>`;
      }
      _pd=_dk;
    }
  }
  const groups=new Map();
  sel.forEach(s=>{const g=s.group||s.id;if(!groups.has(g))groups.set(g,[]);groups.get(g).push(s)});
  const groupKeys=[...groups.keys()];
  const scales=new Map();
  groupKeys.forEach(g=>{
    const series=groups.get(g);
    let allVals=[];
    series.forEach(s=>{
      const arr=h[s.key];
      if(arr)for(let i=start;i<end;i++){if(arr[i]!=null)allVals.push(arr[i])}
    });
    if(!allVals.length)allVals=[0,1];
    let mn=Math.min(...allVals),mx=Math.max(...allVals);
    const rng=mx-mn||1;
    mn-=rng*0.1;mx+=rng*0.1;
    scales.set(g,{mn,mx,rng:mx-mn||1});
  });
  if(barData.length){
    const sc=scales.get(barData[0].group);
    barData.forEach(s=>{
      const arr=h[s.key];if(!arr)return;
      const bw=cW/count*0.7;
      for(let i=0;i<count;i++){
        const v=arr[start+i];if(v==null||v<=0)continue;
        const x=PAD_L+(i/(count-1))*cW-bw/2;
        const ht=Math.max(2,((v-0)/(sc.mx-0||1))*cH);
        const y=PAD_T+cH-ht;
        const isPast=i<nowIdx;
        svg+=`<rect x="${x}" y="${y}" width="${bw}" height="${ht}" rx="1" fill="${s.color}" opacity="${isPast?0.7:0.35}"/>`;
      }
    });
  }
  lineData.forEach((s,si)=>{
    const arr=h[s.key];if(!arr)return;
    const sc=scales.get(s.group);
    const pts=[];
    for(let i=0;i<count;i++){
      const v=arr[start+i];if(v==null)continue;
      const x=PAD_L+(i/(count-1))*cW;
      const y=PAD_T+cH-((v-sc.mn)/sc.rng)*cH;
      pts.push({x,y,v,i});
    }
    if(pts.length<2)return;
    const pastPts=pts.filter(p=>p.i<=nowIdx);
    const futPts=pts.filter(p=>p.i>=nowIdx);
    if(pastPts.length>=2){
      const d=pastPts.map((p,j)=>(j===0?`M${p.x.toFixed(1)},${p.y.toFixed(1)}`:`L${p.x.toFixed(1)},${p.y.toFixed(1)}`)).join(' ');
      svg+=`<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if(futPts.length>=2){
      const d=futPts.map((p,j)=>(j===0?`M${p.x.toFixed(1)},${p.y.toFixed(1)}`:`L${p.x.toFixed(1)},${p.y.toFixed(1)}`)).join(' ');
      svg+=`<path d="${d}" fill="none" stroke="${s.color}" stroke-width="1.5" stroke-dasharray="4,3" stroke-linecap="round" opacity="0.5"/>`;
    }
    const dayBuckets=new Map();
    pts.forEach(p=>{
      const dt=new Date(h.time[start+p.i]);
      const dk=dt.toDateString();
      if(!dayBuckets.has(dk))dayBuckets.set(dk,{hi:p,lo:p});
      const b=dayBuckets.get(dk);
      if(p.v>b.hi.v)b.hi=p;
      if(p.v<b.lo.v)b.lo=p;
    });
    const usedPts=new Set();
    dayBuckets.forEach(b=>{
      const hiK=b.hi.i+':hi',loK=b.lo.i+':lo';
      if(!usedPts.has(hiK)){
        usedPts.add(hiK);
        const tx=b.hi.x+5>W-PAD_R-30?b.hi.x-30:b.hi.x+5;
        svg+=`<circle cx="${b.hi.x.toFixed(1)}" cy="${b.hi.y.toFixed(1)}" r="3" fill="${s.color}" stroke="#0f172a" stroke-width="1"/>`;
        svg+=`<text x="${tx.toFixed(1)}" y="${(b.hi.y-5).toFixed(1)}" fill="${s.color}" font-size="${fs(6.5)}" font-weight="700">▲${s.fmt(b.hi.v)}</text>`;
      }
      if(Math.abs(b.lo.i-b.hi.i)>2&&!usedPts.has(loK)){
        usedPts.add(loK);
        const tx=b.lo.x+5>W-PAD_R-30?b.lo.x-30:b.lo.x+5;
        svg+=`<circle cx="${b.lo.x.toFixed(1)}" cy="${b.lo.y.toFixed(1)}" r="3" fill="${s.color}" stroke="#0f172a" stroke-width="1"/>`;
        svg+=`<text x="${tx.toFixed(1)}" y="${(b.lo.y+10).toFixed(1)}" fill="${s.color}" font-size="${fs(6.5)}" font-weight="700" opacity="0.7">▼${s.fmt(b.lo.v)}</text>`;
      }
    });
  });
  const nowLabels=[];
  lineData.forEach(s=>{
    const arr=h[s.key];if(!arr)return;
    const sc=scales.get(s.group);
    const v=arr[start+nowIdx];if(v==null)return;
    const y=PAD_T+cH-((v-sc.mn)/sc.rng)*cH;
    nowLabels.push({y,color:s.color,label:s.fmt(v),id:s.id});
  });
  barData.forEach(s=>{
    const arr=h[s.key];if(!arr)return;
    const sc=scales.get(s.group);
    const v=arr[start+nowIdx];if(v==null)return;
    const ht=Math.max(2,((v-0)/(sc.mx-0||1))*cH);
    const y=PAD_T+cH-ht;
    nowLabels.push({y,color:s.color,label:s.fmt(v),id:s.id});
  });
  if(nowLabels.length){
    nowLabels.sort((a,b)=>a.y-b.y);
    const LBL_H=9;
    const minY=PAD_T+2,maxY=H-PAD_B-4;
    const placed=[];
    nowLabels.forEach(nl=>{
      let py=nl.y;
      for(const prev of placed){
        if(py<prev+LBL_H&&py>prev-LBL_H)py=prev+LBL_H;
      }
      if(py<minY)py=minY;
      if(py>maxY)py=maxY;
      placed.push(py);
      const tx=nowX+5;
      svg+=`<circle cx="${nowX.toFixed(1)}" cy="${nl.y.toFixed(1)}" r="2.5" fill="${nl.color}" stroke="#0f172a" stroke-width="0.8"/>`;
      svg+=`<text x="${tx.toFixed(1)}" y="${(py+2.5).toFixed(1)}" fill="${nl.color}" font-size="${fs(7)}" font-weight="700" text-shadow="0 0 3px #000">${nl.label}</text>`;
    });
  }
  if(groupKeys.length>1||(lineData.length>0&&barData.length>0)){
    // v6.93: pushed clear of the top gridline and the ".10 in" axis label it used
    // to overprint, and spaced for the larger type
    let lx=PAD_L+6,ly=PAD_T+fs(6)+6;
    sel.forEach(s=>{
      svg+=`<rect x="${lx}" y="${(ly-fs(6)*0.75).toFixed(1)}" width="10" height="3" rx="1" fill="${s.color}"/>`;
      svg+=`<text x="${lx+14}" y="${ly.toFixed(1)}" fill="${s.color}" font-size="${fs(6)}" font-weight="600">${s.label}</text>`;
      ly+=fs(6)+4;
    });
  }
  const fmtHr=d=>fmtHrLabel(d);
  const labelCount=7;
  for(let li=0;li<labelCount;li++){
    const idx=Math.round(li*(count-1)/(labelCount-1));
    const t=new Date(h.time[start+idx]);
    const x=PAD_L+(idx/(count-1))*cW;
    svg+=`<text x="${x}" y="${H-PAD_B/3}" fill="#64748b" font-size="${fs(6)}" text-anchor="middle">${idx===nowIdx?'Now':fmtHr(t)}</text>`;
  }
  const yLabels=groupKeys.length<=2?groupKeys:[groupKeys[0]];
  yLabels.forEach((g,gi)=>{
    const sc=scales.get(g);
    const isRight=gi>0;
    [0,0.5,1].forEach(f=>{
      const v=sc.mn+sc.rng*f;
      const y=PAD_T+cH-f*cH;
      const s=groups.get(g)[0];
      const label=s.fmt(v);
      if(isRight)svg+=`<text x="${W-PAD_R+2}" y="${y+2}" fill="#475569" font-size="${fs(5)}" text-anchor="start">${label}</text>`;
      else svg+=`<text x="${PAD_L-2}" y="${y+2}" fill="#475569" font-size="${fs(5)}" text-anchor="end">${label}</text>`;
    });
  });
  svg+=`</svg>`;
  return svg;
}
function initPrecipTaps(){
  document.querySelectorAll('.hourly-chart').forEach(chart=>{
    chart.addEventListener('click',e=>{
      const bar=e.target.closest('.hourly-bar');
      if(!bar)return;
      const wasActive=bar.classList.contains('tapped');
      chart.querySelectorAll('.hourly-bar').forEach(b=>b.classList.remove('tapped'));
      if(!wasActive)bar.classList.add('tapped');
    });
  });
}

function _tempToColor(tempC){
  var f=S.tempUnit===0?(tempC*9/5+32):tempC;
  if(f<=32)return'#4FC3F7';
  if(f<=50)return'#29B6F6';
  if(f<=60)return'#26C6DA';
  if(f<=68)return'#66BB6A';
  if(f<=75)return'#FFA726';
  if(f<=85)return'#FF7043';
  if(f<=95)return'#EF5350';
  return'#E53935';
}
function renderHourlyForecast(h,d){
  if(!h||!h.time)return'';
  const now=new Date();
  const nowIdx=h.time.findIndex(t=>new Date(t)>=now);
  const startIdx=Math.max(0,nowIdx<0?0:nowIdx);
  const hours=Math.min(72,h.time.length-startIdx);
  if(hours<1)return'<div class="card"><p style="color:var(--text-muted);text-align:center;padding:16px">No hourly data available</p></div>';
  const sunrise=d&&d.sunrise?d.sunrise:[];
  const sunset=d&&d.sunset?d.sunset:[];
  function isNight(t){
    const dt=new Date(t);
    const dayStr=t.slice(0,10);
    for(let i=0;i<(d.time||[]).length;i++){
      if(d.time[i]===dayStr){
        const sr=sunrise[i]?new Date(sunrise[i]):null;
        const ss=sunset[i]?new Date(sunset[i]):null;
        if(sr&&ss)return dt<sr||dt>ss;
      }
    }
    const hr=dt.getHours();return hr<6||hr>20;
  }
  let temps=[];
  for(let n=0;n<hours;n++){temps.push(h.temperature_2m[startIdx+n])}
  const minT=Math.min(...temps),maxT=Math.max(...temps);
  const range=maxT-minT||1;
  let lastDay='';
  let items='';
  for(let n=0;n<hours;n++){
    const i=startIdx+n;
    const t=h.time[i];
    const dt=new Date(t);
    const dayStr=dt.toLocaleDateString('en',{weekday:'short',month:'short',day:'numeric'});
    if(dayStr!==lastDay){
      lastDay=dayStr;
      const isToday=dt.toDateString()===now.toDateString();
      const isTomorrow=dt.toDateString()===new Date(now.getTime()+86400000).toDateString();
      const label=isToday?'Today':isTomorrow?'Tomorrow':dayStr;
      items+=`<div class="hbar-day-label">${label}</div>`;
    }
    const hrStr=fmtHrLabel(dt);
    const tempC=h.temperature_2m[i];
    const precip=h.precipitation_probability?h.precipitation_probability[i]:0;
    const precipMm=h.precipitation?h.precipitation[i]:0;
    const precipShow=precip>0?precip+'%':(precipMm>0?fmtPrecip(precipMm):'');
    const wCode=h.weather_code?h.weather_code[i]:0;
    const isD=h.is_day?h.is_day[i]===1:!isNight(t);
    const pct=20+((tempC-minT)/range)*80;
    const col=_tempToColor(tempC);
    items+=`<div class="hbar-col${!isD?' hbar-night':''}">
      <div class="hbar-temp">${fmtTempShort(tempC)}</div>
      <div class="hbar-icon">${animEmoji(wCode,isD,'1.2em')}</div>
      <div class="hbar-bar-wrap"><div class="hbar-bar" style="height:${pct}%;background:${col}"></div></div>
      ${precipShow?`<div class="hbar-precip">💧<br>${precipShow}</div>`:`<div class="hbar-precip-empty"></div>`}
      <div class="hbar-time">${n===0?tStr('Now'):hrStr}</div>
    </div>`;
  }
  return`<div class="card"><div class="card-title"><span class="icon">🕐</span> Hourly Forecast — Next 72h</div>
    <div class="hbar-scroll">${items}</div></div>`;
}
function _fmtSecondary(c){return S.tempUnit===0?'('+c.toFixed(0)+'°C)':'('+cToF(c)+'°F)'}
function _nwsCondToIcon(short,isDaytime){
  const nwsCondMap={'sunny':'clear-day','clear':'clear-night','mostly sunny':'few-clouds-day','mostly clear':'few-clouds-night','partly sunny':'partly-cloudy-day','partly cloudy':'partly-cloudy-night','mostly cloudy':'overcast','cloudy':'overcast','overcast':'overcast',
    'rain':'rain','showers':'few-clouds-day-rain','chance rain':'few-clouds-day-rain','slight chance rain':'few-clouds-day-rain','thunderstorms':'thunderstorm','chance thunderstorms':'thunderstorm','snow':'snow','chance snow':'partly-cloudy-day-snow','fog':'fog','haze':'haze','windy':'overcast','hot':'clear-day','cold':'snow'};
  const sh=(short||'').toLowerCase();let cond=isDaytime?'partly-cloudy-day':'partly-cloudy-night';
  for(const[k,c]of Object.entries(nwsCondMap)){if(sh.includes(k)){cond=c;break}}
  return cond;
}
function _isSevere(short){const s=(short||'').toLowerCase();return s.includes('severe')||s.includes('tornado')||s.includes('thunderstorm')||s.includes('t-storm')||s.includes('hurricane')||s.includes('tropical')}
function _wxTags(short){const tags=[];const s=(short||'').toLowerCase();if(s.includes('thunderstorm')||s.includes('t-storm'))tags.push('Thunderstorm');if(s.includes('tornado'))tags.push('Tornado');if(s.includes('hail'))tags.push('Hail');if(s.includes('snow'))tags.push('Snow');if(s.includes('ice')||s.includes('freezing'))tags.push('Ice');if(s.includes('flood'))tags.push('Flooding');return tags}

function _renderFcPeriodCol(p,label,icon,isNight){
  if(!p)return'';
  const tempC=p.unit==='F'?(p.temp-32)*5/9:p.temp;
  const tempMain=fmtTempShort(tempC);
  const tempSec=_fmtSecondary(tempC);
  const cond=_nwsCondToIcon(p.short,!isNight);
  const em=getWeatherIcon(cond,'1.2em');
  const rain=p.precip||0;
  return`<div class="fc-col">
    <div class="fc-col-label">${icon} ${label}</div>
    <div class="fc-col-icon">${em}</div>
    <div class="fc-col-temp">${tempMain} <span class="fc-sec">${tempSec}</span></div>
    <div class="fc-col-desc">${p.short}</div>
    <div class="fc-col-wind">Wind: ${p.wind} ${p.windDir}</div>
    ${rain>0?`<div class="fc-col-rain">💧 ${rain}%</div>`:''}
  </div>`;
}

function renderDailyForecast(d,tz){
  if(!d||!d.time)return'';
  let safeTz;
  try{Intl.DateTimeFormat('en',{timeZone:tz});safeTz=tz}catch(e){safeTz=undefined}
  let todayStr;
  try{
    const parts=new Intl.DateTimeFormat('en-CA',{timeZone:safeTz,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    todayStr=parts.find(p=>p.type==='year').value+'-'+parts.find(p=>p.type==='month').value+'-'+parts.find(p=>p.type==='day').value;
  }catch(e){
    const n=new Date();todayStr=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');
  }
  let todayIdx=d.time.indexOf(todayStr);
  if(todayIdx<0){todayIdx=d.time.findIndex(t=>t>=todayStr);if(todayIdx<0)todayIdx=0}
  const futureTime=d.time.slice(todayIdx);
  const allLos=[],allHis=[];
  futureTime.forEach((t,vi)=>{const oi=todayIdx+vi;allLos.push(d.temperature_2m_min[oi]);allHis.push(d.temperature_2m_max[oi])});
  const weekMin=Math.min(...allLos),weekMax=Math.max(...allHis);
  const weekRange=weekMax-weekMin||1;
  const initShow=5;
  const rows=futureTime.map((t,vi)=>{
    const oi=todayIdx+vi;
    const [yy,mm,dd]=t.split('-').map(Number);
    const dt=new Date(Date.UTC(yy,mm-1,dd,12,0,0));
    const dayAbbr=t===todayStr?tStr('Today'):dt.toLocaleDateString(_curLang||'en',{weekday:'short',timeZone:'UTC'});
    const dateNum=dd;
    const hiC=d.temperature_2m_max[oi],loC=d.temperature_2m_min[oi];
    const rain=d.precipitation_probability_max?d.precipitation_probability_max[oi]:0;
    const code=d.weather_code[oi];
    const severe=(code>=95);
    const emDay=animEmoji(code,true,'1.4em');
    const loCol=_tempToColor(loC),hiCol=_tempToColor(hiC);
    const leftPct=0;
    const widthPct=100;
    const hidden=vi>=initShow?' style="display:none" data-fc-extra':'';
    return`<div class="dbar-row" onclick="toggleDailyDetail(this,${oi})"${hidden}>
      <div class="dbar-day"><span class="dbar-day-name">${dayAbbr}</span><span class="dbar-day-date">${dateNum}</span></div>
      <div class="dbar-icon">${emDay}${severe?'<span class="dbar-severe">⚠</span>':''}</div>
      <div class="dbar-rain">${rain>0?'💧'+rain+'%':''}</div>
      <div class="dbar-lo">${fmtTempShort(loC)}</div>
      <div class="dbar-track"><div class="dbar-range" style="left:${leftPct}%;width:${Math.max(widthPct,4)}%;background:linear-gradient(90deg,${loCol},${hiCol})"></div></div>
      <div class="dbar-hi">${fmtTempShort(hiC)}</div>
    </div><div id="fc-detail-${oi}" style="display:none"></div>`;
  }).join('');
  const showMore=futureTime.length>initShow?`<div class="fc-show-more" id="fc-show-more" onclick="toggleFcMore()">Show More ▾</div>`:'';
  return`<div class="card"><div class="card-title"><span class="icon">📊</span> ${tStr('This Week')}</div>${rows}${showMore}</div>`;
}
function toggleFcMore(){
  const extras=document.querySelectorAll('[data-fc-extra]');
  const btn=document.getElementById('fc-show-more');
  if(!extras.length)return;
  const hidden=extras[0].style.display==='none';
  extras.forEach(el=>{el.style.display=hidden?'':'none';if(!hidden){const nb=el.nextElementSibling;if(nb&&nb.id&&nb.id.startsWith('fc-detail-'))nb.style.display='none';el.classList.remove('dbar-row-active')}});
  if(btn)btn.innerHTML=hidden?'Show Less ▴':'Show More ▾';
}
function toggleNwsFcMore(){
  const extras=document.querySelectorAll('[data-nws-extra]');
  const btn=document.getElementById('nws-show-more');
  if(!extras.length)return;
  const hidden=extras[0].style.display==='none';
  extras.forEach(el=>el.style.display=hidden?'':'none');
  if(btn)btn.innerHTML=hidden?'Show Less ▴':'Show More ▾';
}
function toggleDailyDetail(el,idx){
  const d=S.forecast&&S.forecast.daily;if(!d)return;
  const box=document.getElementById('fc-detail-'+idx);
  if(!box)return;
  if(box.style.display!=='none'){box.style.display='none';el.classList.remove('dbar-row-active');return}
  const rain=d.precipitation_probability_max?d.precipitation_probability_max[idx]:0;
  const precip=d.precipitation_sum?d.precipitation_sum[idx]:0;
  const wind=d.wind_speed_10m_max?d.wind_speed_10m_max[idx]:0;
  const sunrise=d.sunrise?fmtClockShort(new Date(d.sunrise[idx])):'—';
  const sunset=d.sunset?fmtClockShort(new Date(d.sunset[idx])):'—';
  const hiC=d.temperature_2m_max[idx],loC=d.temperature_2m_min[idx];
  box.innerHTML=`<div class="forecast-detail">
    <div class="fd-row"><span>🌡️ ${tStr('High / Low')}</span><span class="fw600"><span style="color:var(--accent-red)">${fmtTemp(hiC)}</span> / <span class="c-cyan">${fmtTemp(loC)}</span></span></div>
    <div class="fd-row"><span>💧 ${tStr('Rain Chance')}</span><span class="fw600">${rain}%</span></div>
    <div class="fd-row"><span>🌧️ ${tStr('Precipitation')}</span><span class="fw600">${fmtPrecip(precip)}</span></div>
    <div class="fd-row"><span>💨 ${tStr('Max Wind')}</span><span class="fw600">${fmtWind(wind)}</span></div>
    <div class="fd-row"><span>🌅 ${tStr('Sunrise')}</span><span class="fw600">${sunrise}</span></div>
    <div class="fd-row"><span>🌇 ${tStr('Sunset')}</span><span class="fw600">${sunset}</span></div>
  </div>`;
  box.style.display='';
  el.classList.add('dbar-row-active');
  if(_curLang!=='en')setTimeout(quickTranslate,100);
}

function renderNWSForecast(periods){
  if(!periods||!periods.length)return'';
  S._nwsPeriods=periods;
  const dayPairs=[];
  for(let i=0;i<periods.length;i++){
    const p=periods[i];
    if(p.isDaytime!==false){
      const night=periods[i+1]&&periods[i+1].isDaytime===false?periods[i+1]:null;
      dayPairs.push({day:p,night,idx:i});
      if(night)i++;
    }else{
      dayPairs.push({day:null,night:p,idx:i});
    }
  }
  const initShow=4;
  const cards=dayPairs.map((pair,pi)=>{
    const p=pair.day||pair.night;
    const dayName=p.name.replace(/ Night$/,'').replace(/This /,'');
    const dayShort=pair.day?pair.day.short:'';
    const nightShort=pair.night?pair.night.short:'';
    const combined=dayShort+' '+nightShort;
    const severe=_isSevere(combined);
    const tags=_wxTags(combined);
    const hidden=pi>=initShow?' style="display:none" data-nws-extra':'';
    return`<div class="fc-day-card"${hidden}>
      <div class="fc-day-header">
        <span class="fc-day-name">${dayName}</span>
        ${severe?'<span class="fc-severe-badge">⚠ POSSIBLE SEVERE</span>':''}
      </div>
      ${tags.length?'<div class="fc-tags">'+tags.map(t=>'<span class="fc-tag">'+getWeatherIcon('thunderstorm','0.75em')+' '+t+'</span>').join('')+'</div>':''}
      <div class="fc-cols">
        ${_renderFcPeriodCol(pair.day,'Day','☀️',false)}
        ${_renderFcPeriodCol(pair.night,'Night','🌙',true)}
      </div>
      <div class="fc-detail-toggle" onclick="toggleNWSDetail(this,${pair.idx})">Show Details</div>
      <div class="fc-detail-body" id="nws-detail-${pair.idx}" style="display:none"></div>
    </div>`;
  }).join('');
  const showMore=dayPairs.length>initShow?`<div class="fc-show-more" id="nws-show-more" onclick="toggleNwsFcMore()">Show More ▾</div>`:'';
  return`<div class="card"><div class="card-title"><span class="icon">📊</span> NWS Forecast</div>${cards}${showMore}
    <div style="text-align:right;font-size:0.55em;color:var(--text-muted);margin-top:4px;padding-right:4px">Source: National Weather Service</div></div>`;
}
function toggleNWSDetail(el,idx){
  const periods=S._nwsPeriods;if(!periods)return;
  const box=document.getElementById('nws-detail-'+idx);
  if(!box)return;
  if(box.style.display!=='none'){box.style.display='none';el.textContent='Show Details';return}
  const p=periods[idx];
  const tempC=p.unit==='F'?(p.temp-32)*5/9:p.temp;
  const n=periods[idx+1]&&periods[idx+1].isDaytime===false?periods[idx+1]:null;
  const nightDetail=n?`<div style="font-size:0.8em;color:var(--text-secondary);margin-top:8px;line-height:1.4;border-top:1px solid var(--border-subtle);padding-top:8px"><b>${n.name}:</b> ${n.detail}</div>`:'';
  box.innerHTML=`<div class="forecast-detail">
    <div class="fd-row"><span>🌡️ Temperature</span><span class="fw600">${fmtTemp(tempC)}</span></div>
    <div class="fd-row"><span>💨 Wind</span><span class="fw600">${p.wind} ${p.windDir}</span></div>
    ${p.precip>0?`<div class="fd-row"><span>💧 Rain Chance</span><span class="fw600">${p.precip}%</span></div>`:''}
    <div style="font-size:0.8em;color:var(--text-secondary);margin-top:8px;line-height:1.4;border-top:1px solid var(--border-subtle);padding-top:8px">${p.detail}</div>
    ${nightDetail}
  </div>`;
  box.style.display='';
  el.textContent='Hide Details';
}

// No-op — arrow is now driven purely by forecast spread trend at render time.
function updateWeatherCloudBaseColor(){}


// ===== Rain Clock (RainAware-style 0-180 min circular precip dial) =====
function _nextRainHourFromForecast(){
  const h=S._hourlyData;
  if(!h||!h.time||!h.precipitation)return null;
  const now=Date.now();
  let startIdx=h.time.findIndex(t=>new Date(t).getTime()>=now-1800000);
  if(startIdx<0)return null;
  const end=Math.min(startIdx+36,h.time.length);
  for(let i=startIdx;i<end;i++){
    const mm=h.precipitation[i];
    if(mm!=null&&Number.isFinite(Number(mm))&&Number(mm)>=0.1){
      const t=new Date(h.time[i]).getTime();
      return{mins:Math.max(0,Math.round((t-now)/60000)),mm:Number(mm),time:t};
    }
  }
  return null;
}

// v4.57: Rain Clock shrunk back to 3 hours (180 minutes), radar-only.
// User explicitly asked: dial should be driven by actual radar and winds
// aloft, not Open-Meteo forecast. The 3-12h forecast overlay introduced in
// v4.46 was too eager to paint forecast arcs even when radar showed nothing,
// AND had a startup timing race where OM hadn't loaded but the dial drew
// anyway. Solution: trim the dial to the radar advection horizon, keep the
// expected-rainfall amount in the center (now a 3-hour total — radar-derived
// when ready, OM fallback otherwise), and leave the 36-hour bar chart below
// to carry the forecast story.
const _RC_TOTAL_MIN=180;
// v4.65: sourced from the shared STORM_MIN_DBZ (15) so the Rain Clock MATCHES
// the Storms-tab cards' floor instead of using its own stricter cutoff (was 25).
// v5.85: the rain-clock floors are now the user-configurable rain floor
// (getRainFloorDbz(), default 25 dBZ), read live at each use site below so a
// Settings change takes effect on the next render. Was a fixed STORM_MIN_DBZ const.
// v4.81: forecast-fallback intensity floor. The forecast dial (shown when NO
// storms are inbound) used to paint any measurable rain (floor ~1 dBZ), so it
// read "raining for hours" even for trace/drizzle. This floor (~28 dBZ ≈
// 0.08 in/hr, light-moderate) hides drizzle while still showing real rain.
// Both rings share the same user rain floor now (getRainFloorDbz()).
// v4.66: intensity-scaled Rain Clock cell radius. Mirrors the Storms-tab cone
// base width clamp((dbz-20)/15,0,3) but with a 0.2 mi floor so even a light
// ~20 dBZ cell has a small but non-zero footprint (~0.2 mi), scaling up to
// ~3 mi for a 60+ dBZ core. Replaces the old flat 1.5 mi radius the dial used
// for every cell regardless of intensity.
function _rcCellRadiusMi(dbz){
  return Math.max(0.2,Math.min(3,(dbz-20)/15));
}
// v4.66: plain-language intensity word for the Rain Clock summary line.
function _rcIntensityWord(dbz){
  if(dbz<30)return'Light';
  if(dbz<40)return'Moderate';
  if(dbz<50)return'Heavy';
  return'Intense';
}
// v4.70: DYNAMIC dial span. The dial used to be a fixed 3-hour (180 min) face,
// so any storm arriving after 3 h was pinned to the edge and several inbound
// cards weren't drawn at their real positions. Now we pick the smallest "nice"
// span (1h…12h) that still contains the furthest inbound storm, so EVERY inbound
// card is drawn where it actually arrives. Buckets are chosen so span/6 (the gap
// between the 6 clock labels) stays a clean number. v5.85: when there's no inbound
// rain, fall back to the FULL 12 h window (was 3 h) so the dial always shows up to
// 12 h of context — with or without rain inbound — per the user's request.
const _RC_SPAN_BUCKETS=[60,120,180,240,360,480,720];
const _RC_IDLE_SPAN=720; // v5.85: idle/empty dial span (12 h). Was _RC_TOTAL_MIN (3 h).
function _rcPickSpan(maxEtaMin){
  if(!(maxEtaMin>0))return _RC_IDLE_SPAN;
  for(const b of _RC_SPAN_BUCKETS){if(maxEtaMin<=b)return b}
  return 720; // cap at 12 h; anything further is pinned to the edge (rare)
}
// v4.70: offset label for a dial position. v4.71: reformatted to read as the
// parenthetical under the wall-clock time, e.g. 0→"now", 30→"+30 min",
// 80→"+1:20 hrs", 120→"+2:00 hrs". Used for the 6 outer clock labels.
function _rcOffLabel(min){
  if(min<=0)return'now';
  if(min<60)return'+'+Math.round(min)+' min';
  const h=Math.floor(min/60),m=Math.round(min%60);
  return '+'+h+':'+String(m).padStart(2,'0')+' hrs';
}
// v4.70: compact span label for the card title, e.g. 60→"1h", 180→"3h",
// 720→"12h", 45→"45m".
function _rcSpanLabel(min){
  if(min<60)return Math.round(min)+'m';
  const h=min/60;
  return (Number.isInteger(h)?h:(Math.round(h*10)/10))+'h';
}
// v5.x: hourly FORECAST rain mapped to dial minutes — shared by the inner
// forecast ring (renderRainClock) and the radar-empty fallback below. Each rainy
// hour -> {start,end} minutes-from-now + an intensity dBZ (mm/hr via Marshall-
// Palmer). Light-moderate+ only, 12 h horizon, current hour included.
// v6.89: `strict` keeps the old radar-strength gate (used by the radar-empty
// FALLBACK, which promotes forecast hours into real dial windows). The inner
// forecast RING passes strict=false, because gating it on getRainFloorDbz()
// was silently deleting most forecast rain:
//   getRainFloorDbz() defaults to 25 dBZ, and Marshall-Palmer puts 1 mm/h at
//   23 dBZ — so an hour needed >1.1 mm to survive. Worse, the two numbers
//   aren't comparable: radar dBZ is an INSTANTANEOUS rate while Open-Meteo's
//   hourly precipitation is an hour's ACCUMULATION, whose peak rate typically
//   runs several times the hourly mean. A 0.8 mm hour is real rain that the
//   ring was throwing away. The ring now shows every hour above the
//   measurable-precip floor and still colours it by its true converted dBZ,
//   so a drizzle hour reads green rather than being promoted or hidden.
function _rcForecastHours(strict){
  const h=S._hourlyData;
  if(!h||!h.time||!h.precipitation||!h.time.length)return [];
  const nowMs=Date.now();
  const FC_FLOOR_MM=0.1;
  const out=[];
  for(let i=0;i<h.time.length;i++){
    const ts=new Date(h.time[i]).getTime();
    if(isNaN(ts))continue;
    const offMin=(ts-nowMs)/60000;
    if(offMin<-60||offMin>720)continue;
    const raw=h.precipitation[i];
    if(raw==null||!Number.isFinite(Number(raw)))continue;
    const mm=Number(raw);
    if(mm<FC_FLOOR_MM)continue;
    const dbz=Math.round(_precipMmToDbz(mm));
    if(strict!==false&&dbz<getRainFloorDbz())continue;
    out.push({start:Math.max(0,offMin),end:offMin+60,dbz,mm});
  }
  return out;
}

// v5.x: dial SPAN mode. 'forecast' (default) grows the span so the inner forecast
// ring is always visible; 'radar' keeps the span sized to the nearest radar storm
// (the most readable nowcast). Toggled from the chip in the dial legend.
function _rcSpanMode(){return localStorage.getItem('st_rcSpanMode')||'forecast'}
function _rcToggleSpanMode(){localStorage.setItem('st_rcSpanMode',_rcSpanMode()==='forecast'?'radar':'forecast');if(typeof renderRainClock==='function')renderRainClock()}
if(typeof window!=='undefined')window._rcToggleSpanMode=_rcToggleSpanMode;

function _rainClockProject(){
  const out={ready:false,minutes:new Array(_RC_TOTAL_MIN+1).fill(0),windows:[],
    nearest:null,stale:false,motionUnknown:false,noLoc:false,empty:false,
    forecastReady:false,loading:false,totalMm:0,radarReady:false};
  if(S.lat==null||S.lon==null){out.noLoc=true;return out}
  const hasWeather=!!S._lastWeatherData;
  const pts=S._rawScanPts||[];
  const coverage=S._lastRadarCoverage;
  const sameCoverage=coverage&&Math.abs(coverage.lat-S.lat)<0.00001&&Math.abs(coverage.lon-S.lon)<0.00001;
  const completeCoverage=!!(sameCoverage&&coverage.total>0&&coverage.failed===0);
  const hasRadar=pts.length>0||completeCoverage;
  out.radarPartial=!!(sameCoverage&&coverage.failed>0&&coverage.failed<coverage.total);
  out.radarFilled=!!(sameCoverage&&coverage.filled>0);
  const h=S._hourlyData;
  const forecastNow=Date.now();
  let knownForecastHours=0,missingForecastHours=0;
  if(h&&h.time&&h.precipitation){
    for(let i=0;i<h.time.length;i++){
      const ts=new Date(h.time[i]).getTime();
      if(!Number.isFinite(ts)||ts<forecastNow-30*60000||ts>forecastNow+12*3600000)continue;
      const v=h.precipitation[i];
      if(v==null||!Number.isFinite(Number(v)))missingForecastHours++;
      else knownForecastHours++;
    }
  }
  const haveHourly=knownForecastHours>0;
  out.forecastPartial=knownForecastHours>0&&missingForecastHours>0;
  out.knownForecastHours=knownForecastHours;
  out.missingForecastHours=missingForecastHours;
  // v4.46: loading state — don't say "all clear" when nothing has loaded yet.
  if(!hasWeather&&!hasRadar&&!haveHourly){out.loading=true;return out}
  const radarStale=hasRadar&&S.scanTime&&(Date.now()-S.scanTime)>15*60000;
  const mv=(typeof steeringNow==='function')?steeringNow():S.stormMovement;   // v7.33
  const MIN_DBZ=getRainFloorDbz();
  let vx=0,vy=0,haveMv=false;
  if(mv&&mv.speed>1&&mv.direction!=null){
    const th=mv.direction*Math.PI/180;
    vx=mv.speed*Math.sin(th);
    vy=mv.speed*Math.cos(th);
    haveMv=true;
  }
  out.motionUnknown=!haveMv;
  let nearestDist=Infinity,nearestBearing=null,nearestPoint=null;
  for(const p of pts){
    if(p.dbz<MIN_DBZ)continue;
    const d=p.dist!=null?p.dist:haversine(S.lat,S.lon,p.lat,p.lng);
    if(d<nearestDist){nearestDist=d;nearestBearing=bearingDeg(S.lat,S.lon,p.lat,p.lng);nearestPoint=p}
  }
  if(nearestDist<Infinity&&nearestBearing!=null){
    out.nearest={mi:nearestDist,dir:degToDir(nearestBearing),brg:nearestBearing,
      lat:nearestPoint&&Number.isFinite(+nearestPoint.lat)?+nearestPoint.lat:null,
      lon:nearestPoint&&Number.isFinite(+(nearestPoint.lng??nearestPoint.lon))?+(nearestPoint.lng??nearestPoint.lon):null};
  }
  const vMag=Math.sqrt(vx*vx+vy*vy);
  // === v4.68: the Rain Clock dial now mirrors the EXACT inbound storm set the
  // Storms tab shows. Previously this function ran its OWN independent pipeline —
  // it re-clustered the raw radar pixels (S._rawScanPts) with advection + a 2.5 mi
  // spatial hash, which produced a DIFFERENT cell count from the Storms-tab cards
  // (the long-standing "2 inbound on the cards, 3 cells on the clock" mismatch the
  // user reported). Now each cell on the dial IS one inbound storm card. We read
  // the same S._inboundShown list the header pill (core.js) and the Storms-tab
  // cards (storms.js) read, falling back to the unfiltered top-storms list only
  // before the Storms tab has rendered once — so the dial, the pill, and the cards
  // always agree on which storms are inbound and how many there are. The raw scan
  // points are still used above for the "Nearest Precipitation" readout. ===
  // v8.04: the dial paints EVERY Direct-tier cell (same tier, same filters as
  // the Storms tab), not just the 12 the header pill summarizes. With 100+
  // direct cells it painted 12 and showed one 10-min window under a long band
  // of rain (owner, Dec 14 11:28 AM). The pill keeps its 12.
  const _allDirect=S._stormTiers&&Array.isArray(S._stormTiers.direct)&&S._stormTiers.direct.length?S._stormTiers.direct:null;
  const _inboundAll=_allDirect?_allDirect:Array.isArray(S._inboundShown)?S._inboundShown
    :((S._topStormAnalysis&&Array.isArray(S._topStormAnalysis.inbound))?S._topStormAnalysis.inbound
    :(Array.isArray(S._topStorms)?S._topStorms:[]));
  // v8.79: weak rain 6+ h off on a dry forecast is on the radar, but gets no arrival time
  const inboundSrc=typeof stormFarWeak==='function'?_inboundAll.filter(s=>!stormFarWeak(s)):_inboundAll;
  const cellList=[];
  // v4.70: pick the DYNAMIC dial span from the furthest inbound storm's ETA so
  // every inbound card lands at its real arrival position (no more pinning to a
  // fixed 3 h edge). Done in a quick pre-pass before we build the minutes array.
  let _maxEta=0;
  for(const s of inboundSrc){if(!s)continue;const e=s._eta;if(!e||e.eta==null)continue;if(e.eta>_maxEta)_maxEta=e.eta}
  // v5.x: the dial now carries a second (inner) FORECAST ring that must stay
  // visible, so grow the span to also cover the furthest rainy forecast hour
  // (capped at the same 12 h horizon as radar). Computed once and reused below.
  const _fcHrs=_rcForecastHours();          // strict — feeds the radar-empty fallback
  const _fcRing=_rcForecastHours(false);    // every measurable hour — feeds the ring
  let _maxFcMin=0;
  for(const f of _fcRing){if(f.end>_maxFcMin)_maxFcMin=f.end}
  const _spanMode=(typeof _rcSpanMode==='function')?_rcSpanMode():'forecast';
  const span=_rcPickSpan(Math.min(720,_spanMode==='radar'?_maxEta:Math.max(_maxEta,_maxFcMin)));
  out.span=span;
  out.minutes=new Array(span+1).fill(0);
  // v4.68: build cells from the inbound set regardless of radar staleness. The
  // old pipeline skipped stale radar because advecting stale raw PIXELS would be
  // wrong — but we now mirror the storm CARDS, which keep showing their inbound
  // storms (with ETAs) even when the scan is stale. Suppressing the dial here
  // would make it show 0 cells while the cards/header still show inbound storms —
  // exactly the desync this task exists to eliminate. `out.stale` still drives
  // the source tag / messaging; it just no longer drops cells.
  for(const s of inboundSrc){
    if(!s)continue;
    const e=s._eta;
    if(!e||e.eta==null)continue;
    // Arrival minute = the SAME ETA the storm card shows. Clamp into the dial's
    // dynamic 0–span span: an overhead/now cell sits at 0; a card whose ETA is
    // beyond the (up to 12 h) horizon is pinned to the dial edge so it is still
    // COUNTED (one card = one cell, always) without overshooting the dial.
    // v7.66: the same arrival clock the storm card shows (stormArrivalMin)
    let centerMin=(typeof stormArrivalMin==='function')?stormArrivalMin(s):(e.eta-radarAgeMin());
    if(centerMin==null||centerMin<0)centerMin=0;
    const beyond=centerMin>span;
    if(beyond)centerMin=span;
    // v4.66 cell radius (intensity-scaled) and pass-duration model, retained:
    // duration over the user is the cell DIAMETER divided by storm speed, centered
    // on the arrival minute — only the SOURCE of the cell changed (card, not pixel).
    const baseR=_rcCellRadiusMi(s.dbz);
    const spd=vMag>0.1?vMag:((e.closingSpeed&&e.closingSpeed>0)?e.closingSpeed:0);
    const passMin=spd>0.1?Math.max(2,(2*baseR)/spd*60):6;
    let tIn,tOut;
    if(centerMin<=0){tIn=0;tOut=Math.min(span,Math.max(1,Math.ceil(passMin)))}
    else{tIn=Math.max(0,Math.floor(centerMin-passMin/2));tOut=Math.min(span,Math.ceil(centerMin+passMin/2))}
    if(tOut<tIn)tOut=tIn;
    for(let t=tIn;t<=tOut;t++){if(s.dbz>out.minutes[t])out.minutes[t]=s.dbz}
    cellList.push({lat:s.lat,lng:s.lng,dbz:s.dbz,dist:s.distance,bearing:s.bearing,tIn,tOut,centerMin,beyond,count:s.pixels||1});
  }
  if(hasRadar&&!radarStale)out.radarReady=true;
  if(radarStale)out.stale=true;
  // v4.56: compute radar-derived per-hour mm/hr for hours 0-2 BEFORE the
  // forecast overlay writes anything. The bar chart reads this so the first
  // 3 hours on BOTH views (clock + bars) come from real radar observations,
  // not forecast models. Per-minute dBZ is converted back to mm/hr via the
  // inverse Marshall-Palmer (Z=200*R^1.6), then averaged across the hour
  // (rain only falls during minutes where a cell is overhead, so dividing by
  // 60 gives the integrated hourly rate).
  // v4.70: integrate over the dynamic span (was a hard-coded 3 hours). Only the
  // dial's own center "expected" amount reads this now — the 36 h bar chart was
  // decoupled in v4.69 — so summing the full span gives the rain expected across
  // whatever horizon the dial is currently showing.
  const _nHours=Math.max(1,Math.ceil(span/60));
  out.radarHourlyMm=new Array(_nHours).fill(0);
  if(out.radarReady){
    for(let hr=0;hr<_nHours;hr++){
      let sumMmHr=0;
      for(let m=hr*60;m<=Math.min((hr+1)*60-1,span);m++){
        const dbz=out.minutes[m];
        if(dbz>0){
          const z=Math.pow(10,dbz/10);
          sumMmHr+=Math.pow(z/200,1/1.6);
        }
      }
      out.radarHourlyMm[hr]=sumMmHr/60;
    }
  }
  // v4.57: forecast overlay no longer writes onto the dial — the dial is
  // radar-only now. We still walk the hourly forecast to compute the
  // expected-rainfall amount shown in the center, used ONLY as a fallback
  // when radar isn't ready yet (radarHourlyMm sum wins when available).
  let _fcstFirst3hMm=0;
  if(haveHourly){
    const nowMs=Date.now();
    for(let i=0;i<h.time.length;i++){
      const ts=new Date(h.time[i]).getTime();
      if(isNaN(ts))continue;
      const mins=(ts-nowMs)/60000;
      if(mins>span)continue;
      if(mins<-30)continue;
      const raw=h.precipitation[i];
      if(raw==null||!Number.isFinite(Number(raw)))continue;
      const mm=Number(raw);
      if(mm>0)_fcstFirst3hMm+=mm;
    }
    out.forecastReady=true;
  }
  // v4.57: totalMm reflects expected rainfall in the next 3 hours.
  // Prefer the radar-derived per-hour mm/hr sum (real observed cells crossing
  // the user's location); fall back to the forecast model only when radar
  // isn't ready or shows nothing. This matches the user's ask: dial driven by
  // actual radar/winds aloft, not Open-Meteo.
  const _radarSum=(out.radarHourlyMm||[]).reduce((a,b)=>a+(b||0),0);
  out.totalMm=_radarSum>0.01?_radarSum:_fcstFirst3hMm;
  // Windows builder uses 25 dBZ start threshold — the dial is radar-only now
  // (forecast overlay removed), so we go back to the strict radar-noise floor.
  const _WIN_MIN=getRainFloorDbz();
  let cur=null;
  for(let t=0;t<=span;t++){
    const v=out.minutes[t];
    if(v>=_WIN_MIN){
      if(!cur)cur={startMin:t,endMin:t,peakDbz:v};
      else{cur.endMin=t;if(v>cur.peakDbz)cur.peakDbz=v}
    }else if(cur){out.windows.push(cur);cur=null}
  }
  if(cur)out.windows.push(cur);
  // === v4.74: RAINING-NOW-OVER-THE-USER window. Overhead/proximity storm cells
  // carry a null ETA, so the inbound loop above SKIPS them — that's the root cause
  // of the dial reading "Rain starting at <future>" while radar shows rain right
  // on top of you. Reuse the SAME dBZ-at-user signal the conditions card uses
  // (rainOverUserNow) so the clock and the conditions ☔ can never disagree, and
  // when it fires anchor a cell + window at minute 0 → the summary's startMin===0
  // branch reads "Raining now / Rain until …" instead of a future start time. ===
  const nowRain=(typeof rainOverUserNow==='function')?rainOverUserNow():null;
  out.rainingNow=!!nowRain;
  if(nowRain){
    // v5.47 (Phase 4): the hex-grid oracle (rainOverUserNow → dbzAtLocation) is
    // the ONLY source of the minute-0 INTENSITY, so the clock's now band always
    // equals the hero card and the overhead-alert dBZ — three surfaces, one
    // number. The best overhead storm cell is kept ONLY for motion (pass-duration
    // speed) and position/pixels of the now-cell dot; its clustered dBZ no longer
    // raises the intensity above what radar shows on the user's exact spot.
    const ovList=(S._topStormAnalysis&&Array.isArray(S._topStormAnalysis.overhead))?S._topStormAnalysis.overhead:[];
    let ovStorm=null;
    for(const s of ovList){if(s&&(!ovStorm||(s.dbz||0)>(ovStorm.dbz||0)))ovStorm=s}
    const nowDbz=nowRain.maxDbz||0;
    if(nowDbz>0){
      // Duration over the user = cell DIAMETER / storm speed (same model as the
      // inbound loop). Default to 6 min when motion is unknown / the cell is stalled.
      const baseR=_rcCellRadiusMi(nowDbz);
      const _ovEta=ovStorm&&ovStorm._eta?ovStorm._eta:null;
      const spd=vMag>0.1?vMag:((_ovEta&&_ovEta.closingSpeed>0)?_ovEta.closingSpeed:0);
      const passMin=spd>0.1?Math.max(2,(2*baseR)/spd*60):6;
      // v8.00: the rain you are in is usually part of a shield, not one cell.
      // Walk upstream along the measured rain-area (LINE) motion and end the
      // window at the first real gap; the single-cell pass time alone read
      // "until 8 min from now" for eleven hours of rain (overnight watch, Dec 13).
      const shield=_rcShieldAhead(span);
      const tOut=Math.min(span,Math.max(1,Math.ceil(Math.max(passMin,shield?shield.endMin:0))));
      for(let t=0;t<=tOut;t++){
        const v=shield&&t>Math.ceil(passMin)?shield.dbzAt(t):nowDbz;
        if(v>out.minutes[t])out.minutes[t]=v;
      }
      out.nowShield=shield?{endMin:shield.endMin,lengthMi:shield.lengthMi,speed:shield.speed,source:shield.source}:null;
      // Ensure a window COVERS minute 0 so this becomes windows[0] (the summary's
      // "Rain until …" branch). Without this, a sub-floor now-cell would otherwise
      // attach to the nearest FUTURE window and the dial would mis-report the start.
      let nowWin=out.windows.find(w=>w.startMin<=0&&w.endMin>=0);
      if(!nowWin){nowWin={startMin:0,endMin:tOut,peakDbz:nowDbz};out.windows.push(nowWin)}
      else{if(tOut>nowWin.endMin)nowWin.endMin=tOut;if(nowDbz>nowWin.peakDbz)nowWin.peakDbz=nowDbz}
      // Add a now-cell unless an inbound cell already sits at minute 0 (avoid a
      // double count — the cell list total must still equal the inbound card count).
      if(!cellList.some(c=>c.centerMin<=0)){
        cellList.push({lat:ovStorm?ovStorm.lat:S.lat,lng:ovStorm?ovStorm.lng:S.lon,dbz:nowDbz,dist:ovStorm?(ovStorm.distance||0):0,bearing:ovStorm?(ovStorm.bearing||0):0,tIn:0,tOut,centerMin:0,beyond:false,count:ovStorm?(ovStorm.pixels||1):1,now:true});
      }
      // The now-window can overlap a future window that starts within its pass
      // (e.g. an inbound cell painted minutes a few minutes out). Merge any
      // OVERLAPPING windows so one continuous rain period stays a single window
      // with the correct end time. Only true overlaps merge — distinct forecast
      // windows separated by a sub-floor gap (startMin > prev endMin) are kept.
      if(out.windows.length>1){
        out.windows.sort((a,b)=>a.startMin-b.startMin);
        const merged=[out.windows[0]];
        for(let i=1;i<out.windows.length;i++){
          const w=out.windows[i],last=merged[merged.length-1];
          if(w.startMin<=last.endMin){
            if(w.endMin>last.endMin)last.endMin=w.endMin;
            if(w.peakDbz>last.peakDbz)last.peakDbz=w.peakDbz;
          }else merged.push(w);
        }
        out.windows=merged;
      }
    }
  }
  // v4.68: assign each inbound storm-cell to exactly ONE window — the window whose
  // time span contains the cell's arrival minute. Because every cell is placed
  // exactly once and NEVER capped (the old code did clusters.slice(0,5), which
  // could undercount), the total number of cells across all windows always equals
  // the number of inbound storm cards. That equality is the whole point of this
  // change: tap-tooltips, the detail list, and the cards can never disagree again.
  for(const w of out.windows)w.cells=[];
  for(const c of cellList){
    let target=null;
    for(const w of out.windows){
      if(c.centerMin>=w.startMin&&c.centerMin<=w.endMin){target=w;break}
    }
    if(!target){
      // Rounding can leave a cell's arrival just outside its painted run — attach
      // it to the nearest window by time so it is never silently dropped.
      let bestD=Infinity;
      for(const w of out.windows){
        const d=Math.min(Math.abs(c.centerMin-w.startMin),Math.abs(c.centerMin-w.endMin));
        if(d<bestD){bestD=d;target=w}
      }
    }
    if(!target){
      // No window exists yet (its minutes fell below the paint floor) — create one
      // so the cell still counts toward the total the user sees.
      target={startMin:c.tIn,endMin:c.tOut,peakDbz:c.dbz,cells:[]};
      out.windows.push(target);
    }
    target.cells.push(c);
    if(c.dbz>target.peakDbz)target.peakDbz=c.dbz;
  }
  // Keep windows chronological (a fallback window may have been appended) and show
  // the strongest cell first inside each window's detail list.
  out.windows.sort((a,b)=>a.startMin-b.startMin);
  for(const w of out.windows)w.cells.sort((a,b)=>b.dbz-a.dbz);
  // === v4.80: FORECAST FALLBACK. The dial above is built purely from the live
  // radar / inbound-storm pipeline. When that produced NOTHING (no windows, no
  // cells, not raining now) we fall back to the hourly precipitation FORECAST —
  // the same data behind the "Total Precipitation Next 36 Hrs" chart — instead of
  // the empty "No rain expected" face. Each rainy forecast hour's mm/hr is
  // converted to dBZ (Marshall-Palmer, _precipMmToDbz) and plotted on the dial
  // with a one-hour duration, so expected rain reads like a real storm (windows,
  // arcs, tap-details, center summary). Strictly a fallback: it never runs when
  // the radar path drew anything, so live storms always win. Forecast wins are
  // tagged out.forecast so the renderer can label them "FORECAST" and word the
  // summary as a forecast rather than a live-radar nowcast.
  // v7.42: `cellList.length===0` means NOTHING IS INBOUND — it does not mean
  // "no radar". With a sky full of echoes that are all steering away (exactly
  // the Pensacola case: cells to the W/WNW under a 317 degree steering), radar
  // has answered clearly — "nothing is coming at you" — and this fallback was
  // still firing and overwriting out.windows/out.span, the structures reserved
  // for real radar cells. The comment three lines up already promised it "never
  // runs when the radar path drew anything"; !out.radarReady is what actually
  // keeps that promise. Forecast rain still reaches the dial on its own INNER
  // dashed ring (out.fcMinutes), which is built further down regardless.
  if(!out.windows.length&&!out.rainingNow&&cellList.length===0&&haveHourly&&!out.radarReady){
    const nowMs=Date.now();
    const FC_FLOOR_MM=0.1; // measurable rain in the hour; below this is trace/noise
    const fcHours=[];
    let fcMaxMin=0;
    for(let i=0;i<h.time.length;i++){
      const ts=new Date(h.time[i]).getTime();
      if(isNaN(ts))continue;
      const offMin=(ts-nowMs)/60000; // minutes from now to the START of this hour
      if(offMin<-60)continue;        // skip fully-past hours (allow the current hour)
      if(offMin>720)continue;        // 12 h horizon cap (same as the storm span cap)
      const raw=h.precipitation[i];
      if(raw==null||!Number.isFinite(Number(raw)))continue;
      const mm=Number(raw);// mm accumulated in this hour == mm/hr
      if(mm<FC_FLOOR_MM)continue;
      const dbz=Math.round(_precipMmToDbz(mm));
      if(dbz<getRainFloorDbz())continue; // v4.81: only light-moderate+ forecast rain
      const start=Math.max(0,offMin);
      fcHours.push({start,end:offMin+60,dbz,mm});
      if(offMin+60>fcMaxMin)fcMaxMin=offMin+60;
    }
    if(fcHours.length){
      // Re-pick the dial span to cover the furthest rainy forecast hour, then
      // repaint the minutes array over that span (it was sized for the empty
      // 3 h default above).
      const fspan=_rcPickSpan(Math.min(720,fcMaxMin));
      out.span=fspan;
      // v5.52: keep out.minutes as the RADAR layer (empty here) — the forecast is
      // drawn on the INNER ring (out.fcMinutes), never promoted to the solid outer
      // ring. Resize the (empty) radar array; build the center-summary windows from
      // a LOCAL forecast array so the wording/tap-details still work.
      out.minutes=new Array(fspan+1).fill(0);
      const fmins=new Array(fspan+1).fill(0);
      for(const f of fcHours){
        const tIn=Math.max(0,Math.floor(f.start));
        const tOut=Math.min(fspan,Math.ceil(f.end));
        for(let t=tIn;t<=tOut;t++){if(f.dbz>fmins[t])fmins[t]=f.dbz}
      }
      const fwins=[];
      let fc=null;
      for(let t=0;t<=fspan;t++){
        const v=fmins[t];
        if(v>=getRainFloorDbz()){if(!fc)fc={startMin:t,endMin:t,peakDbz:v};else{fc.endMin=t;if(v>fc.peakDbz)fc.peakDbz=v}}
        else if(fc){fwins.push(fc);fc=null}
      }
      if(fc)fwins.push(fc);
      // One synthetic forecast cell per window (anchored at the user's location)
      // so the tap-detail + cell-count UX work exactly like the radar windows.
      for(const w of fwins){
        w.cells=[{lat:S.lat,lng:S.lon,dbz:w.peakDbz,dist:0,bearing:0,
          tIn:w.startMin,tOut:w.endMin,centerMin:Math.round((w.startMin+w.endMin)/2),
          beyond:false,count:1,forecast:true}];
      }
      out.windows=fwins;
      out.forecast=true; // dial is forecast-sourced; renderer labels & words accordingly
      // Center "expected rain" amount = sum of forecast mm across the shown span.
      let fcTotal=0;
      for(const f of fcHours){if(f.start<=fspan)fcTotal+=f.mm}
      out.totalMm=fcTotal;
    }
  }
  // v5.x: inner-ring FORECAST minutes (predicted rain timing), computed from the
  // hourly forecast over the dial's current span so the dial can show forecast
  // timing on an INNER ring beside the outer radar ring. fcReady is false when the
  // dial itself already fell back to forecast (out.forecast) — one ring is enough.
  const _fcSpan=out.span||_RC_TOTAL_MIN;
  out.fcMinutes=new Array(_fcSpan+1).fill(0);
  const _fcH=_fcRing;
  out.fcReady=_fcH.length>0;   // inner forecast ring shows whenever forecast rain exists (radar present OR fallback)
  for(const f of _fcH){
    const tIn=Math.max(0,Math.floor(f.start));
    const tOut=Math.min(_fcSpan,Math.ceil(f.end));
    for(let t=tIn;t<=tOut;t++){if(f.dbz>out.fcMinutes[t])out.fcMinutes[t]=f.dbz}  // v6.89: any value >0 draws
  }
  // v7.42: when radar is healthy but quiet, the strip still has something true
  // to say — the inner ring's first forecast rain. Published separately from
  // out.windows so forecast timing can never masquerade as a radar cell.
  out.fcFirstMin=null;out.fcPeakDbz=0;
  for(let t=0;t<out.fcMinutes.length;t++){
    const v=out.fcMinutes[t];
    if(v>0){if(out.fcFirstMin==null)out.fcFirstMin=t;if(v>out.fcPeakDbz)out.fcPeakDbz=v}
  }
  // === v5.82: hold the dial blank until storm MOTION is known. On first load a
  // quick pre-winds-aloft scan can drop a transient echo inside the user's ~1.5 mi
  // hex (the rainOverUserNow oracle → "rain right over you · 1 mi ENE") that the
  // NEXT scan corrects to the real cell (e.g. "2 mi S") once the winds-aloft
  // steering (S.stormMovement) resolves. Rather than paint that walk-back, suppress
  // the radar projection (arcs, nearest, summary) while motion is still pending and
  // show a "determining storm motion" state instead — this is exactly the ask:
  // nothing until the scan finishes WITH a movement direction. Bounded by the SAME
  // 30 s budget ensureWindsAloft uses (+2 s slack) so a winds-aloft OUTAGE can't
  // freeze the dial — after that we fall back to the (honestly footnoted)
  // projection. Motion is cached ~30 min, so this only bites the initial load and
  // right after a location change (both reset S.stormMovement). Forecast-only dials
  // (no radar yet) are NOT gated — they don't depend on motion and are already
  // labelled as forecast. ===
  const _motionKnown=((typeof steeringNow==='function')?steeringNow():S.stormMovement)!=null;   // v7.33
  const _radarRain=out.radarReady&&(out.rainingNow||out.nearest!=null||out.windows.length>0);
  if(_radarRain&&!_motionKnown){if(S._rcAwaitSince==null)S._rcAwaitSince=Date.now();}
  else S._rcAwaitSince=null;
  // v8.80: same hold while a radar you just switched to is still loading
  out.radarChecking=typeof radarNoPicture==='function'&&radarNoPicture()==='checking';
  out.awaitingMotion=out.radarChecking||(S._rcAwaitSince!=null)&&((Date.now()-S._rcAwaitSince)<32000);
  if(out.awaitingMotion){
    const _z=(out.span||_RC_TOTAL_MIN)+1;
    out.windows=[];out.minutes=new Array(_z).fill(0);out.fcMinutes=new Array(_z).fill(0);
    out.fcReady=false;out.nearest=null;out.rainingNow=false;out.totalMm=0;out.forecast=false;
    out.fcFirstMin=null;out.fcPeakDbz=0;
  }
  out.ready=true;
  return out;
}

// v4.46: Rain Clock redesigned as a 12-hour analog face with dynamic outer
// wall-clock labels (one per hour position, recomputed every minute), and
// per-minute gradient arc segments that blend colors along each rain window
// instead of painting one flat color per window.
function renderRainClock(){
  const el=document.getElementById('rain-clock');
  if(!el)return;
  const data=_rainClockProject();
  S._rainClockData=data;
  if(typeof renderNextHour==='function')setTimeout(()=>{try{renderNextHour()}catch(e){}},0); // v8.09: radar strip in the Rain card
  // v5.82: while holding for storm motion, poll a re-render so the dial lifts the
  // hold the instant winds-aloft/motion resolves (or the grace window elapses),
  // even if no scan fires in between. Self-cancels once we're no longer waiting.
  if(data.awaitingMotion){if(!S._rcAwaitTimer)S._rcAwaitTimer=setTimeout(()=>{S._rcAwaitTimer=null;try{renderRainClock()}catch(e){}},2000);}
  else if(S._rcAwaitTimer){clearTimeout(S._rcAwaitTimer);S._rcAwaitTimer=null;}
  // v4.48 geometry rework: dial canvas grew from 320 to 360 so the hour
  // labels can live OUTSIDE the dial circle (between R_OUTER and the viewBox
  // edge) instead of competing with the rain arc on the dial face. The arc
  // also moved OUT to sit just inside the outer rim, between the tick ring
  // and the dial edge — much larger and easier to read on a phone.
  const SIZE=360,CX=180,CY=180;
  const R_OUTER=132,R_TICK_OUT=108,R_TICK_IN=96;
  const R_LABEL=154,R_ARC=122,R_ARC_W=18;
  // v4.70: TOTAL is now the DYNAMIC span chosen in _rainClockProject (1h–12h),
  // not a fixed 180. All angle math below scales to it automatically.
  const TOTAL=(data&&data.span)?data.span:_RC_TOTAL_MIN;
  // v4.70: human-friendly span strings for the title / center / text view.
  const _spanLabel=_rcSpanLabel(TOTAL);
  const _spanH=Math.round(TOTAL/60);
  const _spanWord='next '+(TOTAL<60?(Math.round(TOTAL)+' min'):(_spanH+' hour'+(_spanH!==1?'s':'')));
  const now=Date.now();
  const nowD=new Date(now);
  function ang(min){return (min/TOTAL)*2*Math.PI-Math.PI/2}
  function ptAt(min,r){const a=ang(min);return [CX+r*Math.cos(a),CY+r*Math.sin(a)]}
  // v4.57: 120 minor ticks (every 1.5 min on a 180-min dial), major every
  // 30 min (every 20th tick) so the major ticks align with the 6 hour labels.
  let ticks='';
  for(let i=0;i<120;i++){
    const a=(i/120)*2*Math.PI-Math.PI/2;
    const major=i%20===0;
    const r1=major?R_TICK_IN-3:R_TICK_IN+4;
    const r2=R_TICK_OUT;
    ticks+=`<line x1="${(CX+r1*Math.cos(a)).toFixed(1)}" y1="${(CY+r1*Math.sin(a)).toFixed(1)}" x2="${(CX+r2*Math.cos(a)).toFixed(1)}" y2="${(CY+r2*Math.sin(a)).toFixed(1)}" stroke="${major?'#9fb3c8':'#3a4a5e'}" stroke-width="${major?2:1}"/>`;
  }
  // v4.47: ONE combined label per hour position — stacked two-line text inside
  // a single <text> element. Top line = offset ("Now" / "+1h" / ... / "+11h").
  // Bottom line = dynamic wall-clock time, refreshed every 60s by
  // _rainClockStartTick(). The time tspan carries data-rc-outer so the tick
  // can find and update only the time, leaving the offset untouched.
  // v4.57: 6 labels at 30-minute intervals around the 3-hour dial:
  // Now / +30m / +1h / +1h30m / +2h / +2h30m. Top line is the offset (static),
  // bottom line is the live wall-clock time (refreshed every 60s by the tick).
  // v4.70: 6 labels spaced span/6 apart (e.g. 30 min on a 3 h dial, 2 h on a 12 h
  // dial). The offset text is computed from the live span via _rcOffLabel, and the
  // wall-clock tspan carries data-rc-min (the offset in minutes) so the per-minute
  // tick can refresh the time for ANY span — the old data-rc-outer assumed a fixed
  // hourly step and drifted once the span stopped being 6×60.
  let hourLabels='';
  const _step=TOTAL/6;
  for(let i=0;i<6;i++){
    const offMin=i*_step;
    const [x,y]=ptAt(offMin,R_LABEL);
    // v4.71: wall-clock ETA is now the primary (top) line and the offset is the
    // parenthetical underneath, e.g. "1422" over "(+1:20 hrs)". data-rc-min stays
    // on the TIME tspan so the per-minute tick keeps refreshing the right line.
    const off=_rcOffLabel(offMin);
    const tStr=fmtClock(new Date(now+offMin*60000));
    hourLabels+=`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle">`
      +`<tspan x="${x.toFixed(1)}" dy="-6" fill="#e6edf3" font-size="11" font-weight="700" data-rc-min="${offMin.toFixed(2)}">${tStr}</tspan>`
      +`<tspan x="${x.toFixed(1)}" dy="13" fill="#9fb3c8" font-size="9" font-weight="600">(${off})</tspan>`
      +`</text>`;
  }
  // Per-minute gradient arc segments — each minute where dBZ ≥ 25 paints a
  // tiny colored chord at that angular position, so colors blend along the
  // arc instead of being flat per-window.
  // v5.52: TWO rings, always the same layout — OUTER = live radar (solid),
  // INNER = hourly forecast (dashed). Kept on SEPARATE rings so radar and forecast
  // never overlap/conflict at the same time slot. The forecast ALSO stays on the
  // inner ring when radar is empty (the fallback no longer promotes it to a solid
  // outer ring), so it never appears to jump between rings as radar loads/clears.
  let arcs='';
  let segHandlers='';
  if(data.ready){
    // faint full-circle track
    arcs+=`<circle cx="${CX}" cy="${CY}" r="${R_ARC}" stroke="rgba(80,140,200,0.10)" stroke-width="${R_ARC_W}" fill="none"/>`;
    // OUTER: live radar only (solid per-minute segments). Empty in forecast fallback,
    // where data.minutes holds no radar — the forecast is on the inner ring instead.
    for(let m=0;m<TOTAL;m++){
      const v=data.minutes[m];
      if(v<getRainFloorDbz())continue;
      const [x0,y0]=ptAt(m,R_ARC);
      const [x1,y1]=ptAt(m+1,R_ARC);
      const col=(typeof dbzHex==='function')?dbzHex(v):'#39ff14';
      arcs+=`<line x1="${x0.toFixed(2)}" y1="${y0.toFixed(2)}" x2="${x1.toFixed(2)}" y2="${y1.toFixed(2)}" stroke="${col}" stroke-width="${R_ARC_W}" stroke-linecap="butt" opacity="0.95"/>`;
    }
    // Invisible clickable overlay arc per window (for the tap-to-see-cells UX)
    data.windows.forEach((w,wi)=>{
      if(!w.cells||!w.cells.length)return;
      const s=Math.max(0,w.startMin),e=Math.min(TOTAL,Math.max(w.startMin+1,w.endMin));
      if(e<=s)return;
      const [x0,y0]=ptAt(s,R_ARC);
      const [x1,y1]=ptAt(e,R_ARC);
      const large=((e-s)/TOTAL)>0.5?1:0;
      segHandlers+=`<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${R_ARC} ${R_ARC} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="rgba(0,0,0,0.001)" stroke-width="${R_ARC_W+10}" fill="none" stroke-linecap="butt" style="cursor:pointer" onclick="_rainClockSelectWindow(${wi})"><title>Tap for details · ${w.cells.length} cell${w.cells.length!==1?'s':''}</title></path>`;
    });
  }
  // INNER forecast ring — dashed, coloured by peak dBZ. Shown whenever there's
  // forecast rain (INCLUDING the radar-empty fallback), so the forecast is always
  // the inner ring and never moves out to the radar ring.
  let fcArcs='';
  const R_ARC_IN=80, R_ARC_IN_W=9;
  if(data.ready&&data.fcReady&&data.fcMinutes){
    const fm=data.fcMinutes;
    const flush=(a,b)=>{
      let peak=0;for(let t=a;t<=b;t++)if(fm[t]>peak)peak=fm[t];
      const e=Math.min(TOTAL,b+1);
      const [x0,y0]=ptAt(a,R_ARC_IN);
      const [x1,y1]=ptAt(e,R_ARC_IN);
      const large=(((e-a)/TOTAL)>0.5)?1:0;
      const col=(typeof dbzHex==='function')?dbzHex(peak):'#39ff14';
      fcArcs+=`<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${R_ARC_IN} ${R_ARC_IN} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${col}" stroke-width="${R_ARC_IN_W}" fill="none" stroke-linecap="butt" stroke-dasharray="5 4" opacity="0.55"/>`;
    };
    let a=null;
    for(let m=0;m<=TOTAL;m++){
      if(fm[m]>0){if(a==null)a=m}
      else if(a!=null){flush(a,m-1);a=null}
    }
    if(a!=null)flush(a,TOTAL);
  }
  // Center text: status + optional total rain estimate
  // v4.49: text view (toggled by tapping the dial center) builds richer
  // friendly phrasings for the first two rain windows — start/end times,
  // duration, and the next round if any. Computed here so both the dial
  // center summary and the text view stay in lock-step.
  const _omPart=S._lastWeatherData&&S._lastWeatherData._omPartial;
  const _fmtDur=(min)=>{
    if(min<60)return Math.max(1,Math.round(min))+' min';
    const h=Math.floor(min/60),m=Math.round(min%60);
    return m===0?h+' h':h+' h '+m+' min';
  };
  const _phrases=[];
  let centerLines=[];
  if(data.noLoc){centerLines=['Location','needed'];_phrases.push({title:'Location needed',body:'Allow location access or pick a spot manually so the Rain Clock can pull forecast and radar for you.'});}
  else if(data.loading){centerLines=['Loading','rain forecast…'];_phrases.push({title:'Loading…',body:'Pulling forecast and radar — give it a few seconds.'});}
  else if(data.radarChecking){centerLines=['Checking','new radar…'];_phrases.push({title:'Checking the new radar',body:'You switched radars. Rain shows again as soon as its first scan is in.'});}
  else if(data.awaitingMotion){centerLines=['Scanning…','storm motion'];_phrases.push({title:'Determining storm motion',body:'Holding the projection until the scan resolves which way the storms are moving — so a nearby echo isn\'t shown as if it were right over you, then corrected a moment later.'});}
  else if(!data.windows.length){
    if(data.stale&&!data.forecastReady){centerLines=['Radar stale','run a scan'];_phrases.push({title:'Radar is stale',body:'Run a fresh scan to update the Rain Clock with the latest radar.'});}
    else if(!data.forecastReady){centerLines=['Forecast data','unavailable'];_phrases.push({title:'Hourly forecast unavailable',body:'Hourly precipitation data is unavailable from the current forecast sources. The Rain Clock will continue using live radar, and forecast timing will return when hourly data is available.'});}
    else if(Array.isArray(S._inboundShown)&&S._inboundShown.length){
      // v6.63: the header pill / Storms tab show N inbound cells, but none of
      // them produced a paintable arrival window (their ETAs are still
      // unresolved — typically winds aloft landing late on a slow connection).
      // Saying "No rain expected" here flatly contradicts the "N inbound" badge
      // two inches above; say what's actually happening instead. The dial fills
      // in on the next refresh once motion resolves.
      const _nIn=S._inboundShown.length;
      centerLines=[_nIn+' inbound','timing pending'];
      _phrases.push({title:_nIn+' storm'+(_nIn!==1?'s':'')+' inbound — timing pending',body:'Radar shows '+_nIn+' cell'+(_nIn!==1?'s':'')+' on a track toward you, but arrival times can\'t be projected yet — storm motion is still resolving (usually winds aloft arriving late on a slow connection). The dial fills in as soon as motion data lands; the Storms tab has each cell\'s details meanwhile.'});
    }
    else if(data.forecastPartial){centerLines=['Partial forecast','some hours unknown'];_phrases.push({title:'Partial hourly forecast',body:`The Rain Clock has precipitation values for ${data.knownForecastHours} hours but ${data.missingForecastHours} hours are unavailable. No rain is shown for missing hours; check the weather card for provider and data-age details.`});}
    else if(typeof radarNoPicture==='function'&&radarNoPicture()){centerLines=['No radar','picture'];_phrases.push({title:'No radar picture',body:'The new radar did not answer, so nearby rain is unknown. Switch radars or scan again.'});}
    else{centerLines=['No rain expected',_spanWord];_phrases.push({title:'No rain expected',body:`Nothing showing up on radar for the ${_spanWord}. Disclaimer: radar can sometimes be delayed or miss certain conditions (like light drizzle or mist). If you're seeing or feeling it but it's not on here — congratulations, you beat the radar to it! 🤣`});}
  } else {
    const w=data.windows[0];
    const w2=data.windows[1];
    const startStr=fmtClock(new Date(now+w.startMin*60000));
    const endStr=fmtClock(new Date(now+w.endMin*60000));
    // v4.67: plain-language summary built from the dominant cell's intensity
    // (peak dBZ → Light/Moderate/Heavy/Intense) plus arrival/end times in the
    // app's single chosen clock format (12h or 24h, via fmtClock — startStr/endStr
    // above), and a duration that reflects the cell DIAMETER passing overhead at
    // the storm's speed (computed in _rainClockProject).
    const peak=w.peakDbz;
    const word=_rcIntensityWord(peak);
    if(data.forecast){
      // v4.80: forecast-sourced summary — no live radar rain, plotted from the
      // hourly precipitation forecast. Worded as a forecast (not a nowcast) so
      // the user knows the dial is showing expected, not observed, rain.
      const fcNote=' (From the hourly forecast — no storms on radar yet.)';
      if(w.startMin===0){
        centerLines=['Rain forecast','until '+endStr];
        const dur=Math.max(1,w.endMin);
        const head={title:`${word} rain forecast · ~${peak} dBZ`,
          body:`Forecast shows ${word.toLowerCase()} rain this hour, easing around ${endStr} — about ${_fmtDur(dur)}.${fcNote}`};
        if(w2){const w2start=fmtClock(new Date(now+w2.startMin*60000));const w2dur=Math.max(1,w2.endMin-w2.startMin);head.body+=` Next round forecast around ${w2start} (~${_fmtDur(w2dur)}).`}
        _phrases.push(head);
      } else {
        centerLines=['Rain forecast at',startStr];
        const inMin=Math.max(1,Math.round(w.startMin));
        const dur=Math.max(1,w.endMin-w.startMin);
        const head={title:`${word} rain forecast in ${_fmtDur(inMin)}`,
          body:`Forecast shows ${word.toLowerCase()} rain (~${peak} dBZ) starting around ${startStr}, lasting about ${_fmtDur(dur)} (until ${endStr}).${fcNote}`};
        if(w2){const w2start=fmtClock(new Date(now+w2.startMin*60000));const w2dur=Math.max(1,w2.endMin-w2.startMin);head.body+=` Then more forecast around ${w2start} (~${_fmtDur(w2dur)}).`}
        _phrases.push(head);
      }
    } else if(w.startMin===0){
      centerLines=['Rain until',endStr];
      const dur=Math.max(1,w.endMin);
      const head={title:`${word} rain @ ${peak} dBZ overhead`,
        body:`A ${word.toLowerCase()} rain cell @ ${peak} dBZ is overhead now, ending around ${endStr} — about ${_fmtDur(dur)} more.`};
      if(w2){
        const w2start=fmtClock(new Date(now+w2.startMin*60000));
        const w2dur=Math.max(1,w2.endMin-w2.startMin);
        head.body+=` Next round starts around ${w2start} (~${_fmtDur(w2dur)}).`;
      }
      _phrases.push(head);
    } else {
      centerLines=['Rain starting at',startStr];
      const inMin=Math.max(1,Math.round(w.startMin));
      const dur=Math.max(1,w.endMin-w.startMin);
      const head={title:`${word} rain @ ${peak} dBZ in ${_fmtDur(inMin)}`,
        body:`A ${word.toLowerCase()} rain cell @ ${peak} dBZ arriving around ${startStr}, ending about ${_fmtDur(dur)} later (around ${endStr}).`};
      if(w2){
        const w2start=fmtClock(new Date(now+w2.startMin*60000));
        const w2dur=Math.max(1,w2.endMin-w2.startMin);
        head.body+=` Then a second round around ${w2start} (~${_fmtDur(w2dur)}).`;
      }
      _phrases.push(head);
    }
  }
  // v4.57: rain amount estimate over the next 3 hours (radar-preferred,
  // forecast fallback). See totalMm assignment above.
  // v4.58: suppress the amount line when the dial has no rain windows AND
  // the amount came from the forecast fallback — otherwise the card reads
  // "No rain on radar" right next to "~0.06 in expected", which is the
  // confusing contradiction the user reported.
  let amountLine='';
  const _amtFromRadar=(data.radarHourlyMm||[]).reduce((a,b)=>a+(b||0),0)>0.01;
  const _hasWindows=data.windows&&data.windows.length;
  if(data.totalMm>0.05 && (_amtFromRadar||_hasWindows)){
    let amtTxt;
    if(typeof fmtPrecip==='function'){amtTxt=fmtPrecip(data.totalMm)}
    else{const inches=data.totalMm/25.4;amtTxt=inches<0.1?data.totalMm.toFixed(1)+' mm':inches.toFixed(2)+' in'}
    // v6.16: state the HORIZON so this short-range figure doesn't look like it
    // contradicts the 48 h Total Precipitation graph (heavier rain can arrive
    // beyond the dial's ≤12 h window — that rain lives on the 48 h graph, not here).
    amountLine=`~${amtTxt} · next ${(typeof _rcSpanLabel==='function')?_rcSpanLabel(data.span||720):'12h'}`;
  }
  let center='';
  const totalLines=centerLines.length+(amountLine?1:0);
  const cy0=CY-((totalLines-1)*9);
  centerLines.forEach((line,i)=>{
    const fs=i===0?13:17;
    const fw=i===0?600:700;
    const col=i===0?'#9fb3c8':'#e6edf3';
    center+=`<text x="${CX}" y="${(cy0+i*19).toFixed(1)}" fill="${col}" font-size="${fs}" font-weight="${fw}" text-anchor="middle" dominant-baseline="middle">${line}</text>`;
  });
  if(amountLine){
    center+=`<text x="${CX}" y="${(cy0+centerLines.length*19+2).toFixed(1)}" fill="#5eead4" font-size="11" font-weight="600" text-anchor="middle" dominant-baseline="middle">${amountLine}</text>`;
  }
  // "Now" pointer — small triangle at the top tick
  const nowPointer=`<polygon points="${CX},${CY-R_OUTER+2} ${CX-5},${CY-R_OUTER+10} ${CX+5},${CY-R_OUTER+10}" fill="#fbbf24"/>`;
  // v4.57: boundary marker removed — the 3-hour position is now the top of
  // the dial (same place as "Now"), so a marker there would be redundant.
  const boundary='';
  // Sub + footer
  let sub='';
  if(data.nearest){
    const dStr=S.radarMetric?(data.nearest.mi*1.609).toFixed(0)+' km':data.nearest.mi.toFixed(0)+' mi';
    // v5.44: when the dial is empty but rain exists in range, estimate how far
    // out it is at the current storm speed — an empty 3H dial with storms on
    // radar 50 mi away otherwise reads like a bug (rain is simply >3 hrs out).
    // Directional wording is shown only when this nearest echo can be matched
    // to a detected cell and that cell has its own usable motion estimate.
    let etaTxt='';
    const _rel=_rcNearestRelation(data.nearest);
    if(_rel){
      // The "how far out" ESTIMATE still only makes sense on an empty dial — with
      // a radar window painted, the dial already answers the timing question.
      // v7.41: but "moving away" is now said whenever it is true. The old gate
      // suppressed it the moment ANY window existed, including a forecast-only
      // window that says nothing about this cell — which is exactly the case
      // where the reader most needs to know the nearest echo is leaving.
      const _radarWindow=data.windows&&data.windows.length&&!data.forecast;
      if(_rel.closing&&!_radarWindow&&!(data.windows&&data.windows.length)){
        const _h=data.nearest.mi/_rel.speedToward;
        if(_h>0.1){
          const _t=_h<1?Math.round(_h*60)+' min':(Math.round(_h*10)/10)+' hrs';
          etaTxt=` · ${_rcNearestRelationText(_rel,'closing')} · about ${_t} out`;
        }
      }else if(_rel.receding){
        etaTxt=' · '+_rcNearestRelationText(_rel,'receding');
      }
    }
    sub=`<div style="font-size:0.7em;color:var(--text-secondary);text-align:center;margin-top:6px"><span style="color:var(--text-muted)">Nearest Precipitation:</span> <strong>${dStr}</strong> to the ${_dirWithDegrees(data.nearest.brg,data.nearest.dir)}${etaTxt}</div>`;
  }
  // v6.85: stash the center headline for the Storm Scope combined card
  S._rcCenterLines=Array.isArray(centerLines)?centerLines.slice():null;
  // v6.86: and the plain-language arrival phrases for the tap-through text view
  S._rcPhrases=Array.isArray(_phrases)?_phrases.slice():null;
  let foot='';
  if(data.motionUnknown&&data.radarReady&&!data.awaitingMotion){
    foot=`<div style="font-size:0.6em;color:var(--text-muted);text-align:center;margin-top:4px;font-style:italic">Motion unknown — radar projection limited</div>`;
  }
  // v6.61: watch-direction hint. When the dial is quiet but steering winds are
  // known, tell the user which side of the sky new development would arrive
  // from (the reciprocal of the steering heading). Shared wording with the
  // System Briefing and the push scanner via watchDirHint (radar-shared.js).
  // Only shown on a quiet dial — with arcs painted, the dial itself already
  // shows where rain is coming from.
  const hasArcs=data.ready&&data.windows.some(w=>w.cells&&w.cells.length);
  // v6.88: kept out of `foot` so the Storm Scope can place it under its own
  // summary cells instead of inheriting it twice.
  let _footMotion=foot;
  if(!hasArcs&&typeof watchDirHint==='function'){
    const _wd=watchDirHint((typeof getSteeringMv==='function')?getSteeringMv():null);
    if(_wd)foot+=`<div style="font-size:0.62em;color:var(--text-secondary);text-align:center;margin-top:5px;line-height:1.4">\uD83D\uDC40 ${_wd.text}</div>`;
  }
  const hasClickable=data.ready&&data.windows.some(w=>w.cells&&w.cells.length);
  const hint=hasClickable?`<div style="font-size:0.6em;color:var(--text-muted);text-align:center;margin-top:2px;font-style:italic">${data.forecast?'Tap a colored arc for forecast details':'Tap a colored arc to see which storms cause it'}</div>`:'';
  // v4.70: confidence note. The dial is a LIVE-radar projection, which is very
  // accurate in the very short term but degrades the further out it reaches —
  // a cell that's "arriving" can weaken or veer before it gets here. Spell that
  // out so users read the dial as a guide, not a guarantee. Only shown when
  // there's actually rain projected.
  const accNote=hasClickable?(data.forecast
    ?`<div style="font-size:0.58em;color:var(--text-muted);text-align:center;margin-top:5px;line-height:1.45">Forecast-based — plotted from the hourly precipitation forecast, not live radar. Timing and amounts can shift.</div>`
    :`<div style="font-size:0.58em;color:var(--text-muted);text-align:center;margin-top:5px;line-height:1.45">Radar-based estimate · timing can shift as echoes weaken, build, or move</div>`):'';
  // v4.72: tell the user arrival times have been shifted earlier to account for
  // radar latency, using the same canonical age every ETA consumer subtracts.
  const _ageMin=Math.round(radarAgeMin());
  const radarAgeNote=(data.radarReady&&_ageMin>0)?`<div style="font-size:0.56em;color:var(--text-muted);text-align:center;margin-top:3px;font-style:italic;line-height:1.4">Arrival times shifted ~${_ageMin}&nbsp;min earlier to account for radar age</div>`:'';
  // v6.88: the Storm Scope's own summary cells already carry "nearest precip"
  // and the watch direction, so it mirrors only the notes below them (motion,
  // accuracy, radar age) instead of the whole footer block.
  S._rcFootRest=_footMotion+accNote+radarAgeNote;
  // v4.58: dial is radar-only now, so drop the "+ FORECAST" tag. Forecast is
  // still consulted for the 3h amount when radar isn't ready, but it doesn't
  // paint anything on the dial — labelling it would be misleading.
  // v4.80: a forecast-sourced dial is labelled FORECAST regardless of radar
  // readiness — radar may be "ready" but show nothing, in which case the dial is
  // showing the hourly forecast and must say so.
  const sourceTag=data.forecast?'FORECAST':data.radarReady?'RADAR':data.forecastReady?'FORECAST (fallback)':'';
  // v5.x: legend for the dual-ring dial — solid outer = observed radar, dashed
  // inner = hourly forecast. Only shown in dial view when the forecast ring is drawn.
  const _spanModeNow=(typeof _rcSpanMode==='function')?_rcSpanMode():'forecast';
  const _spanChip=`<span onclick="_rcToggleSpanMode()" title="Dial span: ${_spanModeNow==='forecast'?'grows to keep forecast rain in view':'follows the nearest radar storm'} — tap to switch" style="cursor:pointer;border:1px solid var(--text-muted);border-radius:5px;padding:1px 7px">Span: ${_spanModeNow==='forecast'?'fits forecast':'radar'} ⇄</span>`;
  const fcLegend=(!S._rainClockTextView&&data.ready&&data.fcReady)
    ?`<div style="display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:14px;font-size:0.6em;color:var(--text-muted);margin-top:6px"><span><span style="display:inline-block;width:18px;border-top:3px solid #7fb0e0;vertical-align:middle;margin-right:5px"></span>Radar (observed)</span><span><span style="display:inline-block;width:18px;border-top:3px dashed #7fb0e0;vertical-align:middle;margin-right:5px"></span>Forecast</span>${_spanChip}</div>`
    :'';
  // Header tag uses secBtns when the helper exists, so the rain clock card
  // joins the up/down reorder system used by the other Weather sections.
  const reorder=(typeof secBtns==='function')?secBtns('rainclock'):'';
  // v4.49: a transparent circle in the center is the dial→text toggle target.
  // Sized to roughly cover the center status text so users naturally tap it.
  const centerTap=`<circle cx="${CX}" cy="${CY}" r="55" fill="rgba(0,0,0,0.001)" style="cursor:pointer" onclick="_rainClockToggleView()"><title>Tap to switch to text view</title></circle>`;
  const toggleBtn=`<button type="button" onclick="_rainClockToggleView()" style="background:transparent;border:1px solid var(--text-muted);color:var(--text-muted);font-size:0.55em;padding:2px 6px;border-radius:4px;cursor:pointer;letter-spacing:0.04em">${S._rainClockTextView?'DIAL':'TEXT'}</button>`;
  // v4.49: text view — friendlier prose summary of the next two rain windows.
  // Built from the same `_phrases` list the dial center already uses, so the
  // two views never disagree. Tap anywhere on the text card to flip back to
  // the dial.
  let viewBody;
  if(S._rainClockTextView){
    const phrase=_phrases[0]||{title:'Rain Clock',body:'No data yet.'};
    viewBody=`
      <div onclick="_rainClockToggleView()" style="cursor:pointer;background:rgba(10,16,32,0.55);border:1px solid #1e2a3c;border-radius:12px;padding:22px 18px;min-height:200px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;max-width:380px;margin:0 auto" title="Tap to switch back to dial view">
        <div style="font-size:1.05em;font-weight:700;color:#e6edf3;line-height:1.3;margin-bottom:8px">${phrase.title}</div>
        <div style="font-size:0.85em;color:#cfd8e3;line-height:1.45;max-width:32em">${phrase.body}</div>
        ${amountLine?`<div style="font-size:0.8em;color:#5eead4;font-weight:600;margin-top:10px">~${(typeof fmtPrecip==='function'?fmtPrecip(data.totalMm):(data.totalMm/25.4).toFixed(2)+' in')} expected ${_spanWord}</div>`:''}
        <div style="font-size:0.62em;color:var(--text-muted);font-style:italic;margin-top:14px">Tap to switch back to dial view</div>
      </div>`;
  } else {
    viewBody=`
      <div style="display:flex;justify-content:center">
        <svg viewBox="0 0 ${SIZE} ${SIZE}" width="100%" style="max-width:380px;height:auto" xmlns="http://www.w3.org/2000/svg">
          <circle cx="${CX}" cy="${CY}" r="${R_OUTER}" fill="rgba(10,16,32,0.55)" stroke="#1e2a3c" stroke-width="1"/>
          ${ticks}${fcArcs}${hourLabels}${arcs}${boundary}${segHandlers}${nowPointer}${center}${centerTap}
        </svg>
      </div>`;
  }
  el.innerHTML=`
    <div class="card weather-section" data-sec="rainclock" style="padding:10px 8px;margin-bottom:8px">
      <div class="sec-header" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
        <span class="card-title m-0"><span class="icon">🌧️</span> Rain Clock · ${_spanLabel}</span>
        <div style="display:flex;align-items:center;gap:8px">
          ${reorder}
        </div>
      </div>
      ${viewBody}
      ${fcLegend}
      <div id="rc-foot-block">${sub}${foot}${hint}${accNote}${radarAgeNote}</div>
      <div id="rain-clock-detail" style="margin-top:8px"></div>
    </div>`;
  if(S._rainClockSelectedIdx!=null&&data.ready&&data.windows[S._rainClockSelectedIdx]){
    _rainClockRenderDetail(S._rainClockSelectedIdx);
  }
  _syncStormScope();
}

// v6.85: Storm Scope combined layout. When the sonar's time ring is on, the
// Rain Clock card is HIDDEN (not removed — it still renders every refresh,
// because its projection drives the ring and its footer text is mirrored
// below), the sonar card takes the Rain Clock's slot at the top of the
// Weather tab, and the Rain Clock's headline + footer lines appear under the
// sonar. Turning the ring off in the sonar ⚙️ restores the classic two-card
// layout. Runs only on renderRainClock (data refreshes), never per frame.
// v6.89: the window that covers minute 0 — the rain currently overhead.
// v7.41: one rule for "is the nearest precip actually coming at me". The same
// cos test the Rain Clock headline has always used, lifted out so the Storm
// Scope strip and tiles answer it identically instead of only the headline.
// cos > 0 means the steering vector points from the precip TOWARD the user.
function _rcNearestRelation(nearest){
  if(!nearest||nearest.brg==null||nearest.lat==null||nearest.lon==null
    ||typeof getHybridMovement!=='function'||typeof haversine!=='function')return null;
  const candidates=[],seen=new Set();
  const add=list=>{if(Array.isArray(list))for(const cell of list)if(cell&&!seen.has(cell)){seen.add(cell);candidates.push(cell)}};
  add(S._topStorms);add(S.storms);add(S._inboundShown);
  if(S._stormTiers)for(const list of Object.values(S._stormTiers))add(list);
  let closest=null,closestMi=Infinity;
  for(const cell of candidates){
    const lon=cell.lng!=null?cell.lng:cell.lon;
    if(cell.lat==null||lon==null)continue;
    const mi=haversine(nearest.lat,nearest.lon,cell.lat,lon);
    if(mi<closestMi){closest=cell;closestMi=mi}
  }
  // Do not apply whole-scene steering to an unrelated nearest radar pixel.
  // A nearby detected cell is required before describing that echo's motion.
  if(!closest||closestMi>8)return null;
  const mv=getHybridMovement(closest);
  if(!mv||mv.direction==null||!(mv.speed>=2))return null;
  const toUser=(nearest.brg+180)%360;
  const cos=Math.cos((mv.direction-toUser)*Math.PI/180);
  return {cos,closing:cos>0.3,receding:cos<-0.3,speedToward:mv.speed*cos,
    source:mv.source||'unknown',cellDistanceMi:closestMi};
}
function _rcNearestRelationText(relation,action){
  if(!relation)return '';
  const verb=action==='receding'?'moving away':action==='closing'?'moving closer':'sliding past';
  if(relation.source==='aloft')return 'wind-profile steering suggests '+verb;
  if(relation.source==='hybrid')return 'wind profile + local cell tracking suggest '+verb;
  if(relation.source==='frames')return 'local radar frames show it '+verb;
  if(relation.source==='observed'||relation.source==='storm')return 'local cell tracking shows it '+verb;
  return 'local motion estimate suggests '+verb;
}
// v7.41: where the rain in THIS window is actually coming from. The window owns
// its cells, so ask them — never the nearest radar pixel, which may be a
// different cell entirely, or be sliding away while this window is forecast rain
// that has no direction at all.
function _rcWindowOrigin(w){
  if(!w||!Array.isArray(w.cells)||!w.cells.length)return null;
  if(w.cells.some(c=>c&&c.forecast))return {forecast:true};
  let best=null;
  for(const c of w.cells){
    if(!c||c.dist==null||c.bearing==null)continue;
    if(!best||c.centerMin<best.centerMin)best=c;   // the one arriving FIRST
  }
  if(!best)return null;
  return {mi:best.dist,brg:best.bearing,forecast:false,centerMin:best.centerMin,
          dir:(typeof degToDir==='function')?degToDir(best.bearing):''};
}
// v7.66: LOCAL PRIORITY. The overnight accuracy watch (Dec 4) caught the strip
// timing a band 40-100 mi away while rain was already within 3-5 mi (3:37, 8:08)
// or while a cell 21 mi out was on a 3 mi pass with a 3:45 ETA (3:08) — the dial
// only carries Direct-tier (<=1.5 mi) cells, and rain-over-you only fires within
// OVERHEAD_MI. What is close comes first; the far band stays as a second clause.
const RC_NEAR_RAIN_MI=5;     // radar echo this close = "rain nearby"
const RC_LOCAL_CELL_MI=25;
const RC_LOCAL_HIT_MI=3;       // path this close = rain possible at you (else "cell passing")   // a Nearby-tier cell this close can headline its own ETA
function _rcLocalCell(){
  const g=S._stormTiers;if(!g)return null;
  const now=Date.now();const cands=[];
  for(const s of [].concat(g.direct||[],g.nearby||[])){
    if(!s||s.distance==null||s.distance>RC_LOCAL_CELL_MI)continue;
    let b=s._brief;try{if(!b)b=s._brief=calcStormETAForBriefing(s)}catch(e){b=null}
    if(!b||b.classification==='moving_away'||!(b.closingMph>0)||b.perpMissMi==null)continue;
    const e=s._eta;let m=null;
    if(e&&e.eta!=null&&typeof stormArrivalMin==='function')m=stormArrivalMin(s);
    else if(b.etaMin!=null)m=b.etaMin;
    if(m==null||!isFinite(m))continue;
    m=Math.max(0,m);
   cands.push({etaMin:m,mi:s.distance,dir:degToDir(s.bearing),bearing:s.bearing,missMi:b.perpMissMi,dbz:s.dbz});
  }
  if(!cands.length)return null;
  // soonest arrival sets the time; among cells due within 15 min of it, report
  // the one whose path comes closest to you
  const e0=Math.min(...cands.map(c=>c.etaMin));
  return cands.filter(c=>c.etaMin<=e0+15).sort((a,b)=>a.missMi-b.missMi)[0];
}
const RC_HOLD_LATER_MIN=20;   // a later retime bigger than this waits one scan
const RC_HOLD_AGREE_MIN=15;   // the confirming scan must land within this of it
function _rcHoldHeadline(newMs,from){
  const now=Date.now(),scan=S.scanTime||0,loc=(S.lat||0).toFixed(3)+','+(S.lon||0).toFixed(3);
  let h=S._rcHold;
  if(!h||h.loc!==loc||!(h.ms>now)){S._rcHold={ms:newMs,from,scan,loc,pend:null};return {ms:newMs,from,pendingMs:null}}
  if(newMs<=h.ms+RC_HOLD_LATER_MIN*60000){h.ms=newMs;h.from=from;h.scan=scan;h.pend=null;return {ms:newMs,from,pendingMs:null}}
  // later by more than the threshold
  if(h.pend&&h.pend.scan!==scan&&Math.abs(h.pend.ms-newMs)<=RC_HOLD_AGREE_MIN*60000){
    S._rcHold={ms:newMs,from,scan,loc,pend:null};return {ms:newMs,from,pendingMs:null};
  }
  if(scan===h.scan){h.ms=newMs;h.from=from;h.pend=null;return {ms:newMs,from,pendingMs:null}}   // same scan re-render: nothing to hold against
  h.pend={ms:newMs,scan};   // first scan with the later time: hold the old one
  return {ms:h.ms,from:h.from,pendingMs:newMs};
}
function _scopeNowWindow(d){
  if(!d||!d.windows)return null;
  return _scopeJoinGaps(d,d.windows.find(w=>w.startMin<=0&&w.endMin>=0)||null);
}
function _scopeJoinGaps(d,w0){
  if(!w0)return null;
  // v8.51: a gap of a few minutes is not the end of the rain — the next-hour row
  // already reads it that way (owner, Dec 23: "ends 20:57" beside "dry 21:04")
  const RAIN_GAP_MIN=4;   // PW_SEQ_MIN in pirate.js
  let end=w0.endMin,peak=w0.peakDbz;
  for(const w of d.windows.slice().sort((a,b)=>a.startMin-b.startMin))
    if(w!==w0&&w.endMin>end&&w.startMin-end<=RAIN_GAP_MIN){end=w.endMin;peak=Math.max(peak||0,w.peakDbz||0)}
  return end===w0.endMin?w0:{...w0,endMin:end,peakDbz:peak};
}
// v6.88: the "answer" line, promoted out of the mirrored Rain Clock headline
// into a compact dashboard strip directly under the dial — the thing people
// actually came to the card for, in one glance.
function _scopeGroup(label, body){
  if(!body)return '';
  return `<div style="padding:6px 0;text-align:left;line-height:1.4"><strong style="display:block;color:var(--text-primary)">${label}</strong>${body}</div>`;
}
// Current watch coverage comes from the same raw points as the live sonar.
function _scopeWatchLivePoints(points,lat,lon,dir,radius){
  const result={primary:null,extended:null};
  for(const p of points||[]){
    if(!Number.isFinite(p.lat)||!Number.isFinite(p.lng)||!Number.isFinite(p.dbz))continue;
    const mi=haversine(lat,lon,p.lat,p.lng);
    if(!Number.isFinite(mi)||mi>radius)continue;
    const bearing=(bearingDeg(lat,lon,p.lat,p.lng)+360)%360;
    const offset=Math.abs((bearing-dir+540)%360-180);
    const key=offset<=15?'primary':offset<=70?'extended':null;
    if(key&&(!result[key]||mi<result[key].mi))result[key]={mi,bearing,dbz:p.dbz};
  }
  return result;
}
function _scopeWatchHistoryGroup(la,fe){
  const h=S._regionalRadarHistory;
  const same=h&&h.key===[S._locReqId,S.lat,S.lon].join('|');
  if(same&&typeof maybeRefreshWatchHistory==='function')maybeRefreshWatchHistory();
  const wd=typeof watchDirHint==='function'&&typeof getSteeringMv==='function'?watchDirHint(getSteeringMv()):null;
  if(!wd||!Number.isFinite(wd.fromDeg))return _scopeBriefWatch(la,fe);
  const dir=(Math.round(wd.fromDeg)+360)%360;
  const radius=S.scanRadius||80;
  const w=same&&h.requestedRadius===radius&&h.watch&&h.watch.dir===dir?h.watch:null;
  const c=S._lastRadarCoverage,d=S._rainClockData;
  const valid=!!(d&&d.radarReady&&c&&Math.abs(c.lat-S.lat)<0.00001&&Math.abs(c.lon-S.lon)<0.00001&&Date.now()-c.at<=15*60000);
  const complete=valid&&c.total>0&&c.failed===0;
  const live=valid?_scopeWatchLivePoints(S._rawScanPts,S.lat,S.lon,dir,radius):null;
  const distance=mi=>S.radarMetric?Math.round(mi*1.609)+' km':Math.round(mi)+' mi';
  const body=(key,half)=>{
    const parts=[];
    if(live&&live[key])parts.push('Rain detected '+distance(live[key].mi)+' '+_dirWithDegrees(Math.round(live[key].bearing))+'.');
    else if(complete)parts.push('No rain detected within '+distance(radius)+'.');
    else if(valid)parts.push('Radar coverage incomplete; clear conditions not confirmed.');
    const r=w&&w[key];
    if(r&&Date.now()-r.validAt<=25*60000){
      const latest=r.rows[r.rows.length-1];
      if(latest.peak===0){
        if(!(complete&&live&&!live[key]&&w.radius>=radius))parts.push('History: no echoes in latest sampled frame (within '+distance(w.radius)+').');
      }
      else parts.push('History: '+r.label.toLowerCase()+' over '+r.spanMin+' min within '+distance(w.radius)+'.');
    }
    return parts.join(' ');
  };
  const primary=['Primary · '+_dirWithDegrees(dir,wd.from)+'.',body('primary',15), 'Watch this direction for possible new storm development.',_scopeWatchMotionText(fe)].filter(Boolean).join(' ');
  return _scopeBriefItem('👀 Watch directions',primary,'trend')+
    _scopeBriefItem('Extended watch area',body('extended',70),'trend');
}
function _scopeRegionalHistoryGroup(){
  const h=S._regionalRadarHistory;
  if(!h||h.key!==[S._locReqId,S.lat,S.lon].join('|'))return '';
  const r=h.result;
  if(r&&Date.now()-r.validAt<=25*60000)return _scopeBriefItem('Regional radar trend',r.label+' over '+r.spanMin+' min ('+(r.source||'RainViewer')+'). Not an individual storm trend.','trend');
  return h.loading?_scopeBriefItem('Regional radar trend','Checking recent radar history…','trend'):'';
}
function _scopeLifecycleGroup(){
  if(typeof getStormLifecycleOverview!=='function')return '';
  const overview=getStormLifecycleOverview();
  const s=overview&&overview.summary;
  // Keep collecting observations silently; progress and reasons remain in
  // Technical Analysis. Only show a meaningful, rated lifecycle result here.
  if(!s||!['developing','intensifying','steady','weakening','dissipating','regenerating'].includes(s.status)||!s.label||s.confidence==='not rated')return '';
  return _scopeBriefItem('Storm development',s.label+'.','trend');
}
function _scopeBriefItem(label,body,kind){
  if(!body)return '';
  return `<div class="sonar-brief-item ${kind||''}"><strong>${_scopeEscapeHtml(label)}</strong><span>${_scopeEscapeHtml(body)}</span></div>`;
}
function _scopeRelationShort(relation){
  if(!relation)return 'Motion not matched';
  const action=relation.receding?'Moving away':relation.closing?'Moving closer':'May pass';
  return action+(['aloft','hybrid','unknown'].includes(relation.source)?' (estimated)':'');
}
function _scopeBriefOutlook(){
  const model=_frontModelData();
  const fp=(typeof frontPassages==='function'&&model)?frontPassages(model):null;
  if(!fp)return '';
  const ageMs=model._ageMs!=null?model._ageMs:model.fetchedAt!=null?Math.max(0,Date.now()-Number(model.fetchedAt)):null;
  const ageNote=ageMs!=null&&ageMs>3*3600000?' Using forecast data '+Math.round(ageMs/3600000)+' hours old.':'';
  // Display already-computed events (or the last displayed estimate), never
  // rerun detection on past hours or treat a model estimate as an observation.
  const now=Date.now();
  let recent=fp.events.filter(e=>e.type!=='weak'&&e.t<now&&now-e.t<=6*3600000).sort((a,b)=>b.t-a.t)[0];
  if(!recent){
    try{
      const previous=JSON.parse(localStorage.getItem('st_frontEstimateSnapshot')||'null');
      const location=(S.lat||0).toFixed(3)+','+(S.lon||0).toFixed(3);
      if(previous&&previous.location===location&&Number.isFinite(previous.eventAt)
        &&previous.eventAt<now&&now-previous.eventAt<=6*3600000
        &&Number.isFinite(previous.recordedAt)&&previous.recordedAt<=now&&now-previous.recordedAt<=24*3600000){
        recent={t:previous.eventAt};
      }
    }catch(e){}
  }
  const recentNote=recent?'Earlier model estimate: '+(recent.type==='cold'?'cold-front':recent.type==='warm'?'warm-front':'frontal')+' passage '+_frontWhen(recent.t)+'. Passage is not confirmed by this forecast. ':'';
  const upcoming=fp.events.filter(e=>(e.type==='cold'||e.type==='warm')&&e.t>=now);
  const event=upcoming[0];
  if(event){
    // The front has not arrived yet: say it is expected, not that it is here.
    let outlook='Model estimate: reaches you '+_frontWhen(event.t)+'.';
    const after=[];
    if(event.dT24F!=null&&Number.isFinite(Number(event.dT24F))&&Math.abs(event.dT24F)>=2)
      after.push('temperatures run about '+Math.abs(event.dT24F)+'°F '+(event.dT24F<0?'cooler':'warmer'));
    if(event.windTo!=null)after.push('winds come from '+_dirWithDegrees(event.windTo)+(event.windAfterMph?' at '+event.windAfterMph+' mph':''));
    if(event.dTdF!=null&&Number.isFinite(Number(event.dTdF)))after.push('dew points '+(event.dTdF<0?'drop':'rise')+' about '+Math.abs(event.dTdF)+'°F');
    if(after.length)outlook+=' Afterward, '+(after.length>1?after.slice(0,-1).join(', ')+' and '+after[after.length-1]:after[0])+'.';
    // v7.97: a warm front followed by a cold one is one sequence, not the app
    // changing its mind — name the next one too
    const then=upcoming.find(e=>e!==event&&e.type!==event.type);
    if(then)outlook+=' Then a '+(then.type==='cold'?'cold':'warm')+' front '+_frontWhen(then.t)
      +(then.dT24F!=null&&Math.abs(then.dT24F)>=2?', about '+Math.abs(then.dT24F)+'°F '+(then.dT24F<0?'cooler':'warmer')+' after':'')+'.';
    const title=then?(event.type==='cold'?'Cold':'Warm')+' front, then '+(then.type==='cold'?'cold':'warm')+' front'
      :(event.type==='cold'?'Cold front expected':'Warm front expected');
    return _scopeBriefItem(title,recentNote+outlook+ageNote,'front');
  }
  const weak=fp.events.find(e=>e.type==='weak'&&e.t>=Date.now());
  if(weak)return _scopeBriefItem('Wind shift',recentNote+'A weak wind shift may occur '+_frontWhen(weak.t)+'; no defined frontal passage is indicated.'+ageNote,'front');
  return recentNote?_scopeBriefItem('Earlier front estimate',recentNote.trim()+ageNote,'front'):'';
}
function _scopeBriefWatch(la,fe){
  const parts=[];
  const wd=typeof watchDirHint==='function'?watchDirHint(typeof getSteeringMv==='function'?getSteeringMv():null):null;
  if(wd&&wd.text)parts.push(wd.fromDeg!=null?'Watch '+_dirWithDegrees(wd.fromDeg,wd.from)+' for possible new storm development.':wd.text);
  parts.push(_scopeWatchMotionText(fe));
  return _scopeBriefItem('👀 Watch directions',parts.filter(Boolean).join(' '),'');
}
function _scopeWatchMotionText(fe){
  const cv=(_sonarCfg.showLineMotion!==false&&typeof lineMotionBest==='function')?lineMotionBest():null;
  if(!cv||!(cv.speed>=2))return '';
  const subject=fe&&fe.isLine?'connected band':'echo field';
  const adj=cv.source==='radar'?'radar-measured':cv.source==='corfidi'||typeof lineSourceText!=='function'?'estimated':lineSourceText(cv,'adj');
  return adj.charAt(0).toUpperCase()+adj.slice(1)+' '+subject+' motion is '+_dirWithDegrees(cv.direction)+' at '+Math.round(cv.speed)+' mph.';
}
function _scopeForecastState(){
  const d=S._rainClockData;
  if(!d||!d.ready)return {label:'',body:''};
  if(!d.forecastReady)return {label:'FORECAST · UNAVAILABLE',body:'Hourly rain forecast is unavailable. Radar tracking remains separate; missing forecast hours are not dry-weather predictions.'};
  if(d.forecastPartial)return {label:'FORECAST · PARTIAL',body:'Hourly rain forecast is incomplete; some hours are unknown'+(Number.isFinite(d.missingForecastHours)?' ('+d.missingForecastHours+' missing)':'')+'. Radar tracking remains separate.'};
  if(d.fcReady){
    const timing=d.fcFirstMin==null?'Rain is shown in the hourly forecast.':d.fcFirstMin<=5?'The model suggests rain this hour.':'The model suggests rain around '+(typeof fmtClock==='function'?fmtClock(new Date(Date.now()+d.fcFirstMin*60000)):'in '+Math.round(d.fcFirstMin)+' min')+'.';
    return {label:'FORECAST',body:timing+' Model timing is separate from radar arrivals.'};
  }
  return {label:'FORECAST · NO RAIN IN AVAILABLE HOURS',body:'No rain is shown in the available hourly forecast within the dial window; this is not a guarantee of dry weather.'};
}
function _scopeBriefForecast(){
  const state=_scopeForecastState();
  const d=S._rainClockData;
  return d&&d.fcReady&&d.forecastReady?_scopeBriefItem('Rain forecast',state.body,d.forecastPartial?'caution':''):'';
}
function _scopeBriefTrainingRisk(){
  const cv=(_sonarCfg.showLineMotion!==false&&typeof lineMotionBest==='function')?lineMotionBest():null;
  return (typeof lineTrainingRisk==='function'?lineTrainingRisk():cv&&cv.training)
    ?_scopeBriefItem('Training risk','New cells may keep forming over the same ground.','risk')
    :'';
}
function _scopeBriefRainBand(la,fe){
  const estimates=_scopeLineEtaKinds(la,fe);
  if(!estimates.length)return '';
  const clock=minutes=>typeof fmtClock==='function'?fmtClock(new Date(Date.now()+minutes*60000)):'in '+Math.round(minutes)+' min';
  const parts=estimates.map(e=>(e.kind==='echo-path'?'Echo path':'Connected band edge')+' '+(e.etaMin<=5?'around now':'around '+clock(e.etaMin)));
  return _scopeBriefItem('Rain-band outlook',parts.join('; ')+'. Separate from the tracked-cell rain window; echo paths do not confirm a connected band.','');
}
function _scopeBriefUncertainty(){
  const d=S._rainClockData;
  if(!d||!d.ready)return '';
  const warnings=[];
  if(d.stale&&!d.forecast)warnings.push('Radar data is stale; arrival timing needs a fresh scan.');
  if(d.motionUnknown)warnings.push('Storm motion is unknown; radar arrival projections are limited.');
  if(d.radarReady===false&&!d.forecast&&!d.radarChecking)warnings.push('Radar data is unavailable; current rain cannot be confirmed.');
  if(d.radarPartial)warnings.push('Radar coverage is partial; precipitation may be missed.');
  else if(d.radarFilled)warnings.push('Some NOAA radar images did not load; RainViewer radar fills those areas.');
  if(d.forecastReady===false||d.forecastPartial)warnings.push(_scopeForecastState().body);
  // v7.98: back, neutral (owner: only once the radar speed works — LINE now
  // follows RainViewer cores over 20-min pairs). Cells (wind steering) and the
  // rain area can both be right; say they differ, not which way timing is off.
  const st=!d.forecast&&d.windows&&d.windows.length&&typeof getSteeringMv==='function'?getSteeringMv():null;
  const lm=st&&st.source==='aloft'&&typeof lineMotionBest==='function'?lineMotionBest():null;
  if(lm&&(lm.source==='radar'||lm.source==='nws')&&st.speed>=5&&lm.speed>=5&&(st.speed/lm.speed>=1.6||lm.speed/st.speed>=1.6))
    // v8.55 (owner): "line/front", the same thing the LINE reading shows, not "rain area"
    warnings.push('Storms are traveling at about '+Math.round(st.speed)+' mph, while the line/front is moving at '+Math.round(lm.speed)+' mph'+(lm.source==='nws'?' (NWS)':'')+'. Both can be right: storms move along the line at their own speed.');
  return _scopeBriefItem('Data limitations',warnings.join(' '),'caution');
}
function _scopeTechnicalAnalysis(la,fe,foot,moved){
  const overview=typeof getStormLifecycleOverview==='function'?getStormLifecycleOverview():null;
  const s=overview&&overview.summary,airflow=overview&&overview.airflow;
  const sections=[];
  const regional=S._regionalRadarHistory;
  if(regional&&regional.key===[S._locReqId,S.lat,S.lon].join('|')&&regional.result&&Date.now()-regional.result.validAt<=25*60000){
    const r=regional.result;
    if(regional.watch)sections.push('<h4>Watch sector analysis</h4><p>'+_scopeEscapeHtml('Primary ±15°; extended ±70° excluding the primary sector. Same bearing across all compared frames. Sampled radius '+regional.watch.radius+' mi, limited by mosaic coverage. Monitoring sectors are not impact probabilities.')+'</p>');
    sections.push('<h4>Historical regional radar</h4><p>'+_scopeEscapeHtml(r.rows.length+' complete '+(r.source||'RainViewer')+' frames over '+r.spanMin+' minutes. Fixed map area; echoes moving into or out of coverage may affect the trend.')+'</p>');
    sections.push('<p>'+_scopeEscapeHtml(r.rows.map(f=>new Date(f.time*1000).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})+' · peak '+f.peak+' dBZ · ≥30 dBZ '+f.area30+' pixels').join(' | '))+'</p>');
  }
  if(s){
    const span=Math.round((s.spanMs||0)/60000);
    const count=s.scanCount||0;
    let lifecycle=`${count} comparable radar observation${count===1?'':'s'} over ${span} min.`;
    if(s.radarSource)lifecycle+=` Radar: ${s.radarSource}.`;
    if(s.radarAgeMs!=null)lifecycle+=` Latest radar sample age: ${Math.round(s.radarAgeMs/60000)} min.`;
    if(s.lightningSource)lifecycle+=` Observed lightning: ${s.lightningSource}.`;
    if(s.confidence)lifecycle+=` Confidence: ${s.confidence}.`;
    if(s.reason)lifecycle+=` Diagnostic reason: ${s.reason}`;
    if(s.evidence&&s.evidence.length)lifecycle+=` Evidence: ${s.evidence.join('; ')}.`;
    lifecycle+=' Safeguards: at least 3 comparable radar scans across 15 min, a recent radar frame, and fresh observed lightning with agreeing trends.';
    sections.push(`<h4>Storm trend diagnostics</h4><p>${_scopeEscapeHtml(lifecycle)}</p>`);
  }
  if(airflow&&typeof formatStormRelativeAirflow==='function'){
    sections.push(`<h4>Storm-relative airflow sampling</h4><p>${_scopeEscapeHtml(formatStormRelativeAirflow(airflow,!!S.radarMetric))}</p>`);
  }else{
    sections.push('<h4>Storm-relative airflow sampling</h4><p>Unavailable: regional wind-grid context or storm motion is not currently usable.</p>');
  }
  if(Array.isArray(S._scopeMotionNotes)&&S._scopeMotionNotes.length){
    sections.push(`<h4>Movement sources and confidence</h4><p>${_scopeEscapeHtml(S._scopeMotionNotes.join(' · '))}</p>`);
  }
  const methods=[];
  // v7.94: the plain-language "Rain-band motion and geometry" section below
  // already gives the echo-path / band time; the method list keeps thresholds
  const explanation=typeof _lineArrivalTxt==='function'?(_lineArrivalTxt(la,fe)||'').trim():'';
  const clock=minutes=>typeof fmtClock==='function'?fmtClock(new Date(Date.now()+minutes*60000)):'in '+Math.round(minutes)+' min';
  if(la&&la.arrival&&!explanation){
    const a=la.arrival;
    methods.push(`Echo-path estimate: ${clock(a.etaMin)}${a.fromDeg!=null?' from '+_dirWithDegrees(a.fromDeg,a.fromDir):''}; threshold ≥${la.minDbz||20} dBZ, within ${la.corridorMi||3} mi of the projected path; ${typeof lineSourceText==='function'?lineSourceText({source:la.source},'adj'):(la.source==='radar'?'radar-measured':'Corfidi-estimated')} motion${la.speed?' at '+la.speed+' mph':''}; radar-age adjustment ${Math.round(la.radarAgeMin||0)} min. A point projection does not confirm a connected band.`);
  }
  if(fe&&fe.isLine&&fe.etaMin!=null&&!explanation){
    methods.push(`Connected-band estimate: ${clock(fe.etaMin)}${fe.leadMi!=null?', leading edge '+Math.round(fe.leadMi)+' mi away':''}; threshold ≥${fe.minDbz||30} dBZ, length ≥${fe.minLengthMi||60} mi, elongation ≥${fe.minElongation||2}:1; radar-age adjustment ${Math.round(fe.radarAgeMin||0)} min.`);
  }
  const d=S._rainClockData;
  if(d)methods.push(d.forecast?'The dial uses hourly forecast rain, not observed radar.':'Tracked-cell window threshold: ≥'+(typeof getRainFloorDbz==='function'?getRainFloorDbz():'unavailable')+' dBZ. Echo-path, connected-band and tracked-cell timing use different geometry; they may differ.');
  if(methods.length)sections.push(`<h4>Radar timing method</h4><p>${_scopeEscapeHtml(methods.join(' '))}</p>`);
  const radarSource=typeof radarSrcLabel==='function'?radarSrcLabel(S.radarSource):S.radarSource||'Current radar provider';
  const radarAge=S._radarAgeMs!=null?Math.max(0,Math.round(S._radarAgeMs/60000))+' min':'unavailable';
  const sampleStep=S._scanStep!=null?S._scanStep+' px':'not recorded';
  const scanRadius=S.scanRadius!=null?(S.radarMetric?Math.round(S.scanRadius*1.609)+' km':S.scanRadius+' mi'):'unavailable';
  sections.push(`<h4>Radar sampling</h4><p>${_scopeEscapeHtml(radarSource)} · data age ${_scopeEscapeHtml(radarAge)} · rain threshold ≥${_scopeEscapeHtml(String(typeof getRainFloorDbz==='function'?getRainFloorDbz():'unavailable'))} dBZ · sampling step ${_scopeEscapeHtml(sampleStep)} · scan radius ${_scopeEscapeHtml(scanRadius)}.</p>`);
  if(d&&d.nearest&&!/The nearest echo/.test(explanation)){
    const relation=_rcNearestRelation(d.nearest);
    if(relation)sections.push(`<h4>Nearest-echo motion</h4><p>${_scopeEscapeHtml(_rcNearestRelationText(relation,relation.receding?'receding':relation.closing?'closing':'passing'))}.</p>`);
  }
  const model=_frontModelData();
  const provenance=_frontModelProvenance(model);
  if(provenance)sections.push(`<h4>Forecast source and validity</h4><p>${_scopeEscapeHtml(provenance)}</p>`);
  if(model&&typeof frontPassages==='function'&&typeof _frontEstimateUpdateNote==='function'){
    const fp=frontPassages(model),event=fp&&fp.events.find(e=>e.type!=='weak'&&e.t>=Date.now())||fp&&fp.events.find(e=>e.type==='weak'&&e.t>=Date.now());
    const update=_frontEstimateUpdateNote(model,event).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
    if(update)sections.push(`<h4>Forecast estimate changes</h4><p>${_scopeEscapeHtml(update)}</p>`);
  }
  if(explanation)sections.push(`<h4>Rain-band motion and geometry</h4><p>${_scopeEscapeHtml(explanation)}</p>`);
  const technicalFoot=(foot||'').replace(/Radar-based estimate[^<]*/g,'').replace(/Forecast-based[^<]*/g,'')
    .replace(/Arrival times shifted[^<.]*radar age\.?/gi,'')
    .replace(/<[^>]*>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/\s+/g,' ').trim();
  if(technicalFoot)sections.push(`<h4>Additional timing notes</h4><p>${_scopeEscapeHtml(technicalFoot)}</p>`);
  return `<details class="sonar-technical"><summary>Technical Analysis &amp; Data Sources</summary><div class="sonar-technical-body">${moved||''}${sections.join('')}</div></details>`;
}
// v8.72: a connected band's straight-line time is dropped when the measured rain path
// passes well clear of you and so does the band's own rain. In 11 saved scans like
// that (Dec 14-26) rain never came close on time (home, Dec 26: "10:18 PM", path 27 mi NW).
const _BAND_CLEAR_MI=10;
function _scopeBandClear(la,fe){
  if(!fe||fe.etaMin==null||!la||la.arrival||!la.pass)return fe;
  const mi=la.pass.distanceMi??la.pass.mi;
  if(!(mi>=_BAND_CLEAR_MI)||(fe.missMi!=null&&fe.missMi<_BAND_CLEAR_MI))return fe;
  return {...fe,etaMin:null,missesYou:true,passesBy:true};
}
// v8.72: light echo (under 30 dBZ) more than 30 min out often fades or drifts off: over
// 931 saved scans (Dec 13-27) rain came on time for 25 of 68 such estimates, against 31 of
// 54 from 30 dBZ up. It gets no clock time, only "possible later". App tuning.
const _WEAK_DBZ=30,_WEAK_AFTER_MIN=30;
function _scopeWeakFar(la){
  const a=la&&la.arrival;
  return !!(a&&a.etaMin>_WEAK_AFTER_MIN&&Number.isFinite(a.peakDbz)&&Math.max(a.peakDbz,la.behind&&la.behind.dbz||0)<_WEAK_DBZ);
}
// v8.72: beside an echo-path arrival, a connected band counts only when its own rain
// crosses you and it comes first, or the echo is too weak to time (home, Dec 27: headline
// 7:29, band 5:53, rain about 5:50). A band off to the side was wrong each time.
const _BAND_HIT_MI=5,_BAND_SOONER_MIN=10;
function _scopeBandFor(la,fe){
  if(!la||!la.arrival)return _scopeBandClear(la,fe);
  if(!fe||!fe.isLine||fe.etaMin==null||fe.missMi==null||fe.missMi>_BAND_HIT_MI)return null;
  return _scopeWeakFar(la)||fe.etaMin<la.arrival.etaMin-_BAND_SOONER_MIN?fe:null;
}
function _scopeLineEtaKinds(la,fe){
  const estimates=[];
  if(la&&la.arrival&&!_scopeWeakFar(la))estimates.push({kind:'echo-path',etaMin:la.arrival.etaMin,dbz:la.minDbz||20,
    pathMi:la.corridorMi||3,radarAgeMin:la.radarAgeMin||0,
    fromDeg:la.arrival.fromDeg,fromDir:la.arrival.fromDir,
    // v8.47: with heavier rain behind it, name the first rain by its own strength
    peakDbz:la.behind?la.behind.leadDbz:la.arrival.peakDbz});
  if(fe&&fe.isLine&&fe.etaMin!=null)estimates.push({kind:'connected-band',etaMin:fe.etaMin,
    dbz:fe.minDbz||30,minLengthMi:fe.minLengthMi||60,minElongation:fe.minElongation||2,
    radarAgeMin:fe.radarAgeMin||0});
  return estimates;
}
// v7.94: "light–moderate rain" for an echo-path arrival, from its peak dBZ.
// An echo path follows one patch of rain; it is NOT a connected band, so it is
// never called "the rain band" (owner's screenshot, Dec 12).
function _scopeEtaRainLabel(e){
  if(!e||e.kind==='connected-band')return 'rain band';
  const cls=(typeof DBZ_SCALE!=='undefined'&&Number.isFinite(e.peakDbz))?DBZ_SCALE.filter(x=>e.peakDbz>=x.min).pop():null;
  if(!cls||cls.min<20)return 'rain';
  const l=cls.label.toLowerCase();
  return /rain/.test(l)?l:l+' rain';
}
// v8.47: "Moderate–heavy rain possible close behind." for the headline
function _scopeBehindTxt(la,clock){
  const b=la&&la.behind;if(!b)return '';
  const l=_scopeEtaRainLabel({peakDbz:Math.min(b.dbz,45)});
  return l.charAt(0).toUpperCase()+l.slice(1)+' possible '+(b.etaMin-b.leadMin<=10?'close behind':'around '+clock(b.etaMin))+'.';
}
// v8.55: rain within 5 mi and a lowest beam 5,000+ ft up: say radar can miss
// light rain here, instead of implying it is dry. App tuning.
const _BEAM_NOTE_FT=5000,_BEAM_NOTE_MI=5;
function _beamMissTxt(nearMi){
  if(nearMi==null||!(nearMi<=_BEAM_NOTE_MI)||typeof radarBeamFt!=='function'||(typeof isUSLocation==='function'&&!isUSLocation(S.lat,S.lon)))return '';
  const ft=radarBeamFt(S.lat,S.lon);if(!(ft>=_BEAM_NOTE_FT))return '';
  return ' It may already be raining: radar looks about '+(S.radarMetric?(Math.round(ft/3280.84*10)/10)+' km':(Math.round(ft/500)*500).toLocaleString('en-US')+' ft')+' up here and can miss low rain.';
}
function _scopeStatusStrip(_la,_feLine){
  S._scopeLineApproaching=false;S._scopeLineEta=null;
  const d=S._rainClockData;
  if(!d||!d.ready)return '';
  const now=Date.now();
  const _clock=(off)=>(typeof fmtClock==='function')?fmtClock(new Date(now+off*60000)):'';
  const nearTxt=d.nearest
    ?((S.radarMetric?Math.round(d.nearest.mi*1.609)+' KM':Math.round(d.nearest.mi)+' MI')+' '+_dirWithDegrees(d.nearest.brg,d.nearest.dir))
    :'';
  let icon,main,rest,warm,grouped=false,lineEtaActive=false,weakLater=false;
  const _mi=(v,dp)=>S.radarMetric?(v*1.609).toFixed(dp||0)+' KM':(+v).toFixed(dp||0)+' MI';
  const _nearMi=(d.nearest&&d.radarReady!==false)?d.nearest.mi:null;
  const _w0=(d.windows&&d.windows.length)?d.windows[0]:null;
  const _lc=(typeof _rcLocalCell==='function')?_rcLocalCell():null;
  // v7.94: a radar echo-path / band arrival well before the first tracked cell
  // leads the headline: it read "CELL CENTER ETA 23:49" while rain was due 21:16
  const _o0w=_w0?_rcWindowOrigin(_w0):null;
  const _cellT=_w0?((_o0w&&!_o0w.forecast&&_o0w.centerMin!=null)?_o0w.centerMin:_w0.startMin):null;
  const _le=_scopeLineEtaKinds(_la,_feLine).sort((a,b)=>a.etaMin-b.etaMin)[0]||null;
  const _leFirst=!!(_le&&_w0&&!d.forecast&&_o0w&&!_o0w.forecast&&_le.etaMin<_cellT-10);
  // the far band, kept visible as a second clause under a local headline
  const _nextBand=()=>{
    if(!_w0||_w0.startMin<=0)return '';
    // v8.49: when the rain starts, as the Radar rain window and the next-hour row
    // say — not when the cell's center arrives (owner, Dec 23: 18:55 vs 18:53)
    return ' More rain is possible around '+_clock(_w0.startMin)+'.';
  };
  // v8.72: light rain too far out to time, named beside a later, firmer arrival
  const _weak=d.radarReady!==false&&!d.stale&&_scopeWeakFar(_la),
    _sooner=t=>_weak&&_la.arrival.etaMin<t-10?' · LIGHT RAIN POSSIBLE SOONER':'';
  const _bh=d.radarReady===false||d.stale?'':_scopeBehindTxt(_la,_clock),_bhUp=_bh?' · '+_bh.slice(0,-1).toUpperCase():'';
  if(d.awaitingMotion){
    icon='📡';main=d.radarChecking?'CHECKING THE NEW RADAR…':'DETERMINING STORM MOTION';rest='';warm=false;
  }else if(d.rainingNow){
    // v6.89: "0 mi N" tells you nothing you can't see out the window — what you
    // want mid-storm is when it lets up. The projection already anchors a window
    // at minute 0 whenever rain is overhead (rainOverUserNow), so its endMin IS
    // the let-up time.
    const nw=_scopeNowWindow(d);
    icon='🌧';main='RAINING NOW';warm=true;
    // v8.13: one line says it all — how hard, as well as until when
    try{const ov=typeof rainOverUserNow==='function'?rainOverUserNow():null;if(ov&&ov.label)main+=' · '+String(ov.label).toUpperCase()}catch(e){}
    // v8.39: in a training band the end time is the last cell radar sees now,
    // not when the rain stops — say so instead of counting down
    let _tb=null;try{_tb=typeof trainingBandNow==='function'?trainingBandNow():null}catch(e){}
    if(_tb&&nw){
      rest='· TRAINING BAND · MAY KEEP REDEVELOPING'+(nw.endMin<(d.span||720)-1?' · RADAR SHOWS RAIN TO ~'+_clock(nw.endMin):'');
    }else if(nw&&nw.endMin<(d.span||720)-1){
      const left=Math.max(1,Math.round(nw.endMin));
      rest='· UNTIL '+_clock(nw.endMin)+' · '+(left<60?left+' MIN LEFT':_fmtRingOffset(left).replace('+','').toUpperCase()+' LEFT');
    }else if(nw){
      rest='· NO LET-UP ON THE DIAL';
    }else{
      rest=nearTxt?'· NEAREST '+nearTxt:'';
    }
    if(_bh)rest=(rest?rest+' ':'')+_bhUp.slice(1);
  }else if(_nearMi!=null&&_nearMi<=RC_NEAR_RAIN_MI){
    // v7.66: radar rain within a few miles beats any far-off arrival time
    const _rel=_rcNearestRelation(d.nearest);
    icon='🌧';main='RAIN NEARBY';warm=true;
    rest=(_rel?_scopeRelationShort(_rel)+'.':'Nearby echo motion is not resolved.')+_nextBand()+(_bh?' '+_bh:'')+_beamMissTxt(_nearMi);
  }else if(_lc&&(!_w0||_lc.etaMin<_w0.startMin-10)){
    // v7.66: a close cell on a near pass arrives before the band on the dial
    // An arrival time only when the track runs over you (within ~3 mi, a cell's
    // own rain shield); a wider pass is reported as a pass, not as rain.
    const lm=Math.max(1,Math.round(_lc.etaMin));
    const _hit=_lc.missMi<=RC_LOCAL_HIT_MI;
    icon='🌦';main=(_hit?'RAIN POSSIBLE ~':'CELL PASSING ~')+_clock(_lc.etaMin);warm=_hit;
    rest='· IN '+(lm<60?lm+' MIN':_fmtRingOffset(lm).replace('+','').toUpperCase())
      +' · '+_mi(_lc.mi)+' '+_dirWithDegrees(_lc.bearing,_lc.dir)+' · PATH ~'+_mi(_lc.missMi)+' OFF'+_nextBand();
  }else if(_leFirst){
    lineEtaActive=true;S._scopeLineEta={ms:Date.now()+_le.etaMin*60000,at:Date.now()};
    const lm=Math.max(1,Math.round(_le.etaMin));
    const what=_scopeEtaRainLabel(_le).toUpperCase();
    icon='🌦';main='RAIN MAY ARRIVE '+(_le.etaMin<=5?'SOON':'~'+_clock(_le.etaMin));
    rest='· IN '+(lm<60?lm+' MIN':_fmtRingOffset(lm).replace('+','').toUpperCase())
      +' · '+what+(_le.fromDeg!=null?' FROM THE '+_dirWithDegrees(_le.fromDeg,_le.fromDir):'')+(_le.kind==='echo-path'?_bhUp:'')
      +' · STORM CELL ~'+_clock(_cellT)+(_o0w.mi!=null?', '+_mi(_o0w.mi)+' '+_dirWithDegrees(_o0w.brg,_o0w.dir):'')+_sooner(_le.etaMin);
    warm=true;
  }else if(d.windows&&d.windows.length){
    const w0=d.windows[0];
    // v7.66: headline the cell's arrival — the SAME clock its storm card shows —
    // not the edge of the rain window (that stays in the Arrival window tile)
    const _o0=_rcWindowOrigin(w0);
    const _t0=(_o0&&!_o0.forecast&&_o0.centerMin!=null)?_o0.centerMin:w0.startMin;
    // v7.68: steady headline. A SOONER arrival shows at once (never delay a
    // warning); a jump more than RC_HOLD_LATER_MIN later is held for one radar
    // scan, marked UPDATING, and taken only if the next scan agrees.
    // v7.41: this line used to append `nearTxt` — the nearest radar pixel — to an
    // arrival time that frequently came from somewhere else entirely. On a
    // forecast-sourced dial the time is an hourly precipitation forecast while
    // nearTxt is a radar cell that can be receding, so the strip read
    // "RAIN 12:59 · IN 30 MIN · 13 MI WNW" for rain 13 mi WNW that was steering
    // AWAY at 317 degrees — two unrelated facts welded into one false sentence,
    // contradicting the Watch tile beside it. Ask the window where ITS rain
    // comes from instead.
    const org=_o0;
    const fromTxt=(org&&!org.forecast&&org.mi!=null)
      ?' · CELL '+(S.radarMetric?Math.round(org.mi*1.609)+' KM':Math.round(org.mi)+' MI')+' '+_dirWithDegrees(org.brg,org.dir)
      :((org&&org.forecast)||d.forecast?' · AREA FORECAST':'');
    const _h=(org&&!org.forecast)?_rcHoldHeadline(now+_t0*60000,fromTxt):{ms:now+_t0*60000,from:fromTxt,pendingMs:null};
    const _ts=(_h.ms-now)/60000,mins=Math.max(1,Math.round(_ts));
    icon=d.forecast?'🌦':'🌧';
    main=(org&&!org.forecast?'CELL CENTER ETA ':'FORECAST RAIN ')+_clock(_ts);
    rest='· IN '+(mins<60?mins+' MIN':_fmtRingOffset(mins).replace('+','').toUpperCase())+_h.from
      +(_h.pendingMs?' · UPDATING… NEW SCAN SAYS '+_clock((_h.pendingMs-now)/60000):'')+_sooner(_ts);
    warm=true;
  }else{
    // v7.43: "NO RAIN ON RADAR" (v7.42) was plainly false — the dial can be
    // covered in echoes and still land here, because what this branch actually
    // means is that nothing is INBOUND. Say that, and qualify it: the nearest
    // echo with which way it is going, or the radius we can honestly speak for
    // when there is no echo at all.
    main=d.radarReady===false?'RADAR DATA UNAVAILABLE':d.radarPartial?'RADAR COVERAGE PARTIAL':'NO RAIN CURRENTLY TRACKED TOWARD YOU';
    const bits=[];
    // v7.55: where the LINE itself is headed relative to you (estimate)

    // cells steering past you while the LINE advances onto you: the headline
    // must not say "no rain inbound" beside a line arrival time
    const lineEtas=_scopeLineEtaKinds(_la,_feLine);
    if(lineEtas.length){
      lineEtaActive=true;
      const earliest=Math.min(...lineEtas.map(e=>e.etaMin));
      S._scopeLineEta={ms:Date.now()+earliest*60000,at:Date.now()};
      main='RAIN MAY ARRIVE '+(earliest<=5?'SOON':_clock(earliest));
      // v7.94: say what is coming and from where, as the cell-first headline does
      const first=lineEtas.slice().sort((a,b)=>a.etaMin-b.etaMin)[0];
      const lab=_scopeEtaRainLabel(first);
      bits.push(lab.charAt(0).toUpperCase()+lab.slice(1)+(first.fromDeg!=null?' from the '+_dirWithDegrees(first.fromDeg,first.fromDir):'')+'.');
      if(_bh&&first.kind==='echo-path')bits.push(_bh);
      if(_sooner(earliest))bits.push('Light rain is possible sooner.');
      bits.push(lineEtas.length>1?'Radar timing estimates differ; see Technical Analysis.':'Radar estimate; not a guaranteed arrival.');
    }else if(_weak){
      main='RAIN POSSIBLE LATER';weakLater=true;
      const a=_la.arrival,lab=_scopeEtaRainLabel(a);
      bits.push(lab.charAt(0).toUpperCase()+lab.slice(1)+(a.mi!=null?' about '+_passDistance(a.mi)+' '+_dirWithDegrees(a.fromDeg,a.fromDir):'')+'. It may fade or shift before it gets here.');
    }else if(_la&&_la.pass&&_feLine&&_feLine.passesBy&&d.radarReady!==false&&!d.radarPartial){
      main='RAIN BAND MAY PASS NEARBY';
      bits.push(`Expected about ${_passDistance(_la.pass.distanceMi??_la.pass.mi)} ${_dirWithDegrees(_la.pass.bearing,_la.pass.dir)} of you. Its path may still shift.`);
    }else if(_la&&_la.pass){
      bits.push(`Rain echoes are projected to pass ${_passDistance(_la.pass.distanceMi??_la.pass.mi)} ${_dirWithDegrees(_la.pass.bearing,_la.pass.dir)} of you.`);
    }
    if(typeof falseEchoNote==='function'){const _fe=falseEchoNote();if(_fe)bits.push(_fe)}   // v8.66
    rest=bits.join(' ');
    grouped=true;
    icon=lineEtaActive||weakLater?'🌦':d.radarReady===false?'📡':(d.fcFirstMin!=null)?'🌤':'☀️';

    warm=lineEtaActive;
  }
  S._scopeLineApproaching=lineEtaActive;
  // v7.92: what the headline already says, so the summary below never repeats it
  S._scopeStripTxt=String((main||'')+' '+(rest||'')).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
  const bg=warm?'rgba(250,204,21,0.07)':'rgba(0,229,255,0.06)';
  const bd=warm?'rgba(250,204,21,0.28)':'rgba(0,229,255,0.22)';
  const fg=warm?'#facc15':'var(--accent-cyan)';
  return `<div style="display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;background:${bg};border:1px solid ${bd};border-radius:10px;padding:7px 10px">`
    +`<span style="font-size:0.9em">${icon}</span>`
    +`<span style="font-family:var(--font-mono);font-weight:800;font-size:0.8em;color:${fg};white-space:nowrap">${main}</span>`
    +(rest?`<div style="flex-basis:100%;font-size:0.75em;line-height:1.4;color:#abc8dd;text-align:center">${rest}</div>`:'')
    +`</div>`;
}
// v6.88: three columns of the numbers people ask for — nearest precip, the
// arrival window, and which way to watch — read from the same projection the
// bezel draws, so a cell can never disagree with its own dial.
function _scopeSummaryCells(){
  const d=S._rainClockData;
  if(!d||!d.ready)return '';
  const now=Date.now();
  const _clock=(off)=>(typeof fmtClock==='function')?fmtClock(new Date(now+off*60000)):'';
  const cell=(lab,val,sub,col)=>`<div style="background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:10px;padding:7px 6px;text-align:center;min-width:0">`
    +`<div style="font-size:0.55em;letter-spacing:0.07em;text-transform:uppercase;color:#93aec3;font-weight:700;line-height:1.3">${lab}</div>`
    +`<div style="font-size:${val.length>11?'0.68em':'0.84em'};font-weight:800;line-height:1.25;margin-top:3px;font-family:var(--font-mono);color:${col}">${val}</div>`
    +`<div style="font-size:0.52em;color:var(--text-secondary);line-height:1.3;margin-top:2px">${sub||'&nbsp;'}</div></div>`;
  // v7.91: words instead of "—" (owner's ask), same as the motion corners
  const _covered=d.radarReady&&!d.radarPartial;
  const _scopeTxt='within '+(S.radarMetric?Math.round((S.scanRadius||200)*1.609)+' km':(S.scanRadius||200)+' mi');
  // while storm motion is being resolved the projection is blanked on purpose:
  // that is "still scanning", not "no rain"
  const _scan=!!d.awaitingMotion,_scanTxt=d.radarChecking?'checking the new radar':'resolving storm motion';
  const nearVal=d.nearest?(S.radarMetric?Math.round(d.nearest.mi*1.609)+' km':Math.round(d.nearest.mi)+' mi'):(_scan?'Scanning…':_covered?'None in range':'No coverage');
  // v7.41: "13 mi WNW" beside a Watch tile reading SE is not wrong, but it is
  // unreadable without knowing whether a nearby cell track supports a direction.
  const _rel=_rcNearestRelation(d.nearest);
  const nearSub=d.nearest
    ?(_dirWithDegrees(d.nearest.brg,d.nearest.dir)+' · '+_scopeRelationShort(_rel))
    :(_scan?_scanTxt:_covered?_scopeTxt:'radar unavailable or incomplete');
  const nearCol=d.nearest?(d.nearest.mi<=15?'#fb923c':'#4ade80'):'var(--text-muted)';
  let arrLab='Radar rain window',arrVal=_scan?'Scanning…':_covered?'None':'No coverage',arrSub=_scan?_scanTxt:_covered?'No rain projected':'radar unavailable or incomplete',arrCol='var(--text-muted)';
  if(d.rainingNow){
    const nw=_scopeNowWindow(d);
    arrLab='Rain ends';arrCol='#facc15';
    if(nw&&nw.endMin<(d.span||720)-1){
      const left=Math.max(1,Math.round(nw.endMin));
      arrVal=_clock(nw.endMin);
      arrSub=(left<60?left+' min':_fmtRingOffset(left).replace('+',''))+' left';
      // v8.39: a training band can keep refilling past the last cell radar sees
      try{if(typeof trainingBandNow==='function'&&trainingBandNow()){arrVal='~'+arrVal;arrSub='training band · may run longer'}}catch(e){}
    }else{arrVal='Ongoing';arrSub=nw?'no let-up on the dial':'rain overhead'}
  }
  else if(d.windows&&d.windows.length){
    const w0=d.forecast?d.windows[0]:_scopeJoinGaps(d,d.windows[0]);
    const _a=_clock(w0.startMin),_b=_clock(w0.endMin);
    const _ap=_a.slice(-3),_bp=_b.slice(-3);
    // drop the redundant meridiem on the start when both ends share it
    arrVal=((_ap===' AM'||_ap===' PM')&&_ap===_bp)?(_a.slice(0,-3)+'–'+_b):(_a+'–'+_b);
    const dur=Math.max(1,Math.round(w0.endMin-w0.startMin));
    arrLab=d.forecast?'Forecast rain window':'Radar rain window';
    arrSub=d.forecast
      ?(dur<60?dur+' min':'about '+_fmtRingOffset(dur).replace('+',''))+' · hourly forecast'
      :(dur<60?dur+' min':'about '+_fmtRingOffset(dur).replace('+',''))+' · dBZ ≥'+getRainFloorDbz()+' · tracked cells';
    arrCol='#facc15';
  }
  else if(d.fcFirstMin!=null){
    // v7.42: no radar window, but the inner ring has forecast rain. Label the
    // tile for what it is so it reads differently from a radar arrival.
    const fm=Math.max(1,Math.round(d.fcFirstMin));
    arrLab='Forecast rain';
    // v7.71: the forecast hour has already started → say so, not "10:49 · 1 min"
    if(fm<=5){arrVal='This hour';arrSub='model forecast · inner ring'}
    else{arrVal=_clock(d.fcFirstMin);arrSub=(fm<60?fm+' min':_fmtRingOffset(fm).replace('+',''))+' · inner ring'}
    arrCol='#7dd3fc';
  }
  const _wMiss=(typeof _scopeMissingReason==='function')?_scopeMissingReason({lbl:'cells'}):'Not reported';
  let wVal=_wMiss==='Not reported'?'Unknown':_wMiss,wSub='no steering wind yet',wCol='var(--text-muted)';
  if(typeof watchDirHint==='function'){
    const wd=watchDirHint((typeof getSteeringMv==='function')?getSteeringMv():null);
    if(wd){
      wVal=_dirWithDegrees(wd.fromDeg,wd.from);
      wSub=Math.round((wd.fromDeg-15+360)%360)+'°–'+Math.round((wd.fromDeg+15)%360)+'°';
      wCol='#fbbf24';
    }
  }
  return `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:7px">`
    +cell('Nearest rain',nearVal,nearSub,nearCol)
    +cell(arrLab,arrVal,arrSub,arrCol)
    +cell('Watch',wVal,wSub,wCol)
    +`</div>`;
}
// v6.88: dBZ ramp for the bezel arcs, plus the dashed key for the inner
// forecast hairline whenever that ring is actually drawn.
function _scopeLegend(){
  const d=S._rainClockData;
  const fc=!!(d&&d.ready&&d.fcReady);
  const forecastState=_scopeForecastState().label;
  return `<div style="display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px;margin-top:7px;font-size:0.5em;letter-spacing:0.08em;color:var(--text-muted);font-weight:700">`
    +`<span style="color:var(--text-secondary)">dBZ</span><span>LIGHT</span>`
    +`<span style="display:inline-block;width:84px;height:6px;border-radius:3px;border:1px solid rgba(255,255,255,0.14);background:linear-gradient(90deg,#4ade80 0%,#facc15 45%,#fb923c 75%,#f87171 100%)"></span>`
    +`<span>HEAVY</span>`
    +(forecastState
      ?`<span style="display:inline-flex;align-items:center;gap:4px;${fc?'':'opacity:0.72'}"><span style="display:inline-block;width:16px;border-top:2px dashed ${fc?'#7fb0e0':'var(--text-muted)'}"></span>${forecastState}</span>`
      :'')
    +`</div>`;
}
// long ETA, Magellan style: minutes, then h, then days+h
function _fmtEtaLong(min){
  if(min<60)return '~'+min+' MIN';
  const h=Math.round(min/60);
  return h<48?'~'+h+' H':'~'+Math.floor(h/24)+' D '+(h%24)+' H';
}
// v7.55: one plain sentence on where the line goes relative to you
function _lineArrivalTxt(la,fe){
  if(!la&&!fe)return '';
  const mi=v=>S.radarMetric?Math.round(v*1.609)+' km':Math.round(v)+' mi';
  const _clock=off=>(typeof fmtClock==='function')?fmtClock(new Date(Date.now()+off*60000)):'+'+off+' min';
  let t='';
  const _nr=(S._rainClockData&&S._rainClockData.nearest)?S._rainClockData.nearest:null;
  const _rel=_nr?_rcNearestRelation(_nr):null;
  if(_nr&&_rel){
    t+=` The nearest echo (${mi(_nr.mi)}): ${_rcNearestRelationText(_rel,_rel.receding?'receding':_rel.closing?'closing':'passing')}.`;
  }
  if(la&&la.arrival){
    const a=la.arrival,cls=(typeof DBZ_SCALE!=='undefined')?DBZ_SCALE.filter(e=>a.peakDbz>=e.min).pop():null;
    const age=Math.max(0,Number(la.radarAgeMin)||0);
    t+=` An echo ≥${la.minDbz||20} dBZ within ${mi(la.corridorMi||3)} of the projected line-motion path reaches you around ${_clock(a.etaMin)} from the ${_dirWithDegrees(a.fromDeg,a.fromDir)}`+(cls?`, at ${cls.label.toLowerCase()} intensity`:'')+`. This is a point projection using ${typeof lineSourceText==='function'?lineSourceText({source:la.source},'adj'):(la.source==='radar'?'radar-measured':'Corfidi-estimated')} line motion${la.speed?' at '+la.speed+' mph':''}${age>0?'; adjusted earlier by about '+Math.round(age)+' min for radar age':''}; it does not confirm a connected band. New echoes can form or existing ones can weaken or shift.`;
  }
  if(fe&&fe.isLine&&fe.etaMin!=null){
    const age=Math.max(0,Number(fe.radarAgeMin)||0);
    t+=` A separate connected-band estimate uses echoes ≥${fe.minDbz||30} dBZ (at least ${fe.minLengthMi||60} mi long and ${fe.minElongation||2}:1 elongated). Its leading edge is about ${mi(fe.leadMi)} away, with an estimated ETA of ${_fmtEtaLong(fe.etaMin).toLowerCase().replace('~','')}${age>0?' after adjusting about '+Math.round(age)+' min for radar age':''}; band motion can still change.`;
  }else if(!la?.arrival&&la?.pass){
    t+=` On its current track, the radar echo field will pass about ${_passDistance(la.pass.distanceMi??la.pass.mi)} to your ${_dirWithDegrees(la.pass.bearing,la.pass.dir)}.`;
  }
  return t;
}
// v7.62: front passage at the user, from the 72-h meteogram (fronts.js)
function _frontWhen(t){
  const d=new Date(t),now=new Date(),clk=(typeof fmtClock==='function')?fmtClock(d):d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
  const sameDay=d.toDateString()===now.toDateString();
  return (sameDay?'today':d.toLocaleDateString([],{weekday:'long'}))+' at '+clk;
}
function _frontModelData(){
  return typeof frontMeteogramForLocation==='function'?frontMeteogramForLocation():S._pmet;
}
function _frontModelStamp(value){
  const stamp=typeof value==='number'?value:Date.parse(value);
  if(!Number.isFinite(stamp))return 'time unavailable';
  const date=new Date(stamp);
  const day=date.toLocaleDateString([],{month:'short',day:'numeric'});
  const clock=typeof fmtClock==='function'?fmtClock(date):date.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
  return day+' '+clock;
}
function _frontModelProvenance(m,now=Date.now()){
  if(!m)return '';
  const source=m._sourceLabel||m.sourceLabel||m.provider||'Forecast source unavailable';
  const dataAge=m._ageMs!=null&&Number.isFinite(Number(m._ageMs))?Number(m._ageMs)
    :m.fetchedAt!=null&&Number.isFinite(Number(m.fetchedAt))?Math.max(0,now-Number(m.fetchedAt)):null;
  const downloadAge=m._downloadAgeMs!=null&&Number.isFinite(Number(m._downloadAgeMs))?Number(m._downloadAgeMs)
    :m.downloadedAt!=null&&Number.isFinite(Number(m.downloadedAt))?Math.max(0,now-Number(m.downloadedAt)):dataAge;
  const ageText=ms=>{
    if(ms==null)return 'age unavailable';
    const mins=Math.floor(ms/60000);
    if(mins<1)return 'under 1 minute';
    if(mins<60)return mins+' minutes';
    const hours=Math.floor(mins/60),days=Math.floor(hours/24),remHours=hours%24,remMins=mins%60;
    if(days)return days+' day'+(days===1?'':'s')+(remHours?' '+remHours+' h':'');
    return hours+' h'+(remMins?' '+remMins+' min':'');
  };
  const validFrom=m.validFrom||m.times?.[0],validTo=m.validTo||m.times?.[m.times.length-1];
  const valid=validFrom&&validTo
    ?'valid '+_frontModelStamp(validFrom)+' – '+_frontModelStamp(validTo)
    :'valid period unavailable';
  const run=m.modelInitializationAvailable&&m.modelInitializedAt
    ?'model run '+_frontModelStamp(m.modelInitializedAt)
    :'model run time not supplied';
  return `${source} · data ${ageText(dataAge)} old · downloaded ${ageText(downloadAge)} ago · ${valid} · ${run}`;
}
function _frontUpdateSummary(previous,current){
  if(!previous||!current||previous.location!==current.location
    ||Number(current.fetchedAt)<=Number(previous.fetchedAt))return '';
  const previousAt=Number(previous.recordedAt),currentAt=Number(current.recordedAt)||Date.now();
  if(previousAt>0&&(currentAt<previousAt||currentAt-previousAt>72*3600000))return '';
  const delta=Number(current.eventAt)-Number(previous.eventAt);
  const minutes=Number.isFinite(delta)?Math.round(Math.abs(delta)/60000):null;
  const moved=minutes!=null&&minutes>=30
    ?` Passage estimate shifted ${delta<0?'earlier':'later'} by about ${minutes} minutes.`
    :'';
  const oldProvider=previous.provider||'unknown source',newProvider=current.provider||'unknown source';
  if(oldProvider!==newProvider)return `Forecast source changed from ${oldProvider} to ${newProvider}.${moved}`;
  const oldRun=previous.modelInitializedAt||null,newRun=current.modelInitializedAt||null;
  if(oldRun&&newRun&&oldRun!==newRun)return `Forecast model run changed from ${_frontModelStamp(oldRun)} to ${_frontModelStamp(newRun)}.${moved}`;
  if(moved){
    const runNote=newRun?'Reported model run is unchanged.':'The provider does not supply model-run time, so a new run cannot be ruled out.';
    return `Passage estimate updated.${moved} ${runNote}`;
  }
  return '';
}
function _frontEstimateUpdateNote(m,event){
  if(!m||!event||event.t==null)return '';
  const location=(S.lat||0).toFixed(3)+','+(S.lon||0).toFixed(3);
  const current={location,fetchedAt:Number(m.fetchedAt)||0,recordedAt:Date.now(),eventAt:Number(event.t),
    provider:m.provider||m._sourceLabel||m.sourceLabel||'unknown source',
    modelInitializedAt:m.modelInitializationAvailable?m.modelInitializedAt||null:null};
  let previous=null;
  try{previous=JSON.parse(localStorage.getItem('st_frontEstimateSnapshot')||'null')}catch(e){}
  let summary='';
  try{summary=_frontUpdateSummary(previous,current)}catch(e){}
  const shouldStore=!previous||previous.location!==current.location||Number(current.fetchedAt)>Number(previous.fetchedAt);
  if(shouldStore)try{localStorage.setItem('st_frontEstimateSnapshot',JSON.stringify(current))}catch(e){}
  return summary?`<span style="color:var(--text-muted)">${_scopeEscapeHtml(summary)}</span> `:'';
}
function _frontModelAgeNote(m){
  if(!m)return '';
  const text=_frontModelProvenance(m);
  return text?`<span style="color:var(--text-muted)">Forecast source: ${_scopeEscapeHtml(text)}.</span> `:'';
}
function _scopeLineMotion(kind){
      const parts=[];
      const wd=typeof watchDirHint==='function'?watchDirHint((typeof getSteeringMv==='function')?getSteeringMv():null):null;
      if(wd?.text)parts.push(wd.text);
      const cv=(_sonarCfg.showLineMotion!==false&&typeof lineMotionBest==='function')?lineMotionBest():null;
      if(cv&&cv.speed>=2){
        const dir=_dirWithDegrees(cv.direction);
        const radarMotion=kind==='echo-path'?'Radar echoes move '
          :kind==='connected-band'?'The connected band is moving ':'Radar echo field is moving ';
        let text=cv.source==='radar'
          ?radarMotion+dir+' at '+cv.speed+' mph by radar'+(cv.nws?', blended with the NWS '+(cv.nws.event||'warning')+' motion.':'.')
          :cv.source==='nws'?'The NWS reports the line moving '+dir+' at '+cv.speed+' mph.'
          :'Estimated '+(kind==='echo-path'?'echo-field':kind==='connected-band'?'connected-band':'radar echo-field')+' motion is '+dir+' at '+cv.speed+' mph.';
        if(cv.training)text+=' New cells may keep forming over the same ground.';
        parts.push('<span style="color:#a78bfa">'+text+'</span>');
      }
      return parts.join(' ');
    }
    function _scopeFrontGroup(now,force){
      const model=_frontModelData();
      const fronts=(typeof frontPassages==='function'&&model)?frontPassages(model):null;
      const front=fronts?.events.find(e=>e.type!=='weak'&&e.t>=now&&e.t-now<=24*3.6e6);
      if(front){
        const name=front.type==='cold'?'Cold front':front.type==='warm'?'Warm front':'Front';
        let body=_frontModelAgeNote(model)+_frontEstimateUpdateNote(model,front)+'Model estimates passage around '+_frontWhen(front.t)+'.';
        if(front.windTo!=null)body+=' Winds turn '+_dirWithDegrees(front.windTo)+(front.windAfterMph?' '+front.windAfterMph+' mph':'')+'.';
        if(front.dTdF!=null)body+=' Dew points '+(front.dTdF<0?'drop':'rise')+' about '+Math.abs(front.dTdF)+'°F.';
        return _scopeGroup(name+' expected',body);
      }
      if(!force)return '';
      const outlook=_frontTxt();
      return _scopeGroup('Air-mass forecast',outlook||'<span style="color:var(--text-muted)">Model air-mass outlook is unavailable right now.</span>');
    }
    function _frontTxt(){
  const model=_frontModelData();
  const fp=(typeof frontPassages==='function'&&model)?frontPassages(model):null;
  if(!fp)return '';
  const ageNote=_frontModelAgeNote(model);
  const strong=fp.events.find(e=>e.type!=='weak'),weak=fp.events.find(e=>e.type==='weak');
  const updateNote=_frontEstimateUpdateNote(model,strong||weak);
  const days=Math.max(1,Math.round(fp.horizonH/24));
  if(strong&&strong.type==='cold')return `${ageNote}${updateNote}<span style="color:#93c5fd">❄️ Cold front expected ${_frontWhen(strong.t)} (model estimate). Winds turn ${_dirWithDegrees(strong.windTo)}${strong.windAfterMph?' '+strong.windAfterMph+' mph':''}, dew points drop about ${Math.abs(strong.dTdF)}°F.</span>`;
  if(strong&&strong.type==='warm')return `${ageNote}${updateNote}<span style="color:#fca5a5">Warm front expected ${_frontWhen(strong.t)} (model estimate). Winds back to ${_dirWithDegrees(strong.windTo)}, dew points rise about ${Math.abs(strong.dTdF)}°F.</span>`;
  if(weak)return `${ageNote}${updateNote}<span style="color:var(--text-muted)">Only a weak wind shift ≈ ${_frontWhen(weak.t)} — no real change of air mass in the next ${days} days (model).</span>`;
  return `${ageNote}<span style="color:var(--text-muted)">No front reaches you in the next ${days} days (model).</span>`;
}
// v7.92: the summary under the dial says only what the strip, tiles and dial
// corners do not (owner: the old sections repeated one another and the
// headline). NEXT = what comes after now; TREND = one line, only when it says
// something; the model forecast only when radar shows nothing soon. Method
// caveats and per-sector history move to Technical Analysis.
function _scopeBriefDist(mi){return S.radarMetric?Math.round(mi*1.609)+' km':Math.round(mi)+' mi'}
function _scopeBriefClock(min){return typeof fmtClock==='function'?fmtClock(new Date(Date.now()+min*60000)):'in '+Math.round(min)+' min'}
function _scopeBriefIn(min){const m=Math.max(1,Math.round(min));return m<60?m+' min':_fmtRingOffset(m).replace('+','')}
// earliest radar arrival AFTER the current moment (cell window or band)
function _scopeBriefNextArrival(la,fe){
  const d=S._rainClockData;if(!d||!d.ready||d.awaitingMotion)return null;
  const nw=d.rainingNow?_scopeNowWindow(d):null;
  let best=null;
  if(!d.forecast)for(const w of d.windows||[]){
    if(w===nw||!(w.startMin>0)||(nw&&w.endMin<=nw.endMin))continue;
    const org=_rcWindowOrigin(w),t=w.startMin;   // v8.49: rain start, not cell center
    if(!best||t<best.etaMin)best={kind:'cell',etaMin:t,org,centerMin:org&&!org.forecast?org.centerMin:null};
  }
  for(const e of _scopeLineEtaKinds(la,fe)){
    if(e.etaMin<=5&&d.rainingNow)continue;            // the band is the rain you are in
    if(!best||e.etaMin<best.etaMin)best={kind:e.kind,etaMin:e.etaMin,fromDeg:e.fromDeg,fromDir:e.fromDir,peakDbz:e.peakDbz};
  }
  return best;
}
function _scopeBriefNext(la,fe){
  const d=S._rainClockData;if(!d||!d.ready||d.awaitingMotion)return '';
  const parts=[];
  let next=_scopeBriefNextArrival(la,fe);
  // the headline already covers rain arriving within minutes, and any time it
  // already prints; the summary only adds what the strip does not say
  const strip=S._scopeStripTxt||'';
  if(next&&(next.etaMin<=5||strip.includes(_scopeBriefClock(next.etaMin))||(next.centerMin!=null&&strip.includes(_scopeBriefClock(next.centerMin)))))next={...next,shown:true};
  const cv=(_sonarCfg.showLineMotion!==false&&typeof lineMotionBest==='function')?lineMotionBest():null;
  if(next&&next.shown){/* timing is in the headline */}
  else if(next&&next.kind==='cell'){
    const o=next.org;
    parts.push((d.rainingNow?'More rain':'Rain')+' about '+_scopeBriefClock(next.etaMin)+' (in '+_scopeBriefIn(next.etaMin)+')'
      +(o&&o.mi!=null?' from a cell now '+_scopeBriefDist(o.mi)+' '+o.dir:'')+'.');
  }else if(next&&next.kind==='connected-band'){
    parts.push(next.etaMin<=5?'The rain band is arriving now.'
      :'The rain band reaches you about '+_scopeBriefClock(next.etaMin)+' (in '+_scopeBriefIn(next.etaMin)+').');
  }else if(next){
    const lab=_scopeEtaRainLabel(next);
    parts.push((d.rainingNow?'More '+lab:lab.charAt(0).toUpperCase()+lab.slice(1))+' may reach you '
      +(next.etaMin<=5?'within minutes':'about '+_scopeBriefClock(next.etaMin)+' (in '+_scopeBriefIn(next.etaMin)+')')
      +(next.fromDeg!=null?' from the '+_dirWithDegrees(next.fromDeg,next.fromDir):'')+'.');
  }
  // band speed/direction already sits in the LINE corner: not repeated here
  if(!next){
    if(d.rainingNow)parts.push('Nothing else is tracked toward you after this rain.');
    else if(_scopeWeakFar(la))parts.push('Light rain is heading your way, but it is too weak and far off to time.');
    else parts.push(d.radarReady===false?'No radar picture right now, so nearby rain is unknown.':'Nothing is tracked toward you.');   // the Watch tile shows where new storms would come from
    // v8.03: the forecast tile can show a model rain time while radar tracks
    // nothing (owner, Dec 14: "Forecast rain 11:59 · 3h27" beside "Nothing is
    // tracked toward you"); say both so the summary matches the tile
    const fcMin=d.fcReady&&d.forecastReady!==false?d.fcFirstMin:null;
    if(fcMin!=null&&!d.rainingNow&&!_scopeWeakFar(la)){
      if(d.radarReady!==false)parts[parts.length-1]=parts[parts.length-1].replace(/\.$/,' on radar.');
      parts.push(fcMin<=5?'The forecast model suggests rain this hour.'
        :'The forecast model suggests rain around '+_scopeBriefClock(fcMin)+' (in '+_scopeBriefIn(fcMin)+').');
    }
  }
  const training=typeof lineTrainingRisk==='function'?lineTrainingRisk():!!(cv&&cv.training);
  const onlyRisk=!parts.length&&training;
  if(training)parts.push('New cells may keep forming over the same ground.');
  return _scopeBriefItem(onlyRisk?'Training risk':'Next',parts.join(' '),training?'risk':'');
}
function _scopeBriefTrend(){
  if(typeof getStormLifecycleOverview==='function'){
    const s=(getStormLifecycleOverview()||{}).summary;
    if(s&&['developing','intensifying','steady','weakening','dissipating','regenerating'].includes(s.status)&&s.label&&s.confidence!=='not rated')
      return _scopeBriefItem('Trend',s.label+'.','trend');
  }
  const h=S._regionalRadarHistory;
  if(!h||h.key!==[S._locReqId,S.lat,S.lon].join('|'))return '';
  // v7.94: rain coming from the watch direction is what reaches you; when that
  // sector is clearly changing, say so ahead of the region-wide average
  const wd=typeof watchDirHint==='function'&&typeof getSteeringMv==='function'?watchDirHint(getSteeringMv()):null;
  const dir=wd&&Number.isFinite(wd.fromDeg)?(Math.round(wd.fromDeg)+360)%360:null;
  const p=dir!=null&&h.watch&&h.watch.dir===dir?h.watch.primary:null;
  const pl=p&&p.rows&&p.rows.length?p.rows[p.rows.length-1]:null;
  if(p&&Date.now()-p.validAt<=25*60000&&pl&&pl.peak>0&&p.label&&!/mixed|little change/i.test(p.label))
    return _scopeBriefItem('Trend','Rain to the '+_dirWithDegrees(dir,wd.from)+', your watch direction: '+p.label.toLowerCase()+' over the last '+p.spanMin+' min.','trend');
  const r=h.result;
  if(!r||Date.now()-r.validAt>25*60000||/mixed/i.test(r.label||''))return '';
  return _scopeBriefItem('Trend',r.label+' over the last '+r.spanMin+' min.','trend');
}
// model rain, only when radar has nothing to say for the next ~2 h
function _scopeBriefModelRain(la,fe){
  const d=S._rainClockData;
  if(!d||!d.ready||!d.fcReady||!d.forecastReady||d.fcFirstMin==null)return '';
  if(d.rainingNow||(d.nearest&&d.nearest.mi<=30))return '';
  const next=_scopeBriefNextArrival(la,fe);if(next&&next.etaMin<=120)return '';
  if(!next)return '';                                   // v8.03: Next already names the model time
  return _scopeBriefItem('Rain forecast',d.fcFirstMin<=5?'The model suggests rain this hour.'
    :'The model suggests rain around '+_scopeBriefClock(d.fcFirstMin)+'.',d.forecastPartial?'caution':'');
}
// summary items moved into Technical Analysis keep their wording
function _scopeBriefToTechnical(html){
  return (html||'').replace(/<div class="sonar-brief-item[^"]*"><strong>([^<]*)<\/strong><span>([^<]*)<\/span><\/div>/g,'<h4>$1</h4><p>$2</p>');
}
// v8.01: a narrow heavy line that has not moved for ~40 min (RainViewer frames)
function _scopeBriefStationaryLine(){
  const st=S._stationaryLines;
  if(!st||!st.lines||!st.lines.length||Date.now()-st.at>20*60000)return '';
  if(Math.abs(st.lat-S.lat)>0.1||Math.abs(st.lon-S.lon)>0.1)return '';
  const R=S.scanRadius||200,l=st.lines.find(x=>x.nearestMi<=R);
  if(!l)return '';
  const dist=mi=>S.radarMetric?Math.round(mi*1.609)+' km':Math.round(mi)+' mi';
  const nm=d=>typeof degToDir==='function'?degToDir(d):'';
  const axis=nm(l.axisDeg)+'–'+nm((l.axisDeg+180)%360);
  const body=l.nearestMi<=5
    ?'A line of heavy rain over you has stayed in place for '+l.minutes+' min; rain keeps falling on the same ground (flooding risk).'
    :'A narrow line of heavy rain '+dist(l.nearestMi)+' '+_dirWithDegrees(l.bearing)+' ('+dist(l.lengthMi)+' long, running '+axis+') has stayed in place for '+l.minutes+' min; rain keeps falling on the same areas there.';
  return _scopeBriefItem(l.nearestMi<=15?'Stationary line · training risk':'Stationary line',body,'risk');
}
function _scopeWatchLine(la,fe){
  // v8.13: in the card layout the front outlook lives in the Forecast card,
  // next to the chart it explains (layout.js mounts S._wxOutlookHtml there)
  const _cards=typeof wxCardsOn==='function'&&wxCardsOn();
  const _outlook=_scopeBriefOutlook();
  S._wxOutlookHtml=_outlook;
  if(_cards&&typeof wxMountOutlook==='function')try{wxMountOutlook()}catch(e){}
  const items=[
    _scopeBriefNext(la,fe),
    _scopeBriefStationaryLine(),
    _scopeBriefTrend(),
    _scopeBriefModelRain(la,fe),
    _cards?'':_outlook,
    _scopeBriefUncertainty(),
  ].filter(Boolean);
  // v7.94: no "Rain-band outlook" (the timing method says it) and no empty
  // "Forecast timing" line
  const moved=_scopeBriefToTechnical(_scopeWatchHistoryGroup(la,fe)+_scopeRegionalHistoryGroup());
  const technical=_scopeTechnicalAnalysis(la,fe,S._rcFootRest||'',moved);
  return items.length
    ?`<div class="sonar-brief" aria-label="Radar summary">${items.join('')}${technical}</div>`
    :technical;
}
// v8.13: the written brief (Next, Trend, Technical) in its own box under the
// Next Hour slot, so the minute chart sits right below the readouts.
function _wxSyncBrief(ms,info,html){
  let slot=document.getElementById('sonar-nexthour-slot'),brief=document.getElementById('mini-sonar-brief');
  if(!html){if(slot)slot.remove();if(brief)brief.remove();return}
  if(!slot){slot=document.createElement('div');slot.id='sonar-nexthour-slot'}
  if(!brief){brief=document.createElement('div');brief.id='mini-sonar-brief'}
  // v8.16: with the Station layout the sonar lives in the console, so the Next
  // Hour block and the brief stay in the Rain & Storms card
  if(typeof stationOn==='function'&&stationOn()){if(slot.parentElement!==ms)ms.appendChild(slot)}
  else if(info.nextElementSibling!==slot)info.after(slot);
  if(slot.nextElementSibling!==brief)slot.after(brief);
  if(brief._last!==html){
    const d=brief.querySelector('.sonar-technical'),open=!!(d&&d.open);
    brief._last=html;brief.innerHTML=html;
    const u=brief.querySelector('.sonar-technical');if(u)u.open=open;
  }
  if(typeof renderNextHour==='function'&&!document.getElementById('nexthour-block'))try{renderNextHour()}catch(e){}
}
// v8.72: redraw the scrolling bar when the headline's rain time appears, goes or moves
function _tickerFollowHeadline(){
  const a=S._scopeLineEta?S._scopeLineEta.ms:null,b=S._tickerLineMs??null;
  if((a==null)===(b==null)&&(a==null||Math.abs(a-b)<3*60000))return;
  if(typeof updateThreatTicker==='function')try{updateThreatTicker()}catch(e){}
}
function _syncStormScope(){
  const rc=document.getElementById('rain-clock');
  const ms=document.getElementById('mini-sonar-card');
  if(typeof fc16RenderAll==='function')try{fc16RenderAll()}catch(e){}   // Today tile: "Raining now"
  if(!rc||!ms)return;
  const la=typeof lineArrivalEstimate==='function'?lineArrivalEstimate():null;
  const fe=_scopeBandFor(la,typeof lineFrontEta==='function'?lineFrontEta():null);
  S._scopeBandPass=la&&la.pass&&!(fe&&fe.etaMin!=null)?la.pass:null;
  const combined=_sonarCfg.showTimeRing!==false;
  rc.style.display=combined?'none':'';
  const info=document.getElementById('mini-sonar-rc-info');
  if(combined){
    // hoist the sonar card into the Rain Clock's slot (both are top-level
    // children of #page-weather; walk up defensively in case of wrappers)
    try{
      let rcTop=rc;while(rcTop.parentElement&&rcTop.parentElement.id!=='page-weather')rcTop=rcTop.parentElement;
      let msTop=ms;while(msTop.parentElement&&msTop.parentElement.id!=='page-weather')msTop=msTop.parentElement;
      if(rcTop.parentElement&&rcTop.parentElement===msTop.parentElement&&msTop!==rcTop.nextElementSibling&&msTop!==rcTop){
        rcTop.parentElement.insertBefore(msTop,rcTop);
      }
    }catch(e){}
    if(info){
      // The instrument headline and fixed three readouts stay adjacent to the
      // dial; a short field brief follows, with deeper diagnostics collapsed.
      const status=_scopeStatusStrip(la,fe);_tickerFollowHeadline();const details=_scopeWatchLine(la,fe);
      // v8.13: card layout puts the Next Hour block between the readouts and the brief
      const _cards=typeof wxCardsOn==='function'&&wxCardsOn();
      const _mh=typeof mixHint==='function'?mixHint():'';
      const _mhHtml=_mh?'<div class="mix-hint" style="font-size:0.74em;color:#a5d8ff;margin:6px 8px;text-align:center;line-height:1.35">'+_mh+'</div>':'';
      const head=status+_mhHtml+_scopeSummaryCells()+_scopeLegend()+(_cards?'':details);
      // v6.86: tap-through text view. Tapping the radar flips between the
      // compact summary and the Rain Clock's plain-language arrival details
      // (the same phrases the RC's TEXT view shows) — no settings hunting.
      let detail='';
      const ph=S._rcPhrases;
      if(S._scopeTextView&&ph&&ph.length){
        detail=ph.map(p=>`<div style="background:var(--bg-elevated);border:1px solid var(--border-subtle);border-radius:8px;padding:7px 10px;margin-top:6px;text-align:left"><div style="font-size:0.72em;font-weight:700;color:var(--text-primary)">${p.title}</div><div style="font-size:0.66em;color:var(--text-secondary);line-height:1.45;margin-top:2px">${p.body}</div></div>`).join('');
      }
      // the ⇄ hint lives on the caption below (drawMiniSonar), so it stays the
      // last line on the card now that the caption sits under this block
      const html=head+(_cards?'':detail);
      _wxSyncBrief(ms,info,_cards?details+detail:'');
      // v8.25: say snow / rain-snow / freezing rain when that is what is falling
      const _pk=typeof precipKindNow==='function'?precipKindNow().kind:'rain';
      if(info._last!==html+_pk){
        const disclosure=info.querySelector('.sonar-technical');
        const expanded=!!(disclosure&&disclosure.open);
        info._last=html+_pk;info.innerHTML=html;
        if(typeof ptypeApply==='function')ptypeApply(info,_pk);
        const updated=info.querySelector('.sonar-technical');
        if(updated)updated.open=expanded;
      }
      {const _br=document.getElementById('mini-sonar-brief');if(_br&&_br._pk!==_br._last+_pk&&typeof ptypeApply==='function'){ptypeApply(_br,_pk);_br._pk=_br._last+_pk}}
      info.style.display='';
    }
  }else if(info){info.style.display='none';if(info._last!==''){info._last='';info.innerHTML=''}}
}
// v6.86: sonar tap → toggle the arrival-details text view (session-only, like
// the Rain Clock's own dial↔text toggle). Falls back to the RC's toggle when
// the combined layout is off (ring disabled → the RC card is visible instead).
function _scopeToggleText(){
  if(_sonarCfg.showTimeRing===false){try{_rainClockToggleView()}catch(e){}return}
  S._scopeTextView=!S._scopeTextView;
  _syncStormScope();
}

// v4.49: dial ↔ text view toggle. Tapping the dial center (or the TEXT/DIAL
// button in the card header) flips S._rainClockTextView and re-renders. State
// is intentionally NOT persisted — each session starts on the dial.
function _rainClockToggleView(){
  S._rainClockTextView=!S._rainClockTextView;
  if(typeof renderRainClock==='function')renderRainClock();
}
window._rainClockToggleView=_rainClockToggleView;

// v4.46: outer wall-clock labels redraw every 60s without rebuilding the
// whole SVG, so the "Now" position always matches the current minute.
let _rainClockTickTimer=null;
function _rainClockStartTick(){
  if(_rainClockTickTimer)return;
  _rainClockTickTimer=setInterval(()=>{
    // v4.48: selector targets the tspan (not text), because v4.47 moved
    // data-rc-outer from the parent <text> onto the inner time <tspan> when
    // the labels were collapsed into combined offset+time stacks.
    // v4.70: labels carry data-rc-min (offset in minutes for the current dynamic
    // span). The old code used data-rc-outer * 1 hour, which only matched a 6×60
    // dial and showed wrong times on any other span.
    const els=document.querySelectorAll('[data-rc-min]');
    if(!els.length)return;
    const now=Date.now();
    els.forEach(t=>{
      const m=parseFloat(t.getAttribute('data-rc-min'));
      if(isNaN(m))return;
      t.textContent=fmtClock(new Date(now+m*60000));
    });
  },60000);
}
if(typeof window!=='undefined'){try{_rainClockStartTick()}catch(e){}}

function _rainClockSelectWindow(idx){
  const data=S._rainClockData;
  if(!data||!data.windows||!data.windows[idx])return;
  S._rainClockSelectedIdx=(S._rainClockSelectedIdx===idx)?null:idx;
  if(S._rainClockSelectedIdx==null){
    const panel=document.getElementById('rain-clock-detail');
    if(panel)panel.innerHTML='';
    return;
  }
  _rainClockRenderDetail(S._rainClockSelectedIdx);
}

function _rainClockRenderDetail(idx){
  const panel=document.getElementById('rain-clock-detail');
  if(!panel)return;
  const data=S._rainClockData;
  if(!data||!data.windows||!data.windows[idx]){panel.innerHTML='';return}
  const w=data.windows[idx];
  const now=Date.now();
  const startClock=fmtClock(new Date(now+w.startMin*60000));
  const endClock=fmtClock(new Date(now+w.endMin*60000));
  const etaTxt=w.startMin===0?`now → ${endClock}`:`${startClock} → ${endClock}`;
  const cells=w.cells||[];
  const modelWindow=!!(data.forecast||cells.some(c=>c&&c.forecast));
  const windowLabel=modelWindow?'Hourly forecast window':'Radar projection window';
  const sourceDetail=modelWindow?'Hourly model output, not a radar observation.'
    :data.rainingNow&&w.startMin===0?'Radar confirms rain here; end time uses the local cell-motion estimate.'
      :'Radar-tracked cells projected using current motion; window threshold ≥'+getRainFloorDbz()+' dBZ.';
  let rows='';
  if(!cells.length){
    rows=`<div style="font-size:0.7em;color:var(--text-muted);padding:4px 6px">No contributing cells identified for this window.</div>`;
  } else {
    cells.forEach(c=>{
      const color=(typeof dbzHex==='function')?dbzHex(c.dbz):'#39ff14';
      const cellEta=c.tIn===0?'overhead':`+${c.tIn}-${c.tOut} min`;
      const cellSource=c.forecast?'hourly model forecast':'radar-tracked cell';
      // Distance is only meaningful for ACTUAL radar storm cells. Synthetic
      // forecast cells sit at the user's location (dist 0) and overhead cells are
      // at ~0 mi, so a "0.0 mi" readout there is just confusing — omit it and let
      // the ETA ("overhead"/projection) speak for those. Real (>0 mi) storms keep it.
      const distTxt=(c.forecast||!(c.dist>0))?'':(()=>{const distStr=S.radarMetric?(c.dist*1.609).toFixed(1)+' km':c.dist.toFixed(1)+' mi';return ` · ${distStr} ${_dirWithDegrees(c.bearing)}`;})();
      // Horizon is not a measured accuracy score. Keep the short lead time
      // visible without implying this ETA has been calibrated.
      const _conf=(c.centerMin!=null&&c.centerMin<=30)
        ?{t:'Near-term estimate · timing may shift',c:'#34d399'}
        :{t:'Projection · may shift',c:'#fbbf24'};
      const confTag=`<span style="color:${_conf.c};font-weight:600">${_conf.t}</span>`;
      const safeLat=c.lat.toFixed(5),safeLng=c.lng.toFixed(5);
      rows+=`<div style="display:flex;align-items:center;gap:8px;padding:6px 4px;border-bottom:1px solid rgba(255,255,255,0.05)">
        <span style="width:10px;height:24px;background:${color};border-radius:3px;flex-shrink:0"></span>
        <div style="flex:1;min-width:0">
          <div style="font-size:0.78em;color:var(--text-primary);font-weight:600">${c.dbz} dBZ${distTxt}</div>
          <div style="font-size:0.65em;color:var(--text-muted)">ETA ${cellEta} · ${cellSource}${c.count>1?' · '+c.count+' pixels':''} · ${confTag}</div>
        </div>
        <button onclick="_rainClockViewCellOnRadar(${safeLat},${safeLng})" style="font-size:0.65em;padding:4px 8px;border-radius:6px;background:var(--accent-blue,#3b82f6);color:#fff;border:none;cursor:pointer;flex-shrink:0">View on radar</button>
      </div>`;
    });
  }
  panel.innerHTML=`
    <div style="background:rgba(10,16,32,0.4);border:1px solid rgba(255,255,255,0.06);border-radius:8px;padding:8px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
        <span style="font-size:0.72em;color:var(--accent-cyan);font-weight:700">${windowLabel} · ${etaTxt}</span>
        <span onclick="_rainClockSelectWindow(${idx})" style="font-size:0.7em;color:var(--text-muted);cursor:pointer;padding:0 4px">✕</span>
      </div>
      <div style="font-size:0.65em;color:var(--text-muted);margin-bottom:6px">Peak ${w.peakDbz} dBZ · ${cells.length} cell${cells.length!==1?'s':''} contributing · ${sourceDetail}</div>
      ${rows}
    </div>`;
}

function _rainClockViewCellOnRadar(lat,lng){
  if(typeof switchPage==='function')switchPage('radar');
  const tryPan=()=>{
    if(S.map){
      try{S.map.setView([lat,lng],10,{animate:true,duration:0.5})}catch(e){}
      return true;
    }
    return false;
  };
  if(!tryPan()){
    let n=0;
    const iv=setInterval(()=>{if(tryPan()||++n>=10)clearInterval(iv)},250);
  }
}

let _rainClockLastDraw=0;
function refreshRainClock(force){
  const n=Date.now();
  if(!force&&n-_rainClockLastDraw<10000)return;
  _rainClockLastDraw=n;
  try{renderRainClock()}catch(e){console.log('rain clock failed:',e.message)}
  try{renderRainForecastBars()}catch(e){console.log('rain bars failed:',e.message)}
}
// v5.85: user rain floor (Settings → 🌧️ Rain Sensitivity). Stored in
// st_rainFloorDbz, read live by getRainFloorDbz() everywhere the Rain Clock
// decides "what counts as rain". Re-render the dial immediately on change.
function setRainFloorDbz(v){
  const n=parseInt(v,10);
  if(!(isFinite(n)&&n>=5&&n<=40))return;
  try{localStorage.setItem('st_rainFloorDbz',String(n))}catch(e){}
  if(typeof refreshRainClock==='function')refreshRainClock(true);
  if(typeof refreshHeroFromZone==='function')refreshHeroFromZone();
  if(typeof toast==='function')toast('🌧️ Rain floor set to ≥'+n+' dBZ');
}
if(typeof window!=='undefined'){window.setRainFloorDbz=setRainFloorDbz}

function _precipMmToDbz(mmPerHr){
  if(mmPerHr==null||mmPerHr<=0)return 0;
  return 10*Math.log10(200*Math.pow(mmPerHr,1.6));
}
// v4.46: per-graph gridlines+labels toggle helper. Used by Rain Forecast Bars
// (and ready for trend charts to opt in). Persists in localStorage so the
// user's choice survives reloads. Default ON.
function _graphGridOn(key){try{const v=localStorage.getItem('st_grid_'+key);if(v==='0')return false;if(v==='1')return true}catch(e){}return true}
function toggleGraphGrid(key){const cur=_graphGridOn(key);try{localStorage.setItem('st_grid_'+key,cur?'0':'1')}catch(e){}
  if(key==='rainbars')try{renderRainForecastBars()}catch(e){}
  if(key==='trends'&&S.forecast)try{renderWeather(S.forecast)}catch(e){}
}
// v6.93: the measurable-precipitation floor for FORECAST surfaces, matching the
// FC_FLOOR_MM the Rain Clock's forecast hours already use. Anything at or above
// this is real rain worth drawing; below it is model noise.
const FC_MIN_MM=0.1;
// v8.09: the Rain card also carries the Next Hour block (pirate.js).
function renderRainForecastBars(){_renderRainForecastBarsInner();if(typeof renderNextHour==='function')try{renderNextHour()}catch(e){}}
function _renderRainForecastBarsInner(){
  const el=document.getElementById('rain-forecast-bars');
  if(!el)return;
  const h=S._hourlyData;
  const reorder=(typeof secBtns==='function')?secBtns('rainbars'):'';
  const gridOn=_graphGridOn('rainbars');
  const gridBtn=`<button onclick="toggleGraphGrid('rainbars')" title="${gridOn?'Hide':'Show'} gridlines & labels" style="background:none;border:1px solid var(--text-muted);color:${gridOn?'var(--accent-cyan)':'var(--text-muted)'};font-size:0.6em;padding:1px 6px;border-radius:4px;cursor:pointer;line-height:1.4">📊</button>`;
  // v4.53: always render the card frame — never let `el.innerHTML=''` make
  // the whole graph vanish silently. If hourly precipitation is missing, show
  // the card with a "waiting on forecast data" placeholder so the user can
  // see the section exists and that it's a data issue, not a missing widget.
  if(!h||!h.time||!h.precipitation||!h.time.length){
    const msg='⏳ Hourly precipitation data is unavailable from the current forecast sources; missing values are not treated as zero.';
    el.innerHTML=`<div class="card weather-section" data-sec="rainbars" style="padding:8px;margin-bottom:8px"><div class="sec-header" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><span class="card-title m-0" style="font-size:0.78em"><span class="icon">📊</span> Total Precipitation Next 48 hrs</span><div style="display:flex;gap:4px;align-items:center">${gridBtn}${reorder}</div></div><div style="font-size:0.7em;color:var(--text-secondary);text-align:center;padding:14px 6px">${msg}</div></div>`;
    return;
  }
  const now=Date.now();
  let startIdx=h.time.findIndex(t=>{const ts=new Date(t).getTime();return ts>=now-1800000});
  if(startIdx<0)startIdx=0;
  const HOURS=48;   // v5.83: 48 h horizon (future only), matching the 48h Trends window.
  const slots=[];
  for(let i=0;i<HOURS;i++){
    const idx=startIdx+i;
    if(idx>=h.time.length)break;
    // v5.83: plot the RAW hourly precipitation forecast — the SAME h.precipitation
    // the 48h Trends "Precip" series uses — so the two graphs never disagree. The
    // old v5.54 25 dBZ floor zeroed light rain (<~1.3 mm/hr) here, which made this
    // "Total Precipitation" chart read "no measurable rain" while the 48h Trends
    // (and the NWS forecast) still showed it. This chart is a multi-day FORECAST,
    // separate from the Rain Clock's 0-3 h radar nowcast, so it shows all forecast
    // precip; the Rain Clock keeps its own 25 dBZ nowcast floor.
    const raw=h.precipitation[idx];
    let mm=raw==null||!Number.isFinite(Number(raw))?null:Number(raw);
    // v6.93: gate on MEASURABLE PRECIP, not on a radar reflectivity floor.
    // v6.56 filtered these hours with getRainFloorDbz() (default 25 dBZ), and
    // Marshall-Palmer puts 1 mm/h at 23 dBZ — so an hour needed >1.1 mm just to
    // appear, and this card read "No measurable rain forecast" while the 48h
    // Trends "Precip" series, drawing the SAME h.precipitation raw, showed bars
    // (0.03 in / 0.76 mm → 21 dBZ → deleted here). That is exactly the disagreement
    // the v5.83 comment above says this chart must never have.
    // The two numbers aren't comparable: radar dBZ is an INSTANTANEOUS rate,
    // Open-Meteo's hourly precipitation is an hour's ACCUMULATION. Same fix as
    // v6.89 made for the Rain Clock's forecast ring — colour still comes from the
    // converted dBZ, so a drizzle hour reads green instead of vanishing.
    if(mm>0&&mm<FC_MIN_MM)mm=0;
    slots.push({t:new Date(h.time[idx]).getTime(),mm});
  }
  // v4.69: this 36-hour chart is now FULLY INDEPENDENT of the Rain Clock. It
  // shows the forecast-model precipitation only (Open-Meteo, with the NWS QPF
  // merge already applied to S._hourlyData) across all 36 hours. Previously hours
  // 0-2 were overridden with the rain clock's radar nowcast so the two surfaces
  // agreed about "right now" — but the clock is a short-range radar nowcast and
  // this is a 36-hour forecast; mixing them was confusing. They are deliberately
  // separate measurements now: the clock = inbound radar cells (0-3h), this chart
  // = the precipitation forecast (0-36h).
  const knownSlots=slots.filter(s=>s.mm!=null);
  const missingHours=slots.length-knownSlots.length;
  if(!slots.length||!knownSlots.length){el.innerHTML=`<div class="card weather-section" data-sec="rainbars" style="padding:8px"><div class="sec-header" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><span class="card-title m-0" style="font-size:0.78em"><span class="icon">📊</span> Total Precipitation Next 48 hrs</span><div style="display:flex;gap:4px;align-items:center">${gridBtn}${reorder}</div></div><div style="font-size:0.7em;color:var(--text-secondary);text-align:center;padding:14px 6px">Hourly precipitation values are unavailable; the chart will not assume missing hours are dry.</div></div>`;return;}
  const total=knownSlots.reduce((a,s)=>a+s.mm,0);
  const maxMm=Math.max(0.05,...knownSlots.map(s=>s.mm));
  const W=300,H=110,padL=8,padR=8,padT=14,padB=22;
  const innerW=W-padL-padR,innerH=H-padT-padB;
  const barW=innerW/slots.length;
  let bars='';
  for(let i=0;i<slots.length;i++){
    const s=slots[i];
    const x=padL+i*barW;
    if(s.mm==null){
      bars+=`<rect x="${x.toFixed(1)}" y="${padT}" width="${Math.max(1,barW-0.5).toFixed(1)}" height="${innerH}" fill="rgba(148,163,184,0.06)" stroke="rgba(148,163,184,0.3)" stroke-dasharray="2,2"><title>Precipitation data unavailable</title></rect>`;
      continue;
    }
    const hPx=s.mm>0?Math.max(2,(s.mm/maxMm)*innerH):0;
    if(hPx<=0)continue;
    const y=padT+innerH-hPx;
    const dbz=_precipMmToDbz(s.mm);
    const col=(typeof dbzHex==='function')?dbzHex(dbz):'#39ff14';
    bars+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(1,barW-0.5).toFixed(1)}" height="${hPx.toFixed(1)}" fill="${col}" opacity="0.92" rx="1"/>`;
  }
  const baseY=padT+innerH;
  let axisLine=`<line x1="${padL}" y1="${baseY}" x2="${W-padR}" y2="${baseY}" stroke="#3a4a5e" stroke-width="1"/>`;
  // v4.46: horizontal gridlines + Y-axis labels at 25 / 50 / 75 / 100% of max
  // (only rendered when the per-graph toggle is on; default ON).
  let gridLines='',yLabels='';
  if(gridOn){
    const steps=[0.25,0.5,0.75,1];
    for(const f of steps){
      const y=padT+innerH-f*innerH;
      gridLines+=`<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W-padR}" y2="${y.toFixed(1)}" stroke="#2a3548" stroke-width="0.5" stroke-dasharray="2,3" opacity="0.7"/>`;
      const valMm=maxMm*f;
      const lbl=(typeof fmtPrecip==='function')?fmtPrecip(valMm):(valMm.toFixed(2)+' mm');
      yLabels+=`<text x="${(W-padR-2).toFixed(1)}" y="${(y-1).toFixed(1)}" fill="#6b7a8e" font-size="7" text-anchor="end">${lbl}</text>`;
    }
  }
  const tickHours=[0,12,24,36,48];
  let xTicks='';
  for(const th of tickHours){
    if(th>slots.length)continue;
    const x=padL+th*barW;
    let lbl;
    if(th===0)lbl='Now';
    else if(th<slots.length)lbl=fmtClock(new Date(slots[th].t));
    else lbl=fmtClock(new Date(slots[slots.length-1].t+3600000));
    xTicks+=`<line x1="${x.toFixed(1)}" y1="${baseY}" x2="${x.toFixed(1)}" y2="${baseY+3}" stroke="#5a6a7e" stroke-width="1"/>`;
    xTicks+=`<text x="${x.toFixed(1)}" y="${(baseY+13).toFixed(1)}" fill="#9fb3c8" font-size="8" text-anchor="${th===48?'end':'middle'}">${lbl}</text>`;
  }
  // v5.84: day-boundary lines — a faint vertical rule + weekday label at each local
  // midnight across the 48 h span, so the days are readable at a glance.
  let dayLines='';
  {
    let _pd=null;
    for(let i=0;i<slots.length;i++){
      const _d=new Date(slots[i].t);
      const _dk=_d.toDateString();
      if(_pd!==null&&_dk!==_pd){
        const dx=padL+i*barW;
        dayLines+=`<line x1="${dx.toFixed(1)}" y1="${padT}" x2="${dx.toFixed(1)}" y2="${(padT+innerH).toFixed(1)}" stroke="#3a4a5e" stroke-width="0.75" stroke-dasharray="2,2" opacity="0.85"/>`;
        dayLines+=`<text x="${(dx+2).toFixed(1)}" y="${(padT+7).toFixed(1)}" fill="#7c8aa0" font-size="6.5" font-weight="700">${_d.toLocaleDateString(undefined,{weekday:'short'})}</text>`;
      }
      _pd=_dk;
    }
  }
  const maxLbl=(typeof fmtPrecip==='function')?fmtPrecip(maxMm):(maxMm.toFixed(2)+' mm');
  const totalLbl=(typeof fmtPrecip==='function')?fmtPrecip(total):(total.toFixed(2)+' mm');
  const peakBadge=`<text x="${W-padR}" y="10" fill="#9fb3c8" font-size="8" text-anchor="end">peak ${maxLbl}/hr</text>`;
  const empty=total<=0.01;
  const totalNote=missingHours?`<div style="font-size:0.6em;color:var(--text-muted);text-align:center;margin-top:2px">Partial forecast: ${missingHours} hourly values unavailable; total includes known hours only.</div>`:'';
  el.innerHTML=`
    <div class="card weather-section" data-sec="rainbars" style="padding:8px 8px 6px;margin-bottom:8px">
      <div class="sec-header" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
        <span class="card-title m-0" style="font-size:0.78em"><span class="icon">📊</span> Total Precipitation Next 48 hrs</span>
        <div style="display:flex;align-items:center;gap:6px">
          <span style="font-size:0.6em;color:var(--text-muted)">total ${totalLbl}${missingHours?'*':''}</span>
          ${gridBtn}${reorder}
        </div>
      </div>
      <div style="display:flex;justify-content:center">
        <svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:340px;height:auto" xmlns="http://www.w3.org/2000/svg">
          ${gridLines}${dayLines}${empty?'':peakBadge}${bars}${axisLine}${xTicks}${yLabels}
          ${empty?`<text x="${(W/2).toFixed(1)}" y="${(padT+innerH/2).toFixed(1)}" fill="var(--text-secondary)" font-size="9" text-anchor="middle">${missingHours?'No measurable rain in available hours':'No measurable rain forecast'}</text>`:''}
        </svg>
      </div>
      ${empty&&!missingHours?`<div style="font-size:0.62em;color:var(--text-muted);text-align:center;margin-top:2px">Forecast model shows no measurable rain in the next 48 hours.</div>`:''}${totalNote}
    </div>`;
}
