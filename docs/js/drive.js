// StormTracker — Drive weather (v8.84, owner's idea): From and To, the likely driving
// route on the radar map, and the weather at each place WHEN YOU GET THERE, not now.
//   - route: the free OSRM service (OpenStreetMap roads, no key, no live traffic). Start
//     and end are rounded to about half a mile before they are sent.
//   - next 2 hours: the newest radar picture carried along by the measured rain movement
//   - after that: the hourly forecast (Open-Meteo). Alerts: the NWS.
// Nothing here touches the watched places, phone alerts or the place being viewed.
const DRIVE_KEY='st_drive',DRIVE_RADAR_H=2,DRIVE_WET_DBZ=20;
const DRIVE_HOSTS=['https://router.project-osrm.org/route/v1/driving/','https://routing.openstreetmap.de/routed-car/route/v1/driving/'];
const DRIVE_WARN=['Tornado Warning','Severe Thunderstorm Warning','Flash Flood Warning','Snow Squall Warning','Dust Storm Warning','Extreme Wind Warning'];
let _drive=null,_driveForm=null,_driveLayer=null,_driveTimer=null,_driveWatch=null,_driveBusy=false,_driveRun=0;

// ---------- pure parts (tested in docs/test/drive.test.js) ----------
function driveDecode(str){
  const out=[];let i=0,la=0,lo=0;
  const next=()=>{let r=0,s=0,b;do{b=str.charCodeAt(i++)-63;r|=(b&31)<<s;s+=5}while(b>=32);return r&1?~(r>>1):r>>1};
  while(i<str.length){la+=next();lo+=next();out.push([la/1e5,lo/1e5])}
  return out;
}
// The service plans at 0.8 of the speed limit: 56 mph on a 70 mph interstate, which put a
// 6.5-hour drive at 8 hours and the weather at the wrong hour. Fast roads are put back to
// about the limit; town streets stay slow, which covers the traffic lights.
function drivePace(mph){return mph>=50?1.24:mph<=35?1:1+(mph-35)/15*0.24}
// OSRM answer -> points [lat, lon, miles so far, seconds so far], thinned to about half a mile
function driveRoute(j){
  const r=j&&j.code==='Ok'&&j.routes&&j.routes[0];if(!r||!(r.duration>0))return null;
  const g=driveDecode(r.geometry);if(g.length<2)return null;
  const leg=(r.legs||[])[0]||{},du=leg.annotation&&leg.annotation.duration;
  const d=[0];for(let i=1;i<g.length;i++)d.push(d[i-1]+haversine(g[i-1][0],g[i-1][1],g[i][0],g[i][1]));
  const drawn=d[d.length-1]||1,mi=r.distance/1609.344;
  let t=[0],sec=0;
  if(du&&du.length===g.length-1){
    // judged over about a mile, because single bits of road are too short to have a speed
    let a=0;
    for(let i=1;i<g.length;i++){if(d[i]-d[a]<1&&i<g.length-1)continue;
      let s=0;for(let k=a;k<i;k++)s+=du[k];
      const f=s>0?drivePace((d[i]-d[a])/s*3600):1;
      for(let k=a;k<i;k++)t.push(t[t.length-1]+du[k]/f);a=i}
    sec=t[t.length-1];
  }else{sec=r.duration/drivePace(mi/r.duration*3600);t=d.map(x=>x/drawn*sec)}
  const step=Math.max(0.5,mi/1500),pts=[];let last=-1e9;
  for(let i=0;i<g.length;i++){const m=d[i]/drawn*mi;if(m-last>=step||i===g.length-1){pts.push([+g[i][0].toFixed(4),+g[i][1].toFixed(4),+m.toFixed(2),Math.round(t[i])]);last=m}}
  return{pts,mi:+mi.toFixed(1),sec:Math.round(sec)};
}
function _driveLerp(pts,key,v){
  let a=0,b=pts.length-1;
  if(v<=pts[0][key])return pts[0];if(v>=pts[b][key])return pts[b];
  while(b-a>1){const m=(a+b)>>1;if(pts[m][key]<=v)a=m;else b=m}
  const f=(v-pts[a][key])/((pts[b][key]-pts[a][key])||1);
  return pts[a].map((x,i)=>x+(pts[b][i]-x)*f);
}
function driveAt(pts,mi){return _driveLerp(pts,2,mi)}
// a marker about every 28 miles, 18 at most, always with both ends
function driveStopMiles(mi){
  const n=Math.max(mi>15?2:1,Math.min(17,Math.round(mi/28)));
  return Array.from({length:n+1},(_,i)=>+(mi*i/n).toFixed(1));
}
// nearest spot on the route: how far along it, and how far off it
function driveSnap(pts,lat,lon){
  const k=Math.cos(lat*Math.PI/180)*69.05;let best=null;
  for(let i=0;i<pts.length-1;i++){
    const ax=(pts[i][1]-lon)*k,ay=(pts[i][0]-lat)*69.05,bx=(pts[i+1][1]-lon)*k,by=(pts[i+1][0]-lat)*69.05;
    const dx=bx-ax,dy=by-ay,f=Math.max(0,Math.min(1,-(ax*dx+ay*dy)/((dx*dx+dy*dy)||1))),off=Math.hypot(ax+dx*f,ay+dy*f);
    if(!best||off<best.off)best={off,mi:pts[i][2]+(pts[i+1][2]-pts[i][2])*f};
  }
  return best;
}
// Arrival time at a mile. With GPS: from the last fix. Without: from the leaving time.
function driveEta(d,mi){
  const t=driveAt(d.pts,mi)[3]*1000;
  if(d.fix&&!(d.fix.mi<1&&d.depart>d.fix.at))return d.fix.at+t-driveAt(d.pts,d.fix.mi)[3]*1000;
  return d.depart+t;
}
function drivePassed(d,mi,now){
  if(d.fix)return mi<d.fix.mi-1;
  return driveEta(d,mi)<now-10*60000;
}
// dBZ at a place and time: the spot the rain would have to be at now to be there then.
// The circle looked at grows with time, because the movement is never exact.
function driveNowcast(grid,mv,lat,lon,at){
  const h=Math.max(0,(at-grid.time)/3600000);
  let la=lat,lo=lon;
  if(mv){const r=mv.direction*Math.PI/180,mi=mv.speed*h;la-=Math.cos(r)*mi/69.05;lo-=Math.sin(r)*mi/(69.05*Math.cos(lat*Math.PI/180))}
  const n=2**grid.z*256,x=(lo+180)/360*n-grid.tx0*256,y=(1-Math.asinh(Math.tan(la*Math.PI/180))/Math.PI)/2*n-grid.ty0*256;
  const mpp=156543.03392*Math.cos(la*Math.PI/180)/2**grid.z/1609.344,R=(2.5+4*h)/mpp;
  if(x-R<0||y-R<0||x+R>=grid.W||y+R>=grid.H)return null;
  let all=0;const wet=[];
  for(let j=Math.ceil(y-R);j<=y+R;j++)for(let i=Math.ceil(x-R);i<=x+R;i++){
    if((i-x)**2+(j-y)**2>R*R)continue;
    all++;const v=grid.g[j*grid.W+i];if(v>=DRIVE_WET_DBZ)wet.push(v);
  }
  const frac=all?wet.length/all:0;wet.sort((a,b)=>a-b);
  return{level:frac>=0.45?2:frac>=0.12?1:0,dbz:wet.length?wet[Math.floor(wet.length*0.8)]:0,frac};
}
// The forecast for the hour you are there (hourly rain is for the hour ENDING at its time)
function driveForecastAt(f,at){
  const H=f&&f.hourly;if(!H||!H.time||!H.time.length)return null;
  const s=at/1000,T=H.time;if(s<T[0]-3600||s>T[T.length-1])return null;
  let i=T.findIndex(x=>x>=s);if(i<0)i=T.length-1;
  const near=i>0&&s-T[i-1]<T[i]-s?i-1:i,v=(k,q)=>H[k]&&H[k][q]!=null?H[k][q]:null;
  const pop=v('precipitation_probability',i),mm=v('precipitation',i),code=v('weather_code',near),rc=v('weather_code',i);
  return{tempC:v('temperature_2m',near),pop,mm,code,wind:v('wind_speed_10m',near),gust:v('wind_gusts_10m',near),isDay:v('is_day',near)!==0,
    snow:[71,73,75,77,85,86].includes(rc),ice:[56,57,66,67].includes(rc),storm:rc>=95,
    level:pop==null?0:pop>=60&&mm>=0.1?2:pop>=30?1:0};
}
// Is this alert about the time you will be there?  '' = yes, 'before' = it ends before you arrive, null = not about your drive
function driveAlertWhen(p,eta,now){
  const end=Date.parse(p.ends||p.expires||''),start=Date.parse(p.onset||p.effective||'');
  if(end&&end<now)return null;
  if(start&&start>eta+30*60000)return null;
  return end&&end<eta-15*60000?'before':'';
}
function driveInPoly(geom,lat,lon){
  const polys=!geom?[]:geom.type==='Polygon'?[geom.coordinates]:geom.type==='MultiPolygon'?geom.coordinates:[];
  return polys.some(p=>{const r=p[0];let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){if((r[i][1]>lat)!==(r[j][1]>lat)&&lon<(r[j][0]-r[i][0])*(lat-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c}return c});
}
// Every ~4 miles still ahead: wet or dry, from radar when soon enough, else the forecast
function driveSamples(d,wx,now){
  const from=d.fix?d.fix.mi:0,n=Math.max(2,Math.min(400,Math.ceil((d.mi-from)/4))),out=[];
  for(let i=0;i<=n;i++){
    const mi=from+(d.mi-from)*i/n,at=driveEta(d,mi);
    if(at<now-5*60000)continue;
    const p=driveAt(d.pts,mi);let s=null;
    const g=wx.radar,lead=g?(at-now)/3600000:99;
    if(g&&lead<=(g.mv||g.dry?DRIVE_RADAR_H:1/3)){const r=driveNowcast(g,g.mv,p[0],p[1],Math.max(at,g.time));if(r)s={level:r.level,dbz:r.dbz,src:'radar'}}
    if(!s){
      let b=null;d.stops.forEach((q,k)=>{const x=Math.abs(q.mi-mi);if(!b||x<b.x)b={x,k}});
      const f=b&&driveForecastAt((wx.fc||[])[b.k],at);
      s=f?{level:f.level,dbz:0,src:'forecast',mm:f.mm,snow:f.snow,ice:f.ice,storm:f.storm}:{level:null,src:'none'};
    }
    out.push({mi,at,lat:p[0],lon:p[1],...s});
  }
  return out;
}
// Neighbouring wet samples become one stretch; a dry gap of under 8 miles does not split it
function driveStretches(samples){
  const out=[];let cur=null;
  for(const s of samples){
    if(s.level>0){
      if(!cur||s.mi-cur.toMi>8.5||s.src!==cur.src){cur={fromMi:s.mi,toMi:s.mi,t0:s.at,t1:s.at,level:0,dbz:0,mm:0,src:s.src};out.push(cur)}
      cur.toMi=s.mi;cur.t1=s.at;cur.level=Math.max(cur.level,s.level);cur.dbz=Math.max(cur.dbz,s.dbz||0);cur.mm=Math.max(cur.mm,s.mm||0);
      for(const k of['snow','ice','storm'])if(s[k])cur[k]=true;
    }
  }
  // one light sample on radar is noise, not rain worth a warning
  return out.filter(x=>!(x.src==='radar'&&x.fromMi===x.toMi&&x.dbz<30&&x.level<2));
}
function driveWetWord(x){
  const kind=x.ice?'Freezing rain':x.snow?'Snow':x.storm?'Thunderstorms':null;
  if(kind)return kind;
  const k=x.src==='radar'?(x.dbz>=45?2:x.dbz>=32?1:0):(x.mm>=7?2:x.mm>=2.5?1:0);
  return['Light rain','Moderate rain','Heavy rain'][k];
}
function driveClock(ms,tz,zone){
  const o={hour:'2-digit',minute:'2-digit',hour12:false};if(tz)o.timeZone=tz;
  let p;try{p=new Intl.DateTimeFormat('en-US',zone?{...o,timeZoneName:'short'}:o).formatToParts(new Date(ms))}catch(e){return fmtClockShort(new Date(ms))}
  const g=t=>(p.find(x=>x.type===t)||{}).value||'',h=+g('hour')%24,m=g('minute');
  return(_is24h()?h+':'+m:(h%12||12)+':'+m+(h>=12?' PM':' AM'))+(zone?' '+g('timeZoneName'):'');
}
function driveDur(sec){const m=Math.round(sec/60);return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')}
function _driveDay(ms,tz){try{return new Intl.DateTimeFormat('en-US',{weekday:'short',...(tz?{timeZone:tz}:{})}).format(new Date(ms))}catch(e){return''}}

// ---------- state ----------
function _driveSave(){try{if(_drive){const{pts,mi,sec,stops,from,to,depart,follow,fix,made}=_drive;localStorage.setItem(DRIVE_KEY,JSON.stringify({pts,mi,sec,stops,from,to,depart,follow,fix,made}))}else localStorage.removeItem(DRIVE_KEY)}catch(e){}}
function driveActive(){return!!_drive}
function _driveTz(mi){const d=_drive;let b=null;if(!d||!d.wx||!d.wx.fc)return null;d.stops.forEach((q,k)=>{const x=Math.abs(q.mi-mi);if(d.wx.fc[k]&&d.wx.fc[k].timezone&&(!b||x<b.x))b={x,tz:d.wx.fc[k].timezone}});return b&&b.tz}
function _driveNear(mi){let b=null;_drive.stops.forEach(q=>{const x=Math.abs(q.mi-mi);if(!b||x<b.x)b={x,q}});return b.q.town||b.q.name||'mile '+Math.round(b.q.mi)}
function driveView(now=Date.now()){
  const d=_drive;if(!d)return null;
  const wx=d.wx||{},samples=driveSamples(d,wx,now),st=driveStretches(samples);
  const unknown=samples.length&&samples.every(s=>s.level==null);
  const end=driveEta(d,d.mi),tzEnd=_driveTz(d.mi);
  const text=st.map(x=>{
    const a=_driveNear(x.fromMi),b=_driveNear(x.toMi),tz=_driveTz(x.fromMi);
    const t0=driveClock(x.t0,tz),t1=driveClock(x.t1,tz,true),far=x.t0-now>18*3600000?_driveDay(x.t0,tz)+' ':'';
    return{...x,word:driveWetWord(x)+(x.level>1?' likely':' possible'),when:far+(x.t1-x.t0<4*60000?'about '+t1:t0+' – '+t1),where:a===b?'near '+a:a+' → '+b};
  });
  return{samples,stretches:text,unknown,end,tzEnd,left:d.fix?Math.max(0,d.mi-d.fix.mi):d.mi};
}

// ---------- network ----------
async function _driveFetchRoute(a,b){
  const xy=p=>p.lon.toFixed(2)+','+p.lat.toFixed(2);   // rounded: the exact address never leaves the phone
  let last=null;
  for(const host of DRIVE_HOSTS){
    try{
      const r=await fetch(host+xy(a)+';'+xy(b)+'?overview=full&geometries=polyline&annotations=duration&steps=false',{signal:netTimeout(20000)});
      const j=await r.json().catch(()=>null);
      if(j&&(j.code==='NoRoute'||j.code==='NoSegment'))return{none:true};
      const rt=r.ok&&driveRoute(j);if(rt)return rt;
      last=new Error('HTTP '+r.status);
    }catch(e){last=e}
    console.log('[Drive] route service failed: '+(last&&last.message));
  }
  throw last||new Error('no answer');
}
const _DRIVE_ST='Alabama AL,Alaska AK,Arizona AZ,Arkansas AR,California CA,Colorado CO,Connecticut CT,Delaware DE,District of Columbia DC,Florida FL,Georgia GA,Hawaii HI,Idaho ID,Illinois IL,Indiana IN,Iowa IA,Kansas KS,Kentucky KY,Louisiana LA,Maine ME,Maryland MD,Massachusetts MA,Michigan MI,Minnesota MN,Mississippi MS,Missouri MO,Montana MT,Nebraska NE,Nevada NV,New Hampshire NH,New Jersey NJ,New Mexico NM,New York NY,North Carolina NC,North Dakota ND,Ohio OH,Oklahoma OK,Oregon OR,Pennsylvania PA,Rhode Island RI,South Carolina SC,South Dakota SD,Tennessee TN,Texas TX,Utah UT,Vermont VT,Virginia VA,Washington WA,West Virginia WV,Wisconsin WI,Wyoming WY'.split(',');
function driveState(s){const m=_DRIVE_ST.find(x=>x.slice(0,-3)===s);return m?m.slice(-2):s||''}
// Nearest real town to a marker ("near" past 5 miles), the county only when there is none
function driveTownNames(features,lat,lon){
  return(features||[]).map(f=>{const c=f.geometry&&f.geometry.coordinates,p=f.properties||{};return c&&p.name?{mi:haversine(lat,lon,c[1],c[0]),n:p.name+(p.state?', '+driveState(p.state):''),big:p.osm_value==='city'}:null})
    .filter(Boolean).sort((a,b)=>a.mi-(a.big?6:0)-(b.mi-(b.big?6:0))).map(x=>(x.mi>5?'near ':'')+x.n);
}
async function _driveTown(s){
  try{
    const r=await fetch(`https://photon.komoot.io/reverse?lat=${s.lat.toFixed(3)}&lon=${s.lon.toFixed(3)}&lang=en&radius=25&limit=6&osm_tag=place:city&osm_tag=place:town`,{signal:netTimeout(6000)});
    const n=r.ok?driveTownNames((await r.json()).features,s.lat,s.lon):[];if(n.length)return n;
  }catch(e){}
  const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${s.lat.toFixed(3)}&lon=${s.lon.toFixed(3)}&zoom=10&addressdetails=1`,{headers:{'Accept-Language':'en'},signal:netTimeout(6000)});
  const a=(r.ok&&(await r.json()).address)||{},st=driveState(a.state);
  return[a.city||a.town||a.village||a.municipality,a.county].filter(Boolean).map(n=>n+(st?', '+st:''));
}
async function _driveNames(run){
  const d=_drive;let asked=false;
  for(const s of d.stops){
    if(s.name||s.town)continue;
    if(asked)await new Promise(r=>setTimeout(r,1200));   // the free name service allows one a second
    if(run!==_driveRun)return;
    asked=true;
    try{
      const used=new Set(d.stops.map(x=>x.town)),n=await _driveTown(s);if(run!==_driveRun)return;
      s.town=n.find(o=>!used.has(o))||'';
      _driveSave();driveRender();
    }catch(e){}
  }
}
async function _driveForecast(d){
  const la=d.stops.map(s=>s.lat.toFixed(2)).join(','),lo=d.stops.map(s=>s.lon.toFixed(2)).join(',');
  const days=Math.max(2,Math.min(8,Math.ceil((driveEta(d,d.mi)-Date.now())/86400000)+1));
  const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+la+'&longitude='+lo+'&hourly=temperature_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,is_day&timeformat=unixtime&timezone=auto&forecast_days='+days,{signal:netTimeout(15000)});
  if(!r.ok)throw new Error('HTTP '+r.status);
  const j=await r.json(),a=Array.isArray(j)?j:[j];
  if(a.length!==d.stops.length||!a[0].hourly)throw new Error('incomplete answer');
  return a;
}
async function _driveRadar(d){
  const now=Date.now(),t0=driveEta(d,d.fix?d.fix.mi:0);
  if(t0-now>DRIVE_RADAR_H*3600000)return null;
  // the stretch driven in the next 2 hours, and the middle of it
  const from=d.fix?d.fix.mi:0;let to=from;while(to<d.mi&&driveEta(d,to)-now<DRIVE_RADAR_H*3600000)to=Math.min(d.mi,to+5);
  const a=driveAt(d.pts,from),b=driveAt(d.pts,to),lat=(a[0]+b[0])/2,lon=(a[1]+b[1])/2;
  const of=await _fmObservedFrames(lat,lon,60,false);
  const past=(of.frames||[]).filter(f=>f&&f.path&&!/nowcast/.test(f.path));if(past.length<2)throw new Error('no radar frames');
  const last=past[past.length-1],z=7,N=3,n=2**z;
  if(now-last.time*1000>30*60000)throw new Error('radar picture is old');
  const tx0=Math.round((lon+180)/360*n-N/2),ty0=Math.round((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*n-N/2);
  let g=await _fmFetchGrid(last.path,z,tx0,ty0,N);
  if(!g||g.tiles!==N*N)g=await _fmFetchGrid(last.path,z,tx0,ty0,N);
  if(!g||g.tiles!==N*N)throw new Error('radar tiles missing');   // a missing tile would read as dry
  let wet=0;for(let i=0;i<g.g.length;i++)if(g.g[i]>=DRIVE_WET_DBZ)wet++;
  const grid={g:g.g,W:g.W,H:g.H,z,tx0,ty0,time:last.time*1000,src:of.src,mv:null,dry:wet<60};
  if(!grid.dry){
    const m=await estimateMotionFromFrames(lat,lon,{frames:past}).catch(()=>null);
    if(m&&m.confidence>=0.15)grid.mv={direction:m.direction,speed:m.speed};
    else{const r=typeof rainMotionNow==='function'&&S.lat!=null&&haversine(S.lat,S.lon,lat,lon)<150?rainMotionNow():null;if(r)grid.mv={direction:r.direction,speed:r.speed}}
  }
  return grid;
}
async function _driveAlerts(d){
  const now=Date.now(),us=d.stops.map(s=>isNWSCoverage(s.lat,s.lon)),H={headers:{Accept:'application/geo+json'}};
  const out={per:d.stops.map(()=>[]),route:[],failed:0,any:us.some(Boolean)};
  const todo=d.stops.map((s,i)=>i).filter(i=>us[i]&&!drivePassed(d,d.stops[i].mi,now));
  await Promise.all(Array.from({length:4},async()=>{while(todo.length){
    const i=todo.shift(),s=d.stops[i];
    try{const r=await fetch(`https://api.weather.gov/alerts/active?point=${s.lat.toFixed(2)},${s.lon.toFixed(2)}`,{...H,signal:netTimeout(9000)});if(!r.ok)throw 0;
      out.per[i]=((await r.json()).features||[]).map(f=>({id:f.id,...f.properties}))}
    catch(e){out.failed++}
  }}));
  // warnings are drawn as shapes: check the road between the markers as well
  if(out.any)try{
    const r=await fetch('https://api.weather.gov/alerts/active?event='+encodeURIComponent(DRIVE_WARN.join(',')),{...H,signal:netTimeout(12000)});if(!r.ok)throw 0;
    for(const f of(await r.json()).features||[]){
      const hit=d.pts.filter(p=>!drivePassed(d,p[2],now)&&driveInPoly(f.geometry,p[0],p[1]));
      if(hit.length)out.route.push({id:f.id,...f.properties,fromMi:hit[0][2],toMi:hit[hit.length-1][2]});
    }
  }catch(e){out.failed++}
  return out;
}
async function driveRefresh(force){
  const d=_drive;if(!d||_driveBusy)return;
  const wx=d.wx=d.wx||{},now=Date.now(),due=(k,min)=>force||!wx[k+'At']||now-wx[k+'At']>min*60000;
  const jobs=[];
  const job=(k,min,fn,put)=>{if(due(k,min)){wx[k+'At']=now;jobs.push(fn(d).then(v=>{put(v);wx[k+'Err']=null},e=>{wx[k+'Err']=(e&&e.message)||'failed';if(!force)wx[k+'At']=now-(min-2)*60000;console.log('[Drive] '+k+' failed: '+wx[k+'Err'])}))}};
  job('fc',30,_driveForecast,v=>{wx.fc=v});
  job('radar',8,_driveRadar,v=>{wx.radar=v});
  job('al',10,_driveAlerts,v=>{wx.al=v});
  if(!jobs.length)return;
  // old radar must not pass for the picture now
  if(wx.radar&&now-wx.radar.time>35*60000)wx.radar=null;
  _driveBusy=true;
  jobs.forEach(j=>j.then(()=>{if(_drive===d)driveRender()}));
  await Promise.all(jobs);
  _driveBusy=false;
  if(_drive===d)driveRender();
}

