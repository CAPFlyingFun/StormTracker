// StormTracker — air quality (v8.74)
//
// The US Air Quality Index for your spot. v8.82: MEASURED by the US EPA's AirNow monitors when
// an area within 35 mi reports fine particles (the worker keeps a copy, scanner/airnow.js).
// On Jan 1 2027 the model said 35 (Good) near Pensacola while the monitors read 173.
// Otherwise, and for the days ahead, Open-Meteo's air quality API: free,
// no key. That one is a MODEL (Copernicus CAMS, cells about 28 mi / 45 km wide over the
// US), not a monitor reading, so it is labelled "Estimated": it follows
// regional smoke, haze, dust and ozone but can miss a local spike. The particle
// parts of the index are 24-hour means, so the "right now" amounts can disagree with it.
//   • Now card: a box with the index (.aq-cell-mount); tapping it opens the
//     details under the boxes — main pollutant, smoke/haze, dust and the highest
//     index expected on each of the next days (.aq-detail-mount).
//   • One line above the boxes, only from 101 up (.aq-line-mount, Station console).
//   • Station page (its tab shows only in the "ts" layout): the details (.aq-mount).
(function(){
  const AQ_TTL_MS=30*60000,AQ_MAX_AGE_MS=4*3600000,AQ_NEAR_MI=35,AQ_MEAS_AGE_MS=3*3600000,AQ_LINE_MIN=101,AQ_DAYS=5;
  // EPA categories; colors lightened where the official one is unreadable on the dark theme
  const AQ_CATS=[
    {max:50,name:'Good',color:'#4ade80',face:'🙂'},
    {max:100,name:'Moderate',color:'#facc15',face:'😐'},
    {max:150,name:'Unhealthy for sensitive groups',color:'#fb923c',face:'😷'},
    {max:200,name:'Unhealthy',color:'#f87171',face:'😷'},
    {max:300,name:'Very unhealthy',color:'#c084fc',face:'☠️'},
    {max:Infinity,name:'Hazardous',color:'#f472b6',face:'☠️'}];
  const AQ_POLL=[['us_aqi_pm2_5','Fine particles (PM2.5)'],['us_aqi_ozone','Ozone'],['us_aqi_pm10','Coarse particles (PM10)'],
    ['us_aqi_nitrogen_dioxide','Nitrogen dioxide'],['us_aqi_sulphur_dioxide','Sulfur dioxide'],['us_aqi_carbon_monoxide','Carbon monoxide']];
  const _WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let _busy=false,_failAt=0;
  const _n=v=>v==null||v===''||!Number.isFinite(Number(v))?null:Number(v);

  function aqCategory(v){v=_n(v);return v==null?null:AQ_CATS.find(c=>Math.round(v)<=c.max)}
  // the pollutant that sets the index (the US index is the highest of its parts)
  function aqMain(cur){
    let best=null;
    AQ_POLL.forEach(([k,name])=>{const v=_n(cur&&cur[k]);if(v!=null&&(!best||v>best.v))best={v,name,key:k}});
    return best;
  }
  // the highest hourly index on each local day: [{date,v}], today first (hours still to come only)
  function aqDays(hourly,nowLocal){
    const out=[],T=hourly&&hourly.time||[],A=hourly&&hourly.us_aqi||[],from=String(nowLocal||'').slice(0,13);
    T.forEach((t,i)=>{
      const v=_n(A[i]);if(v==null||(from&&String(t).slice(0,13)<from))return;
      const d=String(t).slice(0,10),o=out[out.length-1];
      if(o&&o.date===d)o.v=Math.max(o.v,v);else out.push({date:d,v});
    });
    return out.slice(0,AQ_DAYS);
  }
  // The EPA areas near a place: each pollutant from the nearest area that measured it in the last
  // 3 h. Without fine particles (the usual smoke) it is not a full reading, so null.
  const AQ_EPA=[['pm25','Fine particles (PM2.5)','PM2.5'],['o3','Ozone','Ozone'],['pm10','Coarse particles (PM10)','PM10']];
  function aqMeasured(areas,lat,lon,now){
    const parts=[];
    for(const [k,name,short] of AQ_EPA){
      let b=null;
      for(const a of areas||[]){
        const p=a&&a.v&&a.v[k],v=p&&_n(p[0]),t=p&&Number(p[1])*1000;
        if(v==null||!(now-t<=AQ_MEAS_AGE_MS)||t-now>600000)continue;
        const d=Math.hypot((a.la-lat)*69,(a.lo-lon)*69*Math.cos(lat*Math.PI/180));
        if(d<=AQ_NEAR_MI&&(!b||d<b.d))b={key:k,name,short,v,t,d,area:a.n+(a.s?', '+a.s:'')};
      }
      if(b)parts.push(b);
    }
    if(!parts.some(p=>p.key==='pm25'))return null;
    return{main:parts.reduce((m,p)=>p.v>m.v?p:m),parts};
  }
  // what the app holds for the current spot, or null: another place's or an old value never shows
  function aqNow(nowMs){
    const a=typeof S!=='undefined'?S._aq:null,now=nowMs||Date.now();
    if(!a||S.lat==null||Math.abs(a.lat-S.lat)>0.05||Math.abs(a.lon-S.lon)>0.05)return null;
    const j=a.data||{},c=j.current||{},v=_n(c.us_aqi);
    const t=Date.parse(c.time+':00Z')-(Number(j.utc_offset_seconds)||0)*1000;
    const est=v==null||!Number.isFinite(t)||now-t>AQ_MAX_AGE_MS?null
      :{v:Math.round(v),cat:aqCategory(v),main:aqMain(c),pm25:_n(c.pm2_5),dust:_n(c.dust),days:aqDays(j.hourly,c.time),t};
    const m=aqMeasured(a.epa,S.lat,S.lon,now);
    // ozone not measured nearby and the model puts it higher than everything measured: keep the model
    if(!m||(est&&!m.parts.some(p=>p.key==='o3')&&_n(c.us_aqi_ozone)>m.main.v))return est;
    const days=est?est.days.map((d,i)=>i?d:{date:d.date,v:Math.max(d.v,m.main.v)}):[];
    return{v:m.main.v,cat:aqCategory(m.main.v),main:m.main,measured:m,days,t:m.main.t};
  }
  const _ug=v=>v==null?'--':(v<10?v.toFixed(1):String(Math.round(v)))+' µg/m³';
  const _clock=t=>typeof fmtClockShort==='function'?fmtClockShort(new Date(t)):'';
  function _measHtml(m){
    const at=_clock(m.main.t);
    return`<div class="text-muted-65" style="margin-top:4px">${m.parts.map(p=>`${p.short} <b style="color:${aqCategory(p.v).color}">${p.v}</b>`).join(' · ')}</div>
      <div class="text-hint" style="margin-top:3px">${m.main.area} area${at?' · '+at:''}</div>`;
  }
  function aqTileHtml(q){
    if(!q)return'';
    const days=q.days.map((d,i)=>{const c=aqCategory(d.v);
      return`<div style="flex:1;min-width:0"><div class="tile-label-upper" style="margin:0">${i===0?'Today':_WD[new Date(d.date+'T12:00').getDay()]}</div><div style="font-size:0.85em;font-weight:700;color:${c.color}">${Math.round(d.v)}</div></div>`}).join('');
    return`<div class="station-tile aq-tile" style="padding:10px;margin:8px 0 10px;cursor:default">
      <div class="tile-label-upper">😷 Air Quality · US index · ${q.measured?'Measured':'Estimated'}</div>
      <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin:2px 0">
        <span class="station-val" style="font-size:1.5em;color:${q.cat.color}">${q.v}</span>
        <span style="text-align:left;line-height:1.25"><b style="font-size:0.85em;color:${q.cat.color}">${q.cat.name}</b>${q.main?`<br><span class="text-muted-65">Mainly ${q.main.name.toLowerCase().replace("pm","PM")}</span>`:''}</span>
      </div>
      ${q.measured?_measHtml(q.measured):`<div class="text-muted-65" style="margin-top:4px">Right now: 🌫️ Smoke &amp; haze <b style="color:var(--text-primary)">${_ug(q.pm25)}</b> · 🏜️ Dust <b style="color:var(--text-primary)">${_ug(q.dust)}</b></div>`}
      ${days?`<div class="text-hint" style="margin-top:8px">Highest expected each day</div><div style="display:flex;gap:4px;margin-top:3px">${days}</div>`:''}
      ${q.measured?`<div class="text-hint" style="margin-top:7px">Measured by <a href="https://www.airnow.gov" target="_blank" rel="noopener" style="color:var(--accent-cyan)">EPA AirNow</a> monitors · first readings, not yet checked${days?`<br>The days ahead are a computer model that can miss local smoke · <a href="https://open-meteo.com/en/docs/air-quality-api" target="_blank" rel="noopener" style="color:var(--accent-cyan)">Open-Meteo</a> / <a href="https://atmosphere.copernicus.eu" target="_blank" rel="noopener" style="color:var(--accent-cyan)">Copernicus CAMS</a>`:''}</div>`:`<div class="text-hint" style="margin-top:7px">The index averages particles over about a day, so it can lag a quick change.<br>Computer model for your area, not a monitor · <a href="https://open-meteo.com/en/docs/air-quality-api" target="_blank" rel="noopener" style="color:var(--accent-cyan)">Open-Meteo</a> / <a href="https://atmosphere.copernicus.eu" target="_blank" rel="noopener" style="color:var(--accent-cyan)">Copernicus CAMS</a></div>`}
    </div>`;
  }
  // the main-screen line: empty below 101
  function aqLineText(q){return q&&q.v>=AQ_LINE_MIN?`${q.cat.face} Air quality ${q.v} · ${q.cat.name}`:''}
  function aqLineHtml(q){
    const t=aqLineText(q);if(!t)return'';
    return`<div onclick="aqToggle(true)" style="cursor:pointer;display:inline-block;margin:4px 0;padding:4px 10px;border-radius:8px;font-size:0.72em;font-weight:600;line-height:1.35;color:${q.cat.color};background:${q.cat.color}1a;border:1px solid ${q.cat.color}55">${t}<span style="font-weight:400;opacity:0.85"> · ${q.measured?'measured':'estimated'}</span></div>`;
  }
  function aqCellHtml(q){
    if(!q)return'';
    return`<div class="hero-side-label">😷 Air</div><div class="hero-side-val" style="color:${q.cat.color}">${q.v}</div><div style="font-size:0.38em;color:${q.cat.color};margin-top:1px;line-height:1.2">${q.cat.name}</div><div style="font-size:0.38em;color:var(--text-muted);margin-top:1px;line-height:1.2">${q.measured?'Measured':'Estimated'} · ${_open?'close ▴':'details ▾'}</div>`;
  }
  let _open=false;
  function aqToggle(on){
    _open=on===true?true:!_open;aqRenderAll();
    if(on===true){const m=document.querySelector('.aq-detail-mount');if(m&&m.scrollIntoView)m.scrollIntoView({behavior:'smooth',block:'center'})}
  }
  function aqRenderAll(){
    const q=aqNow(),tile=aqTileHtml(q),line=aqLineHtml(q),cell=aqCellHtml(q),detail=_open?tile:'';
    document.querySelectorAll('.aq-cell-mount').forEach(m=>{if(m._aq!==cell){m._aq=cell;m.innerHTML=cell;m.style.display=cell?'':'none'}});
    document.querySelectorAll('.aq-detail-mount').forEach(m=>{if(m._aq!==detail){m._aq=detail;m.innerHTML=detail}});
    document.querySelectorAll('.aq-mount').forEach(m=>{if(m._aq!==tile){m._aq=tile;m.innerHTML=tile}});
    document.querySelectorAll('.aq-line-mount').forEach(m=>{if(m._aq!==line){m._aq=line;m.innerHTML=line}});
  }
  async function aqFetch(force){
    if(typeof S==='undefined'||S.lat==null||S.lon==null||_busy)return;
    const a=S._aq,same=a&&Math.abs(a.lat-S.lat)<0.05&&Math.abs(a.lon-S.lon)<0.05;
    if(!force&&((same&&Date.now()-a.at<AQ_TTL_MS)||Date.now()-_failAt<5*60000))return;
    _busy=true;
    const lat=S.lat,lon=S.lon;let moved=false;
    try{
      // 1 decimal (about 7 mi) is far finer than the model's cells
      const url='https://air-quality-api.open-meteo.com/v1/air-quality?latitude='+lat.toFixed(1)+'&longitude='+lon.toFixed(1)
        +'&current=us_aqi,'+AQ_POLL.map(p=>p[0]).join(',')+',pm2_5,dust&hourly=us_aqi&timezone=auto&forecast_days='+AQ_DAYS;
      const get=async u=>{const r=await fetch(u);if(!r.ok)throw new Error('HTTP '+r.status);return r.json()};
      const base=typeof _pushApiUrl==='function'?_pushApiUrl():'https://stormtracker-proxy.joshua-622.workers.dev';
      const us=typeof isUSLocation!=='function'||isUSLocation(lat,lon);
      const [om,epa]=await Promise.allSettled([get(url),us?get(base+'/airnow?lat='+lat.toFixed(1)+'&lon='+lon.toFixed(1)):null]);
      const j=om.status==='fulfilled'&&om.value&&om.value.current?om.value:null;
      const areas=epa.status==='fulfilled'&&epa.value&&Array.isArray(epa.value.areas)?epa.value.areas:null;
      moved=Math.abs(S.lat-lat)>0.05||Math.abs(S.lon-lon)>0.05;
      if(!j&&!(areas&&areas.length))throw om.reason||new Error('no data');
      if(!moved){
        // one source down: keep what it last said for this place (each has its own age limit)
        S._aq={at:Date.now(),lat,lon,data:j||(same?a.data:null),epa:areas||(same?a.epa:null)};_failAt=0;
        const q=aqNow();console.log('[AirQuality] index '+(q?q.v+(q.measured?' measured':' estimated'):'none')+(j?', model '+j.current.us_aqi:''));
        aqRenderAll();
        if(typeof stationOn==='function'&&stationOn()&&typeof stnRender==='function')stnRender();
      }
    }catch(e){_failAt=Date.now();console.log('[AirQuality] unavailable: '+(e&&e.message||e))}
    finally{_busy=false}
    if(moved)aqFetch();   // the place changed while we waited
  }
  Object.assign(window,{aqCategory,aqMain,aqDays,aqMeasured,aqNow,aqTileHtml,aqLineText,aqLineHtml,aqCellHtml,aqToggle,aqRenderAll,aqFetch});
})();
