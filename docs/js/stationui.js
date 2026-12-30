// v8.16: "Station" layout for the Weather tab — the app as a weather-station
// console. Same data as the cards (nothing new is fetched); the live radar sonar
// sits in the middle as the storm scope, readings sit in tiles around it, and the
// bottom tabs become console keys (fixed row in landscape, swipe row in portrait,
// hold a key to reorder). Five skins; Retro LCD has four looks.
const STN_SKINS=[['st','StormTracker'],['hd','HD'],['neon','Neon'],['realistic','Realistic'],['retro','Retro LCD']];
const STN_RETRO=[['trend','Trend colour'],['strict','Strict LCD'],['backlit','Backlit'],['zoned','Colour-zoned']];

function _stnGet(k,d){try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function _stnSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function wxLayout(){
  const v=_stnGet('st_wxLayout',null);
  if(v==='classic'||v==='cards'||v==='station')return v;
  return _stnGet('st_wxCards','1')==='0'?'classic':'cards';
}
function stationOn(){return wxLayout()==='station'&&!(typeof document!=='undefined'&&document.documentElement.dataset.layout==='ts')}
function stnSkin(){const v=_stnGet('st_stnSkin','st');return STN_SKINS.some(s=>s[0]===v)?v:'st'}
function stnRetro(){const v=_stnGet('st_stnRetro','trend');return STN_RETRO.some(s=>s[0]===v)?v:'trend'}
function setWxLayout(v){
  _stnSet('st_wxLayout',v);_stnSet('st_wxCards',v==='classic'?'0':'1');
  _stnApplyClasses();syncStationBtns();
  if(typeof renderWeather==='function'&&typeof S!=='undefined'&&S._lastWeatherData)try{renderWeather(S._lastWeatherData)}catch(e){}
  if(v!=='station')_stnTeardown();
}
function setStnSkin(v){_stnSet('st_stnSkin',v);_stnApplyClasses();syncStationBtns();stnRender(true)}
function setStnRetro(v){_stnSet('st_stnRetro',v);_stnApplyClasses();syncStationBtns();stnRender(true)}
function setStnNightLamp(on){_stnSet('st_stnLamp',on?'1':'0');_stnApplyClasses();syncStationBtns()}
function _stnNight(){
  try{const d=S._lastWeatherData&&S._lastWeatherData.daily;if(d&&d.sunrise&&d.sunset){const i=_stnToday(d),now=Date.now(),r=new Date(d.sunrise[i]).getTime(),s=new Date(d.sunset[i]).getTime();return now<r||now>s}}catch(e){}
  const h=new Date().getHours();return h<7||h>=18;
}
function _stnApplyClasses(){
  const root=document.documentElement,on=stationOn();
  root.classList.toggle('wx-station',on);
  STN_SKINS.forEach(([k])=>root.classList.toggle('stn-'+k,on&&stnSkin()===k));
  STN_RETRO.forEach(([k])=>root.classList.toggle('stn-retro-'+k,on&&stnSkin()==='retro'&&(stnRetro()===k||(k==='backlit'&&_stnGet('st_stnLamp','0')==='1'&&_stnNight()))));
}
function _segBtn(b,on){b.style.background=on?'rgba(0,229,255,0.15)':'rgba(255,255,255,0.04)';b.style.borderColor=on?'var(--accent-cyan)':'var(--border-subtle)';b.style.color=on?'var(--accent-cyan)':'var(--text-muted)'}
function syncStationBtns(){
  const lay=wxLayout();
  document.querySelectorAll('.wxl-btn').forEach(b=>_segBtn(b,b.dataset.v===lay||(b.dataset.v==='cards'&&lay==='cards')));
  document.querySelectorAll('.stn-skin-btn').forEach(b=>_segBtn(b,b.dataset.v===stnSkin()));
  document.querySelectorAll('.stn-retro-btn').forEach(b=>_segBtn(b,b.dataset.v===stnRetro()));
  const lamp=document.getElementById('stn-lamp');if(lamp)lamp.checked=_stnGet('st_stnLamp','0')==='1';
  const opts=document.getElementById('stn-opts');if(opts)opts.style.display=lay==='station'?'':'none';
  const ro=document.getElementById('stn-retro-opts');if(ro)ro.style.display=stnSkin()==='retro'?'':'none';
}

// ---------- readings (all from data the app already has) ----------
const _esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function _tNum(c){return c==null||!Number.isFinite(Number(c))?null:(S.tempUnit===0?Number(c)*9/5+32:Number(c))}
function _tTxt(c,dp){const v=_tNum(c);return v==null?'--':v.toFixed(dp==null?1:dp)}
function _tUnit(){return S.tempUnit===0?'°F':'°C'}
function _wTxt(kmh){return kmh==null||!Number.isFinite(Number(kmh))?'--':(typeof kmhTo==='function'?kmhTo(Number(kmh),S.windUnit):(kmh/1.609).toFixed(1))}
function _wUnit(){return typeof WIND_UNITS!=='undefined'?WIND_UNITS[S.windUnit]:'mph'}
// index of today in the daily arrays (they can start with past days)
function _stnToday(d){
  if(!d||!Array.isArray(d.time))return 0;
  const n=new Date(),k=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');
  const i=d.time.indexOf(k);return i<0?0:i;
}
function _stnDew(w){
  // same rule as the Now card: measured dew point, else the model's, else from temperature and humidity; never above the temperature
  const t=w.temperature_2m;
  let dw=w._directDewC!=null?w._directDewC:w.dew_point_2m!=null?w.dew_point_2m:(t!=null&&w.relative_humidity_2m!=null&&typeof calcDewC==='function'?calcDewC(t,Math.min(100,w.relative_humidity_2m)):null);
  return dw==null?null:(t==null?dw:Math.min(t,dw));
}
function stnReadings(){
  const w=S.weather||{},d=(S._lastWeatherData&&S._lastWeatherData.daily)||{},di=_stnToday(d);
  const ob=typeof _scopeSurfaceObs==='function'?_scopeSurfaceObs():null;
  const kmh=ob?ob.kmh:Number(w.wind_speed_10m),gust=ob?ob.gustKmh:Number(w.wind_gusts_10m),dir=ob?ob.dir:w.wind_direction_10m;
  const pw=S._pirate&&S._pirate.data&&S._pirate.data.currently||null;
  const rc=S._rainClockData;
  // lightning: strikes in the last 15 minutes and the nearest one
  let strikes=null,nearest=null;
  const L=S._ltgStrikes;
  if(L&&Array.isArray(L.flashes)){const cut=Date.now()-15*60000;const fl=L.flashes.filter(f=>!f.t||f.t>=cut);strikes=fl.length;nearest=fl.reduce((m,f)=>Math.min(m,f.distMi),Infinity);if(!Number.isFinite(nearest))nearest=null}
  let baro=null;try{if(typeof getBaroPrediction==='function'&&S._hourlyData)baro=getBaroPrediction(w,S._hourlyData)}catch(e){}
  let radarNow=null;try{radarNow=typeof rainOverUserNow==='function'?rainOverUserNow():null}catch(e){}
  let nowWin=null;try{nowWin=rc&&rc.rainingNow&&typeof _scopeNowWindow==='function'?_scopeNowWindow(rc):null}catch(e){}
  const _fi=typeof feelsInfo==='function'?feelsInfo(w.temperature_2m,w._directDewC!=null?w._directDewC:w.dew_point_2m,w.wind_speed_10m,w.relative_humidity_2m):null;
  return{
    temp:w.temperature_2m,feels:_fi?_fi.c:w.apparent_temperature,feelsLbl:_fi?(_fi.kind==='chill'?'Wind chill':_fi.kind==='heat'?'Heat index':'Feels'):'Feels',dew:_stnDew(w),hum:w.relative_humidity_2m,code:w.weather_code,isDay:w.is_day===1,
    ...(()=>{const h=d.temperature_2m_max?d.temperature_2m_max[di]:null,l=d.temperature_2m_min?d.temperature_2m_min[di]:null;return typeof todayHiLoC==='function'?todayHiLoC(h,l):{hi:h,lo:l}})(),
    kmh,gust,dir,windSrc:ob?ob.src:'Model',
    pres:w.pressure_msl,baro,
    rainToday:pw&&Number.isFinite(pw.currentDayLiquid)?pw.currentDayLiquid:null,
    rateNow:pw&&Number.isFinite(pw.precipIntensity)?pw.precipIntensity:null,
    radarNow,rainEnd:nowWin&&nowWin.endMin<(rc.span||720)-1?Date.now()+nowWin.endMin*60000:null,
    minutes:rc&&rc.ready&&Array.isArray(rc.minutes)?rc.minutes.slice(0,61):null,
    strikes,nearest,
    inbound:Array.isArray(S._inboundShown)?sgInbound().storms.length:null,
    air:typeof aqLineText==='function'?aqLineText(aqNow()):'',   // v8.74: only from 101 up
    alerts:(S.alerts||[]).map(a=>a.properties&&a.properties.event).filter(Boolean),
  };
}

// ---------- tiles ----------
function _stnDial(r,size){
  const dir=r.dir!=null&&Number.isFinite(Number(r.dir))?Number(r.dir):null;
  return `<div class="stn-dial" style="--sz:${size}"><span class="n" style="top:3px;left:50%;transform:translateX(-50%)">N</span><span class="n" style="right:4px;top:50%;transform:translateY(-50%)">E</span><span class="n" style="bottom:2px;left:50%;transform:translateX(-50%)">S</span><span class="n" style="left:4px;top:50%;transform:translateY(-50%)">W</span>
    ${dir==null?'':`<div class="stn-needle" style="transform:rotate(${dir}deg)"><i></i></div>`}
    <div class="stn-dial-c"><b class="seg">${_wTxt(r.kmh)}</b><span>${_wUnit()}${dir==null?'':' '+(typeof degToDir==='function'?degToDir(dir):'')}</span></div></div>`;
}
function _stnStrip(mins){
  if(!mins)mins=new Array(61).fill(0);
  return `<div class="stn-strip">${mins.map(v=>{v=Number(v)||0;return `<i style="height:${v>=20?Math.min(100,30+(v-20)*2.5):8}%;background:${v>=20&&typeof dbzHex==='function'?dbzHex(v):'rgba(127,127,127,.18)'}"></i>`}).join('')}</div>`;
}
function _clk(t){return typeof fmtClock==='function'?fmtClock(new Date(t)):new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}
// Lightning credit wherever strikes are shown (WarPulse attribution, EULA s.6),
// matching the radar map and sonar wording
function _stnLtgCredit(){
  const L=typeof S!=='undefined'?S._ltgStrikes:null;
  if(L&&L.src==='glm')return '⚡ Lightning data: NOAA GOES GLM satellite';
  if(L&&L.src==='warpulse')return '⚡ Lightning data: <a href="https://lightningapi.dev/" target="_blank" rel="noopener" onclick="event.stopPropagation()">WarPulse Lightning API</a>';
  return '⚡ Radar-estimated lightning (no live strike feed)';
}
function stnTiles(r){
  const ic=typeof wmoIcon==='function'&&r.code!=null?wmoIcon(r.code,r.isDay):'';
  const tr=r.baro&&r.baro.trend;
  const out=`<div class="stn-tile t-out" onclick="stnOpen('now')"><div class="stn-row"><span class="stn-lbl">Outdoor</span><span class="stn-ic">${ic}</span></div>
    <div><b class="seg stn-xl">${_tTxt(r.temp)}</b><span class="seg stn-u">${_tUnit()}</span></div>
    <div class="stn-row"><span class="stn-mini"><span class="tr-up">↑</span><b>${_tTxt(r.hi,0)}°</b> <span class="tr-dn">↓</span><b>${_tTxt(r.lo,0)}°</b></span><span class="stn-mini">💧<b>${r.hum!=null?Math.round(r.hum)+'%':'--'}</b></span></div>
    <div class="stn-mini">${r.feelsLbl||'Feels'} <b>${_tTxt(r.feels)}°</b> · Dew <b>${_tTxt(r.dew)}°</b></div></div>`;
  const wind=`<div class="stn-tile t-wind" onclick="stnOpen('now')"><div class="stn-row"><span class="stn-lbl">Wind</span><span class="stn-mini">${_esc(r.windSrc)}</span></div>
    <div class="stn-wind">${_stnDial(r,92)}<div class="stn-wind-side"><div class="stn-lbl s">Gust</div><b class="seg stn-l">${r.gust!=null&&Number.isFinite(Number(r.gust))&&r.gust>r.kmh?_wTxt(r.gust):'--'}</b><div class="stn-lbl s">Sustained</div><b class="seg stn-m">${_wTxt(r.kmh)}</b></div></div></div>`;
  const _pk=typeof precipKindNow==='function'?precipKindNow().kind:'rain';
  const rainLbl=r.radarNow?(typeof ptypeText==='function'?ptypeText(String(r.radarNow.label||'Rain'),_pk):String(r.radarNow.label||'Rain')):'Dry';
  const rain=`<div class="stn-tile t-rain" onclick="stnOpen('rain')"><div class="stn-row"><span class="stn-lbl">Rain</span><span class="stn-rstatus"></span><span class="stn-mini">${r.rainEnd?'until <b>'+_clk(r.rainEnd)+'</b>':_esc(rainLbl)}</span></div>
    <div class="stn-row"><div><b class="seg stn-l">${r.rainToday!=null?r.rainToday.toFixed(2):'--'}</b><span class="stn-mini"> in today</span></div><span class="stn-mini"><b>${r.rateNow!=null?r.rateNow.toFixed(2):'--'}</b> in/h</span></div>
    <div><div class="stn-mini">Next hour · radar</div>${_stnStrip(r.minutes)}</div></div>`;
  const bolt=`<div class="stn-tile t-bolt" onclick="stnOpen('storms')"><div class="stn-row"><span class="stn-lbl"><span class="bolt">⚡</span> Lightning</span><span class="stn-mini">15 min</span></div>
    <div class="stn-row"><div><b class="seg stn-l">${r.strikes!=null?r.strikes:'--'}</b><div class="stn-mini">strikes</div></div><div style="text-align:right"><b class="seg stn-l">${r.nearest!=null?Math.round(S.radarMetric?r.nearest*1.609:r.nearest):'--'}</b><span class="stn-mini"> ${S.radarMetric?'km':'mi'}</span><div class="stn-mini">nearest</div></div></div>
    <div class="stn-mini stn-inb">${r.inbound!=null?'<b>'+r.inbound+'</b> storm'+(r.inbound===1?'':'s')+' inbound':''}</div>
    <div class="stn-src">${_stnLtgCredit()}</div></div>`;
  const presTxt=r.pres!=null&&typeof fmtPres==='function'?fmtPres(r.pres):'--';
  const baro=`<div class="stn-tile t-baro" onclick="stnOpen('fc')"><div class="stn-row"><span class="stn-lbl">Barometer</span><span class="stn-mini"><span class="${tr==='rising'?'tr-up':tr==='falling'?'tr-dn':''}">${tr==='rising'?'↗':tr==='falling'?'↘':'→'}</span> ${_esc(tr||'')}</span></div>
    <div><b class="seg stn-l">${_esc(presTxt.split(' ')[0])}</b><span class="stn-mini"> ${_esc(presTxt.split(' ').slice(1).join(' '))}</span></div><div class="stn-mini">${_esc(r.baro&&r.baro.prediction||'')}</div></div>`;
  const al=r.alerts;
  const alerts=`<div class="stn-tile t-alert" onclick="switchPage('alerts')"><div class="stn-row"><span class="stn-lbl">Alerts</span><span class="stn-mini">NWS · ${al.length}</span></div>
    ${al.length?al.slice(0,3).map(e=>`<div class="stn-alert">⚠️ ${_esc(e)}</div>`).join(''):'<div class="stn-mini">No active alerts</div>'}${r.air?`<div class="stn-alert stn-air" onclick="event.stopPropagation();aqToggle(true)">${_esc(r.air)} · estimated</div>`:''}</div>`;
  return{out,wind,rain,bolt,baro,alerts};
}
function stnForecast(compact){
  const h=S._hourlyData,idx=typeof fctWindow==='function'?fctWindow(h).slice(0,8):[];
  const hrs=idx.map((i,k)=>{const d=new Date(h.time[i]),hr=d.getHours();const isDay=h.is_day?h.is_day[i]===1:(hr>=7&&hr<18);
    const lab=k===0?'Now':(typeof _is24h==='function'&&_is24h()?String(hr).padStart(2,'0'):(hr%12||12)+(hr<12?'a':'p'));
    const pp=h.precipitation_probability?h.precipitation_probability[i]:null;
    return `<div>${lab}<i>${typeof wmoIcon==='function'?wmoIcon(h.weather_code[i],isDay):''}</i><b>${_tTxt(h.temperature_2m[i],0)}°</b>${compact?'':`<span class="pp">${pp!=null&&pp>=10?pp+'%':''}</span>`}</div>`}).join('');
  let front='';
  try{const m=typeof _frontModelData==='function'?_frontModelData():null;const fp=m&&typeof frontPassages==='function'?frontPassages(m):null;
    const e=fp&&fp.events.filter(x=>x.type!=='weak'&&x.t>Date.now())[0];
    if(e)front=`${e.type==='cold'?'❄️ Cold':'🌤️ Warm'} front ~${_clk(e.t)}`}catch(e){}
  const d=(S._lastWeatherData&&S._lastWeatherData.daily)||{};
  const names=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const t0=_stnToday(d);
  const days=[t0+1,t0+2,t0+3].filter(i=>d.time&&d.time[i]).map(i=>[i,typeof dayHiLoC==='function'?dayHiLoC(d.time[i],d.temperature_2m_max[i],d.temperature_2m_min[i]):{hi:d.temperature_2m_max[i],lo:d.temperature_2m_min[i]}]).map(([i,hl])=>`<div>${names[new Date(d.time[i]+'T12:00').getDay()]} <b>${_tTxt(hl.hi,0)}°/${_tTxt(hl.lo,0)}°</b> ${typeof wmoIcon==='function'?wmoIcon(d.weather_code[i],true):''}</div>`).join('');
  return{hrs,front,days};
}
function stnClock(){
  const now=new Date(),d=(S._lastWeatherData&&S._lastWeatherData.daily)||{};
  const t=_clk(now),parts=t.split(' ');
  const date=now.toLocaleDateString([], {weekday:'short',month:'short',day:'numeric'}).toUpperCase().replace(',',' ·');
  const di=_stnToday(d);
  const sun=d.sunrise&&d.sunset&&d.sunrise[di]?`☀️ ${_clk(d.sunrise[di])} · 🌙 ${_clk(d.sunset[di])}`:'';
  return{time:parts[0],ap:parts[1]||'',date,sun};
}

// ---------- the console ----------
function stnOpen(which){
  if(which==='storms'){if(typeof switchPage==='function')switchPage('storms');return}
  const id=which==='now'?'wxc-now':which==='rain'?'wxc-rain':'wxc-fc';
  const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
}
let _stnLastHtml={};
function _stnSetHtml(el,key,html){if(_stnLastHtml[key]!==html||!el.innerHTML){_stnLastHtml[key]=html;el.innerHTML=html}}
function stnRender(force){
  if(force)_stnLastHtml={};
  _stnApplyClasses();
  if(!stationOn()){_stnTeardown();return}
  const page=document.getElementById('page-weather');if(!page||!S.weather)return;
  let st=document.getElementById('stn');
  if(!st){st=document.createElement('div');st.id='stn';st.innerHTML=
    '<div class="stn-scope"><div class="stn-scope-slot"></div><button type="button" class="stn-expand" onclick="event.stopPropagation();_toggleSonarSettings()" aria-label="Sonar settings" title="Sonar settings">⚙</button></div>'+
    '<div class="stn-t" data-k="out"></div><div class="stn-t" data-k="wind"></div><div class="stn-t" data-k="rain"></div><div class="stn-t" data-k="bolt"></div><div class="stn-t" data-k="baro"></div><div class="stn-t" data-k="alerts"></div>'+
    '<div class="stn-fc stn-tile" onclick="stnOpen(\'fc\')"></div><div class="stn-clock stn-tile"></div>'}
  if(page.firstElementChild!==st)page.prepend(st);
  // the live sonar (canvas + status + readouts) becomes the storm scope
  const slot=st.querySelector('.stn-scope-slot');
  // (not while the radar is open full screen: the 15 s refresh used to pull it back into the tile)
  const _fs=document.getElementById('stn-full'),_fsOn=!!(_fs&&_fs.style.display!=='none');
  if(!_fsOn)for(const id of ['mini-sonar-wrap','mini-sonar-rc-info','mini-sonar-info']){const n=document.getElementById(id);if(n&&n.parentElement!==slot)slot.appendChild(n)}
  // v8.20: tapping the console radar opens it full screen (cell taps and the
  // open-radar text view work there); the settings panel keeps its own taps
  const _w=document.getElementById('mini-sonar-wrap');
  if(_w&&!_w._stnTap){_w._stnTap=true;_w.addEventListener('click',e=>{
    if(!stationOn()||!_w.closest('#stn .stn-scope')||e.target.closest('#sonar-settings-panel'))return;
    e.stopPropagation();e.preventDefault();stnScopeFull(true)},true)}
  // data-source credits under the console (the app footer is hidden in this layout)
  let at=document.getElementById('stn-attr');
  if(!at){at=document.createElement('div');at.id='stn-attr'}
  if(at.previousElementSibling!==st)st.after(at);
  const pb=document.querySelector('.powered-by');
  const ah=(pb?pb.innerHTML.replace(/<br\s*\/?>/i,' · '):'')+' · <a href="https://pirateweather.net" target="_blank" rel="noopener">Pirate Weather</a> · '+_stnLtgCredit();
  if(at._last!==ah){at._last=ah;at.innerHTML=ah}
  const r=stnReadings(),T=stnTiles(r);
  st.querySelectorAll('.stn-t').forEach(el=>_stnSetHtml(el,el.dataset.k,T[el.dataset.k]));
  const f=stnForecast(false),fl=stnForecast(true),c=stnClock();
  _stnSetHtml(st.querySelector('.stn-fc'),'fc',`<div class="stn-row"><span class="stn-lbl">Forecast</span><span class="stn-front l-only">${_esc(f.front)}</span><span class="stn-mini">tap for 48 h ›</span></div>
    <div class="stn-hours p-only">${f.hrs}</div><div class="stn-hours l-only">${fl.hrs}</div>
    <div class="stn-row p-only"><span class="stn-front">${_esc(f.front)}</span></div><div class="outlook-mount p-only" style="display:none"></div><div class="fc16-mount p-only"></div>`);
  if(typeof fc16RenderAll==='function')try{fc16RenderAll()}catch(e){}
  // landscape hides the app header, so the clock tile carries its buttons and the alert count
  const nAl=(S.alerts||[]).length;
  const tools=`<span class="stn-tools"><button type="button" onclick="event.stopPropagation();openShareImage()" title="Share image">📤</button><button type="button" onclick="event.stopPropagation();toggleLocOverlay(true)" title="Location">🗺️</button><button type="button" onclick="event.stopPropagation();toggleSettingsPanel()" title="Settings">⚙️</button>${nAl?`<button type="button" class="al" onclick="event.stopPropagation();switchPage('alerts')">⚠️ ${nAl}</button>`:''}</span>`;
  _stnSetHtml(st.querySelector('.stn-clock'),'clock',`<span><b class="seg stn-l">${c.time}</b><span class="stn-mini"> ${c.ap}</span></span><span class="stn-lbl">${_esc(c.date)}</span><span class="stn-mini stn-sun">${c.sun}</span>${tools}`);
  stnKeys();
  requestAnimationFrame(stnFit);
}
// v8.16: fit to the screen. The radar takes the largest square that fits its
// box (landscape: under the status line) and is redrawn at that size; then any
// tile whose text overflows steps its font size down until nothing is cut off.
const _STN_LAND='(orientation:landscape) and (min-width:600px)';
function stnFit(){
  const st=document.getElementById('stn');if(!st||!stationOn())return;
  const scope=st.querySelector('.stn-scope'),wrap=document.getElementById('mini-sonar-wrap'),info=document.getElementById('mini-sonar-rc-info');
  if(scope&&wrap&&scope.contains(wrap)){
    const land=window.matchMedia&&window.matchMedia(_STN_LAND).matches;
    // landscape: nothing under the radar (its status line moves to the Rain tile); portrait keeps the readouts, not the colour legend
    if(info&&scope.contains(info))[...info.children].forEach((c,i,all)=>{c.style.display=land||(i===all.length-1&&all.length>2)?'none':''});
    // landscape hides the caption text but keeps the lightning credit line under the radar (WarPulse EULA s.6)
    const cap=document.getElementById('mini-sonar-info');if(cap&&scope.contains(cap)){cap.style.display='';cap.classList.toggle('stn-cap-credit',!!land)}
    const rs=st.querySelector('.stn-rstatus');
    if(rs){const first=info&&info.firstElementChild;const txt=land&&first?((first.innerText||'').split('\n').map(x=>x.trim()).filter(Boolean)[0]||'').replace(/([A-Z])([A-Z][a-z])/g,'$1 · $2'):'';
      rs.textContent=txt;rs.style.display=txt?'':'none';const n=rs.nextElementSibling;if(n)n.style.display=txt?'none':''}
    let size;
    if(land){
      const statusH=(info&&scope.contains(info)?info.offsetHeight+6:0)+(cap&&scope.contains(cap)?cap.offsetHeight:0);
      size=Math.floor(Math.min(scope.clientWidth-12,scope.clientHeight-statusH-10));
    }else{
      size=Math.floor(Math.min(scope.clientWidth-12,Math.max(200,window.innerHeight*0.30)));
    }
    size=Math.max(120,size);
    if(wrap._stnSize!==size){wrap._stnSize=size;wrap.style.setProperty('width',size+'px','important');wrap.style.setProperty('margin','0 auto','important');
      if(typeof drawMiniSonar==='function')try{drawMiniSonar()}catch(e){}}
  }
  requestAnimationFrame(()=>st.querySelectorAll('.stn-tile').forEach(t=>{
    t.style.fontSize='';
    let f=1;
    while((t.scrollHeight>t.clientHeight+1||t.scrollWidth>t.clientWidth+1)&&f>0.55){f-=0.06;t.style.fontSize=f.toFixed(2)+'em'}
  }));
}
// the radar full screen (landscape especially): the same live sonar, as big as the screen allows
function stnScopeFull(on){
  const wrap=document.getElementById('mini-sonar-wrap'),info=document.getElementById('mini-sonar-rc-info');
  let ov=document.getElementById('stn-full');
  if(on){
    if(!wrap)return;
    if(!ov){ov=document.createElement('div');ov.id='stn-full';ov.innerHTML='<button type="button" id="stn-full-zin" class="stn-full-zoom" onclick="sonarZoomIn()" aria-label="Zoom in" title="Zoom in">+</button><button type="button" id="stn-full-zout" class="stn-full-zoom" onclick="sonarZoomOut()" aria-label="Zoom out" title="Zoom out" style="left:58px">&minus;</button><button type="button" class="stn-full-gear" onclick="_toggleSonarSettings()" aria-label="Sonar settings" title="Sonar settings">⚙</button><button type="button" class="stn-full-x" onclick="stnScopeFull(false)" aria-label="Close">✕</button><div class="stn-full-body"></div>';document.body.appendChild(ov)}
    const body=ov.querySelector('.stn-full-body');
    body.appendChild(wrap);if(info){body.appendChild(info);[...info.children].forEach(c=>c.style.display='')}
    const cap=document.getElementById('mini-sonar-info');if(cap){cap.style.display='';cap.classList.remove('stn-cap-credit');(info||body).appendChild(cap)}
    ov.style.display='flex';
    if(typeof _syncSonarZoomBtns==='function')_syncSonarZoomBtns();
    requestAnimationFrame(()=>{
      const land=window.innerWidth>window.innerHeight;
      // portrait: as wide as the screen less 15 px a side, and the view scrolls
      // (v8.21; fitting the height made it smaller than the tile).
      // The CELLS/LINE and UPPER/SURFACE readouts sit above and below the
      // radar; landscape: in columns either side of it (station.css), 2 x 118 px
      const KW=land?2*118+20:0,infoW=land&&info?info.offsetWidth+24:0;
      const size=Math.floor(land?Math.min(window.innerHeight-24,window.innerWidth-infoW-KW-40):window.innerWidth-30);
      wrap.style.setProperty('width',(size+KW)+'px','important');wrap._stnSize=null;wrap._stnCanvasW=land?size:0;
      if(typeof drawMiniSonar==='function')try{drawMiniSonar()}catch(e){}
    });
  }else{
    if(ov)ov.style.display='none';
    const sp=document.getElementById('sonar-settings-panel');if(sp)sp.style.display='none';
    const slot=document.querySelector('#stn .stn-scope-slot');
    const cap=document.getElementById('mini-sonar-info');
    if(slot){if(wrap)slot.appendChild(wrap);if(info)slot.appendChild(info);if(cap)slot.appendChild(cap)}
    if(wrap){wrap._stnSize=null;wrap._stnCanvasW=0}
    stnFit();
  }
}
function _stnTeardown(){
  if(document.getElementById('stn-full'))stnScopeFull(false);
  const st=document.getElementById('stn');
  if(st){
    // give the sonar back to its card before removing the console
    const ms=document.getElementById('mini-sonar-card'),lay=ms&&ms.querySelector('.sonar-reading-layout');
    const wrap=document.getElementById('mini-sonar-wrap'),info=document.getElementById('mini-sonar-rc-info'),cap=document.getElementById('mini-sonar-info');
    if(cap&&ms){cap.style.display='';cap.classList.remove('stn-cap-credit');ms.appendChild(cap)}
    const att=document.getElementById('stn-attr');if(att)att.remove();
    if(lay){if(wrap){lay.appendChild(wrap);wrap.style.removeProperty('width');wrap.style.width='100%';wrap.style.removeProperty('margin');wrap._stnSize=null}if(info)lay.appendChild(info)}
    st.remove();_stnLastHtml={};
  }
  const k=document.getElementById('stn-keys');if(k)k.remove();
}

// ---------- console keys (replace the bottom tabs while Station is on) ----------
function _stnNavItems(){
  return [...document.querySelectorAll('.bottom-nav .nav-item')].filter(b=>b.style.display!=='none').map(b=>({
    page:b.dataset.page,icon:(b.querySelector('.nav-icon')||{}).innerHTML||'',label:((b.querySelector('.nav-label')||{}).textContent||b.dataset.page||'').trim(),
    badge:((b.querySelector('[id*="badge"],.nav-badge')||{}).textContent||'').trim()}));
}
function _stnKeyOrder(items){
  let o=[];try{o=JSON.parse(_stnGet('st_stnKeys','[]'))||[]}catch(e){}
  const pages=items.map(i=>i.page);
  o=o.filter(p=>pages.includes(p));pages.forEach(p=>{if(!o.includes(p))o.push(p)});
  return o.map(p=>items.find(i=>i.page===p));
}
let _stnEdit=false;
function stnKeys(){
  if(!stationOn())return;
  let bar=document.getElementById('stn-keys');
  if(!bar){bar=document.createElement('div');bar.id='stn-keys';document.body.appendChild(bar);_stnWireKeys(bar)}
  const items=_stnKeyOrder(_stnNavItems());
  const act=S.activePage||'weather';
  const html=`<div class="stn-krow${_stnEdit?' edit':''}">${items.map(i=>`<button type="button" class="stn-key${i.page===act?' on':''}" data-page="${_esc(i.page)}"><span class="led"></span><span class="ki">${i.icon}</span><span class="kl">${_esc(i.label)}</span>${i.badge&&i.badge!=='0'?`<em>${_esc(i.badge)}</em>`:''}${_stnEdit?'<span class="grip">⋮⋮</span>':''}</button>`).join('')}</div>
    ${_stnEdit?'<div class="stn-editbar"><span>Drag to reorder</span><button type="button" onclick="stnEditDone()">Done</button></div>':'<div class="stn-dots"></div>'}`;
  if(bar._last!==html){const sc=bar.querySelector('.stn-krow'),x=sc?sc.scrollLeft:0;bar._last=html;bar.innerHTML=html;const s2=bar.querySelector('.stn-krow');if(s2)s2.scrollLeft=x}
}
function stnEditDone(){
  const order=[...document.querySelectorAll('#stn-keys .stn-key')].map(k=>k.dataset.page);
  _stnSet('st_stnKeys',JSON.stringify(order));_stnEdit=false;stnKeys();
}
function _stnWireKeys(bar){
  let hold=null,drag=null;
  bar.addEventListener('pointerdown',e=>{
    const k=e.target.closest('.stn-key');if(!k)return;
    if(_stnEdit){
      drag={k,x0:e.clientX,moved:false};k.classList.add('lift');k.setPointerCapture(e.pointerId);return;
    }
    hold=setTimeout(()=>{hold=null;_stnEdit=true;stnKeys();if(navigator.vibrate)try{navigator.vibrate(15)}catch(_){}} ,550);
  });
  bar.addEventListener('pointermove',e=>{
    if(hold&&Math.abs(e.movementX)+Math.abs(e.movementY)>6){clearTimeout(hold);hold=null}
    if(!drag)return;
    drag.moved=true;
    const row=drag.k.parentElement,keys=[...row.children];
    const over=keys.find(o=>{if(o===drag.k)return false;const r=o.getBoundingClientRect();return e.clientX>r.left&&e.clientX<r.right});
    if(over){const a=keys.indexOf(drag.k),b=keys.indexOf(over);row.insertBefore(drag.k,a<b?over.nextSibling:over)}
  });
  const end=()=>{if(hold){clearTimeout(hold);hold=null}if(drag){drag.k.classList.remove('lift');drag=null}};
  bar.addEventListener('pointerup',end);bar.addEventListener('pointercancel',end);
  bar.addEventListener('click',e=>{
    const k=e.target.closest('.stn-key');if(!k||_stnEdit)return;
    if(typeof switchPage==='function')switchPage(k.dataset.page);
    setTimeout(stnKeys,0);
  });
}

if(typeof window!=='undefined'){
  Object.assign(window,{stnScopeFull,wxLayout,stationOn,setWxLayout,setStnSkin,setStnRetro,setStnNightLamp,stnRender,stnOpen,stnEditDone,syncStationBtns,stnReadings});
  window.addEventListener('DOMContentLoaded',()=>{_stnApplyClasses();syncStationBtns()});
  let _fitT=null;const refit=()=>{clearTimeout(_fitT);_fitT=setTimeout(()=>{const w=document.getElementById('mini-sonar-wrap');if(w)w._stnSize=null;stnFit()},150)};
  window.addEventListener('resize',refit);window.addEventListener('orientationchange',refit);
  setInterval(()=>{if(!document.hidden&&stationOn()){_stnApplyClasses();stnRender()}},15000);
  // keep the keys in step with the page and the tab badges
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.bottom-nav,#stn-keys'))setTimeout(stnKeys,50)},true);
}
