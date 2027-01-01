// StormTracker — 16-day forecast strip (v8.24)
//
// One sideways-swiping row of days: each column has the day, date, icon, rain
// chance and that day's high → low as a bar on one temperature scale shared by
// every day, so warm and cool spells line up at a glance.
//
// Sources:
//   • days 1–7  high/low, icon, rain chance and wording from the NWS forecast (the
//     official one for this spot) when it covers the day;
//   • the other days (and gaps) high/low from Open-Meteo, the only free source that runs to
//     16 days (longer-range global models after ~day 10).
// Past day 7 the columns are dimmed behind a dashed line and tagged "trend":
// forecast skill falls off after about a week, so those days show the pattern
// (warmer/cooler, wet/dry), not a promise.
// Tapping a day opens its NWS day + night text (or the model numbers for a
// trend day) under the strip.
(function(){
  const FC16_DAYS=16,FC16_NWS_DAYS=7,FC16_TTL_MS=60*60000,FC16_BAR_H=104;
  const _DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const _FULL={Sun:'Sunday',Mon:'Monday',Tue:'Tuesday',Wed:'Wednesday',Thu:'Thursday',Fri:'Friday',Sat:'Saturday'};
  let _busy=false;
  const _scrollLeft={};   // per layout, survives the strip being rebuilt

  function _todayKey(){const n=new Date();return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0')}
  function _tNum(c){return c==null||!Number.isFinite(Number(c))?null:(S.tempUnit===0?Math.round(Number(c)*9/5+32):Math.round(Number(c)))}
  // NWS wording -> a WMO code so the icon matches the official text
  function nwsWmoCode(s){
    s=String(s||'').toLowerCase();
    if(/thunder|t-storm/.test(s))return 95;
    if(/snow|flurr|sleet|ice|freezing/.test(s))return 71;
    if(/rain|shower|drizzle/.test(s))return /chance|slight|isolated|scattered/.test(s)?80:61;
    if(/fog|haze|smoke/.test(s))return 45;
    if(/partly/.test(s))return 2;              // before "cloudy": Partly Cloudy is not overcast
    if(/mostly cloudy|cloudy|overcast/.test(s))return 3;
    if(/mostly sunny|mostly clear/.test(s))return 1;
    if(/sunny|clear|fair/.test(s))return 0;
    return null;
  }
  // the daily data: the 16-day request when we have it for this spot, else the main forecast's days
  function _daily(){
    const f=S._fc16;
    if(f&&f.daily&&Math.abs(f.lat-S.lat)<0.05&&Math.abs(f.lon-S.lon)<0.05)return f.daily;
    return S._lastWeatherData&&S._lastWeatherData.daily||null;
  }
  // the NWS day and night periods for a date (k = days from today)
  function _nwsPair(date,k){
    const P=Array.isArray(S._nwsPeriods)?S._nwsPeriods:[];
    if(k<0||k>=FC16_NWS_DAYS||!P.length)return{day:null,night:null};
    // v8.51: by date first — NWS names holidays, not weekdays ("Christmas Day")
    let j=P.findIndex(x=>x.isDaytime&&String(x.start||'').slice(0,10)===date);
    if(j<0&&k===0){
      // evening: today's day period is gone and the list opens with tonight
      const f=P[0],fd=String(f.start||'').slice(0,10);
      if(fd&&fd!==date)return{day:null,night:null};
      return f.isDaytime?{day:f,night:P[1]&&!P[1].isDaytime?P[1]:null}:{day:null,night:f};
    }
    if(j<0)j=P.findIndex(x=>x.isDaytime&&!x.start&&String(x.name).startsWith(_FULL[_DN[new Date(date+'T12:00').getDay()]]));
    if(j<0)return{day:null,night:null};
    return{day:P[j],night:P[j+1]&&!P[j+1].isDaytime?P[j+1]:null};
  }
  // v8.72: after midnight the NWS list opens with "Overnight" (or last evening's "Tonight"),
  // which runs to about 6 AM and belongs to today (home, Dec 27: 90% overnight, tile said 6%)
  function _nwsOvernight(day,k){
    const P=Array.isArray(S._nwsPeriods)?S._nwsPeriods:[];
    if(k!==0||!day||P[1]!==day||!P[0]||P[0].isDaytime)return null;
    const t=Date.parse(day.start||'');
    return Number.isFinite(t)&&Date.now()<t?P[0]:null;
  }
  // v8.82: from midnight to sunrise "tonight" is still going on, while the NWS low above is already the
  // next night's (lodge, Jan 1 2027, 5 AM: 28 outside, tile said low 36). No sunrise time: the NWS day's start.
  function _beforeSunrise(day){
    const d=_daily(),i=d&&Array.isArray(d.time)?d.time.indexOf(_todayKey()):-1,s=i>=0&&d.sunrise&&d.sunrise[i];
    const t=Date.parse(s||(day&&day.start)||'');
    return Number.isFinite(t)&&Date.now()<t;
  }
  function _pp(p){return p?Number(p.precip)||0:0}
  function _pC(p){if(!p||p.temp==null||!Number.isFinite(Number(p.temp)))return null;return p.unit==='C'?Number(p.temp):(Number(p.temp)-32)*5/9}
  // v8.69: today's measured high/low and the NWS high, kept on this device per place so
  // they survive closing the app (NWS drops today's high from its forecast in the evening)
  const _SEEN='st_seen_today';
  function _seenAll(today){
    let a=null;try{a=JSON.parse(localStorage.getItem(_SEEN)||'null')}catch(e){}
    const o={};if(a&&typeof a==='object')for(const k in a)if(k.startsWith(today+'|')&&a[k])o[k]=a[k];
    return o;
  }
  function _seenLoad(key,today){
    const n=v=>typeof v==='number'&&Number.isFinite(v)?v:null,s=_seenAll(today)[key]||{};
    return{key,hi:n(s.hi),lo:n(s.lo),nwsHi:n(s.nwsHi)};
  }
  function _seenSave(m,today){
    const sig=m.hi+'|'+m.lo+'|'+m.nwsHi;if(m.sig===sig)return;m.sig=sig;
    try{const a=_seenAll(today);a[m.key]={hi:m.hi,lo:m.lo,nwsHi:m.nwsHi};localStorage.setItem(_SEEN,JSON.stringify(a))}catch(e){}
  }
  // v8.68: the high and low shown for a date. Days 1-7 use the official NWS numbers
  // (the tile was tagged NWS but showed the model's), else the model's hi/lo passed in.
  // The low is that NIGHT's low, as in the NWS text. Today's high is never below a
  // temperature already measured here today (v8.51, owner, Dec 23: high 58 while it was 59).
  function dayHiLoC(date,hi,lo){
    const today=_todayKey(),k=Math.round((Date.parse(date+'T12:00Z')-Date.parse(today+'T12:00Z'))/864e5);
    const pr=_nwsPair(date,k),nh=_pC(pr.day),nl=_pC(pr.night);
    let h=nh!=null?nh:hi,l=nl!=null?nl:lo;
    if(k===0){
      const c=S._lastWeatherData&&S._lastWeatherData.current,o=c&&c._obsInfo,t=c&&c.temperature_2m!=null?Number(c.temperature_2m):NaN;
      const key=today+'|'+Number(S.lat).toFixed(2)+','+Number(S.lon).toFixed(2);
      let m=S._seenToday;if(!m||m.key!==key)m=S._seenToday=_seenLoad(key,today);
      const meas=!!o&&!(o.modelFields||[]).includes('temp')&&Number.isFinite(t);
      if(meas){if(m.hi==null||t>m.hi)m.hi=t;if(m.lo==null||t<m.lo)m.lo=t}
      if(nh!=null)m.nwsHi=nh;else if(m.nwsHi!=null)h=m.nwsHi;   // NWS drops today's high in the evening: keep it
      _seenSave(m,today);
      if(h!=null&&m.hi!=null)h=Math.max(h,m.hi);
      if(nl==null){if(l!=null&&m.lo!=null)l=Math.min(l,m.lo)}
      else if(meas&&(!pr.day||_beforeSunrise(pr.day)))l=Math.min(l,t);   // tonight already colder than forecast
    }
    if(h!=null&&l!=null&&l>h&&(nh==null)!==(nl==null))l=h;   // one from NWS, one from the model
    return{hi:h==null?null:h,lo:l==null?null:l};
  }
  function todayHiLoC(hi,lo){return dayHiLoC(_todayKey(),hi,lo)}
  function fc16Days(){
    const d=_daily();if(!d||!Array.isArray(d.time))return[];
    let t0=d.time.indexOf(_todayKey());if(t0<0)t0=0;
    const out=[];
    for(let i=t0;i<d.time.length&&out.length<FC16_DAYS;i++){
      const k=i-t0,dt=new Date(d.time[i]+'T12:00'),dn=_DN[dt.getDay()];
      const {day,night}=_nwsPair(d.time[i],k);
      const over=_nwsOvernight(day,k);
      const ref=over&&_pp(over)>=30&&_pp(over)>_pp(day)?over:day||night,nc=ref?nwsWmoCode(ref.short):null,nws=!!ref&&k<FC16_NWS_DAYS;
      const ppM=d.precipitation_probability_max?d.precipitation_probability_max[i]:null;
      const ppN=nws?Math.max(_pp(over),_pp(day),_pp(night)):null;
      const hl=dayHiLoC(d.time[i],d.temperature_2m_max?d.temperature_2m_max[i]:null,d.temperature_2m_min?d.temperature_2m_min[i]:null);
      out.push({k,date:d.time[i],lab:k===0?'Today':dn,md:(dt.getMonth()+1)+'/'+dt.getDate(),
        hiC:hl.hi,loC:hl.lo,
        pp:nws?ppN:(ppM!=null?Math.round(ppM):null),code:nc!=null&&nws?nc:(d.weather_code?d.weather_code[i]:null),
        far:k>=FC16_NWS_DAYS,src:nws?'NWS':(k>=FC16_NWS_DAYS?'trend':'model'),over,day,night});
    }
    return out;
  }
  // v8.55: late in the day the NWS chance is for tonight; 30% looks wrong in the rain
  function _rainNow(){const d=S._rainClockData;return !!(d&&d.ready&&!d.stale&&d.radarReady!==false&&d.rainingNow)}
  function _nowTxt(){
    try{const k=precipKindNow().kind;return k==='mix'?'Rain & snow now':k==='snow'?'Snowing now':k==='ice'?'Freezing rain now':'Raining now'}catch(e){return 'Raining now'}
  }
  function _css(){
    if(document.getElementById('fc16-css'))return;
    const s=document.createElement('style');s.id='fc16-css';
    s.textContent=`.fc16{margin:4px 0 6px}
.fc16-top{display:flex;justify-content:space-between;align-items:baseline;font-size:.72em;color:var(--text-muted,#8ea2bb);padding:0 4px 4px}
.fc16-top b{color:var(--accent-cyan,#00e5ff);letter-spacing:.08em}
.fc16-row{display:flex;overflow-x:auto;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;scrollbar-width:none;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(0,229,255,.12)}
.fc16-row::-webkit-scrollbar{display:none}
.fc16-d{flex:0 0 25%;min-width:72px;text-align:center;padding:8px 2px 6px;scroll-snap-align:start;cursor:pointer;border-radius:10px}
.fc16-d.sel{background:rgba(0,229,255,.10)}
.fc16-d.far{opacity:.5}
.fc16-l{font-weight:800;font-size:.95em}.fc16-md{font-size:.68em;color:var(--text-muted,#8ea2bb)}
.fc16-ic{font-size:1.75em;line-height:1.25}
.fc16-pp{font-size:.72em;color:#38bdf8;height:1.3em}
.fc16-bar{position:relative;margin:2px auto 0;width:48px}
.fc16-hi{position:absolute;left:0;right:0;font-weight:800;font-size:.95em}
.fc16-lo{position:absolute;left:0;right:0;font-size:.85em;color:var(--text-muted,#8ea2bb)}
.fc16-b{position:absolute;left:19px;width:10px;border-radius:6px;background:linear-gradient(#f97316,#facc15,#38bdf8)}
.fc16-src{font-size:.6em;color:#5eead4;opacity:.85}.fc16-d.far .fc16-src{color:#fbbf24}
.fc16-cut{flex:0 0 2px;margin:10px 2px;background:repeating-linear-gradient(#fbbf24 0 6px,transparent 6px 12px);opacity:.6}
.fc16-det{margin-top:6px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.04);font-size:.78em;line-height:1.45;color:var(--text-secondary,#cbd5e1);text-align:left}
.fc16-det b{color:var(--text-primary,#e6edf3)}
.fc16-note{font-size:.62em;color:var(--text-muted,#8ea2bb);padding:4px 4px 0;line-height:1.4}`;
    document.head.appendChild(s);
  }
  function _esc(t){return String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])}
  function _detail(x){
    if(!x)return'';
    const u=S.tempUnit===0?'°':'°';
    if(x.day||x.night){
      const one=p=>p?`<div><b>${_esc(p.name)}:</b> ${_esc(p.detail||p.short)}</div>`:'';
      return one(x.over)+one(x.day)+one(x.night)+`<div class="fc16-note">National Weather Service forecast</div>`;
    }
    const desc=typeof wmoDesc==='function'&&x.code!=null?wmoDesc(x.code,true):'';
    return `<div><b>${x.lab} ${x.md}:</b> ${_esc(desc)}${desc?' · ':''}high ${_tNum(x.hiC)}${u}, low ${_tNum(x.loC)}${u}${x.pp!=null?' · '+x.pp+'% chance of rain':''}</div>`
      +`<div class="fc16-note">${x.far?'Long-range model trend (Open-Meteo): low confidence this far out; the timing can shift by days.':'Open-Meteo model forecast (no NWS text for this day).'}</div>`;
  }
  function fc16Html(){
    const days=fc16Days();if(!days.length)return'';
    const his=days.map(x=>_tNum(x.hiC)).filter(v=>v!=null),los=days.map(x=>_tNum(x.loC)).filter(v=>v!=null);
    const top=Math.max(...his),bot=Math.min(...los),rng=Math.max(1,top-bot),H=FC16_BAR_H;
    const sel=Number.isInteger(S._fc16Sel)?S._fc16Sel:-1;
    const cols=days.map((x,j)=>{
      const hi=_tNum(x.hiC),lo=_tNum(x.loC);
      const y=hi==null?0:(top-hi)/rng*H,h=hi==null||lo==null?12:Math.max(12,(hi-lo)/rng*H);
      const icon=x.code!=null&&typeof wmoIcon==='function'?wmoIcon(x.code,true):'';
      return `${j===FC16_NWS_DAYS?'<div class="fc16-cut" aria-hidden="true"></div>':''}<div class="fc16-d${x.far?' far':''}${j===sel?' sel':''}" onclick="event.stopPropagation();fc16Tap(${j})">
<div class="fc16-l">${x.lab}</div><div class="fc16-md">${x.md}</div><div class="fc16-ic">${icon}</div>
<div class="fc16-pp">${x.k===0&&_rainNow()?_nowTxt():x.pp!=null?'💧'+x.pp+'%':''}</div>
<div class="fc16-bar" style="height:${H+58}px"><div class="fc16-hi" style="top:${y}px">${hi!=null?hi+'°':'--'}</div><div class="fc16-b" style="top:${y+22}px;height:${h}px"></div><div class="fc16-lo" style="top:${y+26+h}px">${lo!=null?lo+'°':'--'}</div></div>
<div class="fc16-src">${x.src}</div></div>`;
    }).join('');
    return `<div class="fc16" onclick="event.stopPropagation()"><div class="fc16-top"><b>${days.length} DAYS</b><span>swipe ←→ · tap a day</span></div>
<div class="fc16-row">${cols}</div>${sel>=0&&days[sel]?`<div class="fc16-det">${_detail(days[sel])}</div>`:''}
${days.length>FC16_NWS_DAYS?'<div class="fc16-note">Days 1–7: NWS forecast, the low is that night · past the dashed line: long-range model trend, low confidence</div>':''}</div>`;
  }
  function fc16RenderAll(){
    _css();
    const html=fc16Html();
    document.querySelectorAll('.fc16-mount').forEach(m=>{if(m._fc16!==html){
      // v8.25: keep the sideways scroll — a redraw (tapping a day past the
      // first four, a data refresh) used to snap the strip back to Today
      const key=m.closest('#stn')?'stn':'page';
      const old=m.querySelector('.fc16-row'),left=old?old.scrollLeft:(_scrollLeft[key]||0);
      m._fc16=html;m.innerHTML=html;
      const row=m.querySelector('.fc16-row');
      if(row&&left){row.style.scrollBehavior='auto';row.scrollLeft=left;row.style.scrollBehavior=''}
      if(row)row.addEventListener('scroll',()=>{_scrollLeft[key]=row.scrollLeft},{passive:true});
    }});
  }
  function fc16Tap(j){S._fc16Sel=S._fc16Sel===j?-1:j;fc16RenderAll()}
  async function fc16Fetch(force){
    if(typeof S==='undefined'||S.lat==null||S.lon==null||_busy)return;
    const f=S._fc16;
    if(!force&&f&&Date.now()-f.at<FC16_TTL_MS&&Math.abs(f.lat-S.lat)<0.05&&Math.abs(f.lon-S.lon)<0.05)return;
    _busy=true;
    const lat=S.lat,lon=S.lon;
    try{
      const url='https://api.open-meteo.com/v1/forecast?latitude='+lat.toFixed(3)+'&longitude='+lon.toFixed(3)
        +'&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=celsius&timezone=auto&forecast_days='+FC16_DAYS;
      const r=await fetch(url);if(!r.ok)throw new Error('HTTP '+r.status);
      const j=await r.json();
      if(j&&j.daily&&Array.isArray(j.daily.time)&&Math.abs(S.lat-lat)<0.05&&Math.abs(S.lon-lon)<0.05){
        S._fc16={at:Date.now(),lat,lon,daily:j.daily};
        console.log('[Forecast16] '+j.daily.time.length+' days loaded');
        fc16RenderAll();
      }
    }catch(e){console.log('[Forecast16] using the 7-day forecast: '+(e&&e.message||e))}
    finally{_busy=false}
  }
  Object.assign(window,{dayHiLoC,todayHiLoC,fc16Days,fc16Html,fc16RenderAll,fc16Tap,fc16Fetch,nwsWmoCode});
})();