// ---------- starting, following, ending ----------
function _driveStart(){
  clearInterval(_driveTimer);
  _driveTimer=setInterval(_driveTick,30000);
  _driveFollow();driveRender();
}
function _driveTick(){
  const d=_drive;if(!d)return;
  const now=Date.now();
  if(now>driveEta(d,d.mi)+3*3600000){driveEnd('🚗 Drive finished');return}
  if(document.hidden)return;
  if(d.follow&&navigator.geolocation&&(!d.fix||now-d.fix.at>60000))navigator.geolocation.getCurrentPosition(p=>driveFix(p.coords.latitude,p.coords.longitude),()=>{},{enableHighAccuracy:true,timeout:15000,maximumAge:10000});
  driveRefresh();driveRender();
}
function _driveFollow(){
  if(_driveWatch!=null){navigator.geolocation.clearWatch(_driveWatch);_driveWatch=null}
  if(_drive&&_drive.follow&&navigator.geolocation)_driveWatch=navigator.geolocation.watchPosition(p=>driveFix(p.coords.latitude,p.coords.longitude),()=>{},{enableHighAccuracy:true,maximumAge:10000,timeout:30000});
}
let _driveDrawn=0;
function driveFix(lat,lon){
  const d=_drive;if(!d)return;
  const s=driveSnap(d.pts,lat,lon),now=Date.now();
  if(s.off>3){
    if(d.on&&!d.off){d.off=Math.round(s.off);driveRender()}
    return;
  }
  const back=d.off;d.on=true;d.off=0;d.fix={mi:+s.mi.toFixed(2),at:now};
  if(d.mi-s.mi<1.5&&d.mi>5){driveEnd('🏁 You have arrived: '+(d.to.label||'the end of your drive'));return}
  if(back||now-_driveDrawn>15000){_driveDrawn=now;_driveSave();driveRender()}
}
function driveFollowOn(){if(!_drive)return;_drive.follow=true;_driveSave();_driveFollow();toast('📍 Following your drive by GPS');driveRender()}
function driveEnd(msg){
  _driveRun++;_drive=null;clearInterval(_driveTimer);_driveFollow();_driveSave();
  driveRender();toast(msg||'🚗 Drive cleared');
}
async function drivePlan(from,to,depart,follow){
  const run=++_driveRun;
  const rt=await _driveFetchRoute(from,to);
  if(run!==_driveRun)return'';
  if(rt.none)return'No road route was found between those places';
  if(rt.mi<1)return'Those two places are almost the same spot';
  const stops=driveStopMiles(rt.mi).map(mi=>{const p=driveAt(rt.pts,mi);return{mi,lat:+p[0].toFixed(3),lon:+p[1].toFixed(3)}});
  stops[0].name=from.label;stops[stops.length-1].name=to.label;
  _drive={...rt,stops,from:{label:from.label},to:{label:to.label},depart:depart||Date.now(),follow:!!follow,made:Date.now(),on:!!follow};
  if(follow)_drive.fix={mi:0,at:Date.now()};
  console.log('[Drive] route ready: '+Math.round(rt.mi)+' mi, '+driveDur(rt.sec)+', '+stops.length+' markers');
  _driveSave();_driveStart();driveRefresh(true);_driveNames(run);
  return'';
}
function _driveGps(){
  return new Promise((ok,no)=>{if(!navigator.geolocation)return no(new Error('GPS is not available'));
    navigator.geolocation.getCurrentPosition(p=>ok({lat:p.coords.latitude,lon:p.coords.longitude,label:'Your location'}),()=>no(new Error('Could not get your GPS position')),{enableHighAccuracy:true,timeout:20000,maximumAge:60000})});
}
async function _driveFind(q){
  const{data,parsed}=await smartGeoSearch(q,1);
  if(!data.length)throw new Error('Could not find “'+q+'”');
  return{lat:parseFloat(data[0].lat),lon:parseFloat(data[0].lon),label:_geoLabelFor(data[0],parsed)};
}

// ---------- screen ----------
function _drivePlaces(){
  const out=[],h=typeof getHomeLocation==='function'?getHomeLocation():null;
  if(h&&h.lat!=null)out.push({lat:+h.lat,lon:+h.lon,label:'Home',icon:'🏠'});
  (typeof getFavorites==='function'?getFavorites():[]).forEach(f=>{if(f&&f.lat!=null&&!out.some(o=>Math.abs(o.lat-f.lat)<0.01&&Math.abs(o.lon-f.lon)<0.01))out.push({lat:+f.lat,lon:+f.lon,label:f.name||'Favorite',icon:'⭐'})});
  return out.slice(0,6);
}
function openDrive(edit){
  let el=document.getElementById('drive-panel');
  if(!el){
    el=document.createElement('div');el.id='drive-panel';el.className='loc-overlay';
    el.addEventListener('click',e=>{if(e.target===el)closeDrive()});
    el.innerHTML='<div class="loc-overlay-inner drive-inner"><div class="drive-head"><span>🚗 Drive weather</span><button class="trip-mini" onclick="closeDrive()" aria-label="Close">✕</button></div><div id="drive-body"></div></div>';
    document.body.appendChild(el);
  }
  if(!_drive||edit)_driveForm={from:{gps:true},to:{},when:'',msg:''};
  el.classList.add('open');driveRender();
}
function closeDrive(){const el=document.getElementById('drive-panel');if(el)el.classList.remove('open');_driveForm=null}
function _drivePick(side,i){
  const f=_driveForm;if(!f)return;_driveKeep();
  f[side]=i==='gps'?{gps:true}:{..._drivePlaces()[i]};driveRender();
}
function _driveKeep(){
  const f=_driveForm,g=id=>document.getElementById(id);if(!f)return;
  for(const s of['from','to']){const i=g('drive-'+s);if(i&&i.value!==(f[s].gps?'':f[s].label||''))f[s]={label:i.value.trim(),typed:true}}
  const w=g('drive-when');if(w)f.when=w.value;
}
async function driveGo(){
  _driveKeep();const f=_driveForm;if(!f||f.busy)return;
  const say=m=>{f.msg=m;if(_driveForm===f)driveRender()};
  if(!f.to.gps&&!f.to.label)return say('⚠️ Where are you driving to?');
  const dep=f.when?new Date(f.when).getTime():0;
  if(dep&&dep<Date.now()-15*60000)return say('⚠️ That leaving time is in the past');
  if(dep>Date.now()+6*86400000)return say('⚠️ The forecast reaches about 6 days ahead. Pick an earlier time');
  f.busy=true;
  try{
    const place=async(x,what)=>{if(x.gps){say('📍 Finding you…');return _driveGps()}if(x.lat!=null)return x;say('🔍 Finding '+what+'…');return _driveFind(x.label)};
    const a=await place(f.from,'the start'),b=await place(f.to,'the destination');
    say('🛣️ Getting the route…');
    const bad=await drivePlan(a,b,dep,!!f.from.gps);
    f.busy=false;
    if(bad)return say('⚠️ '+bad);
    if(_driveForm===f){_driveForm=null;driveRender()}
  }catch(e){f.busy=false;say('⚠️ '+(/Could not|GPS/.test(e&&e.message)?e.message:'The free route service is not answering. Try again in a few minutes'))}
}
function driveShowMap(){
  closeDrive();switchPage('radar');
  const box=document.querySelector('.container');if(box)box.scrollTop=0;
  let n=0;const go=()=>{if(S.map&&_drive&&_driveLayer){const a=_drive.fix?_drive.fix.mi:0;S.map.fitBounds(L.latLngBounds(_drive.pts.filter(p=>p[2]>=a-1).map(p=>[p[0],p[1]])),{padding:[46,30]})}else if(n++<40)setTimeout(go,250)};
  setTimeout(go,400);
}
function _driveAlertChips(list,eta,now){
  const seen=new Set(),out=[];
  for(const p of list){const w=driveAlertWhen(p,eta,now);if(w===null||seen.has(p.event))continue;seen.add(p.event);
    const hot=/Warning/.test(p.event);out.push(`<span class="drive-al${hot?' hot':''}">⚠️ ${escHtml(p.event)}${w==='before'?' (ends before you get there)':''}</span>`)}
  return out.join('');
}
function _driveStopInfo(i,now){
  const d=_drive,s=d.stops[i],wx=d.wx||{},eta=driveEta(d,s.mi),f=driveForecastAt((wx.fc||[])[i],eta),g=wx.radar;
  const r=g&&(eta-now)/3600000<=(g.mv||g.dry?DRIVE_RADAR_H:1/3)&&eta>=now-5*60000?driveNowcast(g,g.mv,s.lat,s.lon,Math.max(eta,g.time)):null;
  const rain=r&&r.level?driveWetWord({...(f||{}),snow:f&&f.snow&&f.tempC<3,storm:false,dbz:r.dbz,src:'radar'})+(r.level>1?' likely':' possible'):r?'Dry on radar':f&&f.level?driveWetWord({...f,src:'forecast'})+(f.level>1?' likely':' possible'):'';
  const icon=r&&r.level?(f&&f.snow?'🌨️':'🌧️'):f?(r&&f.code>=51?'☁️':wmoIcon(f.code,f.isDay)):'📍';
  return{s,eta,f,r,rain,icon,tz:_driveTz(s.mi),passed:drivePassed(d,s.mi,now),name:s.name||s.town||'Mile '+Math.round(s.mi)};
}
function _driveHeadline(v){
  const d=_drive,al=(d.wx||{}).al;
  if(v.unknown)return(d.wx&&d.wx.fcErr)?'⚠️ The weather could not be loaded. It tries again by itself':'⏳ Checking the weather along the way…';
  if(!v.stretches.length)return'✅ No rain expected on the way'+(v.samples.some(s=>s.level==null)?' (as far as the forecast reaches)':'');
  const x=v.stretches[0],ic=x.snow?'🌨️':x.ice?'🧊':x.storm||x.dbz>=45?'⛈️':'☔';
  return ic+' '+x.word+' '+x.when;
}
function _driveFormHtml(){
  const f=_driveForm,pl=_drivePlaces(),chips=(side,gps)=>`<div class="drive-chips">${gps?`<button class="${f[side].gps?'on':''}" onclick="_drivePick('${side}','gps')">📍 My location</button>`:''}${pl.map((p,i)=>`<button class="${f[side].lat===p.lat&&f[side].lon===p.lon?'on':''}" onclick="_drivePick('${side}',${i})">${p.icon} ${escHtml(p.label.split(',')[0])}</button>`).join('')}</div>`;
  const box=(side,ph)=>`<input type="text" id="drive-${side}" placeholder="${f[side].gps?'📍 My location (GPS)':ph}" value="${escHtml(f[side].gps?'':f[side].label||'')}" autocomplete="off" onkeydown="if(event.key==='Enter'){event.preventDefault();driveGo()}">`;
  return`<div class="trip-sub">See the weather along your drive, at the time you will be there.</div>
    <label class="drive-lb">From</label>${box('from','City, ZIP, or address')}${chips('from',true)}
    <label class="drive-lb">To</label>${box('to','City, ZIP, or address')}${chips('to',false)}
    <label class="drive-lb">Leaving (empty = now)</label><input type="datetime-local" id="drive-when" value="${escHtml(f.when)}">
    ${f.msg?`<div class="drive-msg">${escHtml(f.msg)}</div>`:''}
    <div class="trip-btns"><button onclick="${_drive?'_driveForm=null;driveRender()':'closeDrive()'}">Cancel</button><button class="trip-save" onclick="driveGo()">🛣️ Get route</button></div>
    <div class="drive-foot">This is not navigation, and it does not know about traffic. Start and end are rounded to about half a mile before the route service sees them.</div>`;
}
function _driveHtml(now){
  const d=_drive,v=driveView(now),wx=d.wx||{},al=wx.al;
  let h=`<div class="drive-sum"><div class="drive-to">${escHtml(d.to.label||'')}</div>
    <div class="trip-sub">${d.fix&&d.fix.mi>1?Math.round(v.left)+' mi left':Math.round(d.mi)+' mi · '+driveDur(d.sec)+' without stops'} · arrive ${v.end-now>18*3600000?_driveDay(v.end,v.tzEnd)+' ':''}<b>${driveClock(v.end,v.tzEnd,true)}</b></div>
    <div class="drive-big">${escHtml(_driveHeadline(v))}</div>`;
  v.stretches.forEach((x,i)=>{h+=`<div class="trip-sub">${i?escHtml(x.word+' '+x.when)+' · ':''}${escHtml(x.where)} <span class="drive-src">${x.src==='radar'?'radar':'forecast'}</span></div>`});
  h+='</div>';
  if(d.off)h+=`<div class="drive-msg">🧭 You are about ${d.off} mi from the planned route. <button class="trip-mini" onclick="driveReroute()">New route from here</button></div>`;
  const bad=(al&&al.route||[]).filter(p=>driveAlertWhen(p,driveEta(d,p.fromMi),now)!==null);
  bad.forEach(p=>{const w=driveAlertWhen(p,driveEta(d,p.fromMi),now),tz=_driveTz(p.fromMi);h+=`<div class="drive-warn">⚠️ <b>${escHtml(p.event)}</b> on your route near ${escHtml(_driveNear(p.fromMi))}, until ${driveClock(Date.parse(p.ends||p.expires),tz,true)}${w==='before'?'. It ends before you get there':''}</div>`});
  if(wx.alErr||(al&&al.failed))h+='<div class="drive-msg">⚠️ Some NWS alerts could not be checked. It tries again by itself.</div>';
  h+='<div class="drive-list">';
  d.stops.forEach((s,i)=>{
    const o=_driveStopInfo(i,now),f=o.f;if(o.passed&&i<d.stops.length-1)return;
    h+=`<div class="drive-row"><div class="drive-t"><b>${driveClock(o.eta,o.tz)}</b><span>${driveClock(o.eta,o.tz,true).split(' ').pop()}</span></div><div class="drive-ic">${o.icon}</div><div class="trip-main"><div class="trip-name">${escHtml(o.name)}</div>
      <div class="trip-sub">${f?`<b>${fmtTempShort(f.tempC)}</b> · ${o.rain?escHtml(o.rain)+' · ':''}${o.r?'':'💧'+(f.pop==null?'–':f.pop+'%')+' · '}💨 ${Math.round(kmhTo(f.wind,S.windUnit))}${f.gust-f.wind>20?' gusts '+Math.round(kmhTo(f.gust,S.windUnit)):''} ${WIND_UNITS[S.windUnit]}`:wx.fcErr?'Forecast not loaded':wx.fc?'Beyond the forecast':'…'}</div>${al?_driveAlertChips(al.per[i]||[],o.eta,now):''}</div><div class="drive-mi">${Math.round(Math.max(0,s.mi-(d.fix?d.fix.mi:0)))} mi</div></div>`;
  });
  const g=wx.radar;
  h+=`</div><div class="trip-btns"><button class="trip-save" onclick="driveShowMap()">🗺️ Show on map</button>${d.follow?'':'<button onclick="driveFollowOn()">📍 Follow me</button>'}<button onclick="driveRefresh(true);toast('🔄 Checking the drive again')">🔄 Refresh</button></div>
    <div class="trip-btns"><button onclick="openDrive(true)">✏️ New drive</button><button onclick="driveEnd()">✕ End drive</button></div>
    <div class="drive-foot">${g?'Radar '+driveClock(g.time)+(g.mv?', rain moving '+Math.round(g.mv.speed*(S.windUnit===2?1.609:1))+(S.windUnit===2?' km/h':' mph'):'')+', used for the next 2 hours. ':''}Later times use the hourly forecast. ${d.follow?'Keep the app open on screen to follow your GPS. ':''}No live traffic, not navigation.<br>Route: <a href="https://project-osrm.org" target="_blank" rel="noopener">OSRM</a> · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> (ODbL) · Forecast: Open-Meteo · Alerts: NWS</div>`;
  return h;
}
function driveReroute(){
  const d=_drive;if(!d)return;toast('🛣️ Getting a new route…');
  const to=d.pts[d.pts.length-1];
  _driveGps().then(a=>drivePlan(a,{lat:to[0],lon:to[1],label:d.to.label},0,true)).then(m=>{if(m)toast('⚠️ '+m)},e=>toast('⚠️ '+(/GPS/.test(e&&e.message)?e.message:'The route service is not answering')));
}
function driveRender(){
  const now=Date.now(),body=document.getElementById('drive-body'),panel=document.getElementById('drive-panel');
  let bar=document.getElementById('drive-bar');
  const box=document.querySelector('.container'),was=bar?bar.offsetHeight:0,atTop=box&&box.scrollTop<was+60;
  if(_drive){
    if(!bar){bar=document.createElement('button');bar.id='drive-bar';bar.onclick=()=>openDrive();if(box)box.insertBefore(bar,box.firstChild)}
    const v=driveView(now),x=v.stretches[0];
    bar.innerHTML=`<span>🚗 <b>${escHtml((_drive.to.label||'').split(',')[0])}</b> · arrive ${driveClock(v.end,v.tzEnd,true)}</span><span class="drive-bar2">${escHtml(_driveHeadline(v)+(x?' · '+x.where:''))} ›</span>`;
    if(atTop&&bar.offsetHeight!==was)box.scrollTop=0;   // the browser would otherwise scroll the new bar out of sight
  }else if(bar)bar.remove();
  if(body&&panel&&panel.classList.contains('open')){
    const a=document.activeElement,typing=_driveForm&&a&&body.contains(a)&&a.tagName==='INPUT'&&!_driveForm.busy&&body.dataset.form==='1'&&_driveForm.shown===_driveForm.msg;
    if(!typing){if(!_drive&&!_driveForm)closeDrive();else{const top=panel.scrollTop;body.innerHTML=_driveForm?_driveFormHtml():_driveHtml(now);body.dataset.form=_driveForm?'1':'';if(_driveForm)_driveForm.shown=_driveForm.msg;panel.scrollTop=top}}
  }
  driveDraw();
}
let _driveHidden=false;
// Off the map while a picture with a hidden location is made
function driveHide(on){_driveHidden=!!on;driveDraw()}
function driveDraw(){
  const map=S.map,now=Date.now(),open=map&&map._popup;
  if(_driveHidden){if(_driveLayer){try{_driveLayer.remove()}catch(e){}_driveLayer=null}return}
  if(_drive&&_driveLayer&&open&&open._source&&_driveLayer.hasLayer(open._source)&&map.hasLayer(open))return;   // do not close what is being read
  if(_driveLayer){try{_driveLayer.remove()}catch(e){}_driveLayer=null}
  if(!map||!_drive||typeof L==='undefined')return;
  const d=_drive,v=driveView(now),g=_driveLayer=L.layerGroup(),from=d.fix?d.fix.mi:0;
  const line=(a,b,c,w,o)=>{const q=[driveAt(d.pts,a),...d.pts.filter(p=>p[2]>a&&p[2]<b),driveAt(d.pts,b)].map(p=>[p[0],p[1]]);L.polyline(q,{color:c,weight:w,opacity:o,interactive:false,className:'drive-line'}).addTo(g)};
  if(from>0.5)line(0,from,'#7a8699',3,0.5);
  line(from,d.mi,'#04121f',9,0.75);line(from,d.mi,'#ffffff',5,0.95);
  v.stretches.forEach(x=>line(Math.max(from,x.fromMi-2),Math.min(d.mi,x.toMi+2),x.snow||x.ice?'#b388ff':x.dbz>=45||x.mm>=7||x.storm?'#ff3355':x.level>1?'#ff9f1a':'#ffd54a',5,1));
  d.stops.forEach((s,i)=>{
    const o=_driveStopInfo(i,now);if(o.passed)return;
    const al=(d.wx&&d.wx.al&&d.wx.al.per[i]||[]).filter(p=>driveAlertWhen(p,o.eta,now)==='');
    const ic=L.divIcon({className:'drive-mk',iconSize:[0,0],html:`<div class="drive-pill${al.some(p=>/Warning/.test(p.event))?' hot':''}">${o.icon} ${driveClock(o.eta,o.tz)}</div>`});
    L.marker([s.lat,s.lon],{icon:ic,zIndexOffset:900}).bindPopup(()=>{const e=document.createElement('div');e.innerHTML=`<b>${escHtml(o.name)}</b><br>You get there about ${driveClock(o.eta,o.tz,true)}<br>${o.f?fmtTempShort(o.f.tempC)+' · '+(o.rain?escHtml(o.rain):'Rain chance '+(o.f.pop==null?'–':o.f.pop+'%'))+'<br>Wind '+escHtml(fmtWind(o.f.wind)):'Forecast not loaded'}${al.map(p=>'<br>⚠️ '+escHtml(p.event)).join('')}`;return e}).addTo(g);
  });
  g.addTo(map);
  const size=()=>{const c=map.getContainer();c.classList.toggle('drive-far',map.getZoom()<7.5)};
  if(map._driveZoom!==true){map._driveZoom=true;map.on('zoomend',size)}
  size();
}
function _driveRestore(){
  let d=null;try{d=JSON.parse(localStorage.getItem(DRIVE_KEY)||'null')}catch(e){}
  if(!d||!Array.isArray(d.pts)||d.pts.length<2||!Array.isArray(d.stops)||!d.to)return;
  _drive=d;d.on=!!d.fix;
  if(Date.now()>driveEta(d,d.mi)+3*3600000){_drive=null;_driveSave();return}
  const run=++_driveRun;_driveStart();driveRefresh(true);_driveNames(run);
}
if(typeof document!=='undefined'&&document.addEventListener){
  setTimeout(()=>{try{_driveRestore()}catch(e){console.log('[Drive] could not restore: '+e.message)}},2500);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&_drive)setTimeout(_driveTick,800)});
}
