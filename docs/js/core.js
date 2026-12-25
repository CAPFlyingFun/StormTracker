const S = {
  lat:null, lon:null, locName:'',
  tempUnit:0, windUnit:0, presUnit:0, visUnit:0, precipUnit:0,
  weather:null, forecast:null,
  storms:[], stormMarkers:[],
  alerts:[], station:null, stationId:null,
  map:null, radarLayer:null, radarFrames:[], radarIdx:0,
  radarPlaying:false, radarTimer:null, scanRadius:80, radarSource:'nexrad', nexradLayer:null, radarMetric:false,
  activePage:'weather', nearbyStations:[], stormMovement:null, scanTime:null, etaTimer:null, autoScanTimer:null, lastScanMs:0, _lastScanWasHiRes:false, _stormETAs:{}, _etaRescanInProgress:false, _radarAgeMs:null,
  travelMode:false, travelWatchId:null, travelLastUpdate:0, travelMarker:null,
  showClutter:false,
};
// v6.26: user-selectable scan range (default 80 mi; 80–200 in 20-mi steps via Settings).
try{const _sr=parseInt(localStorage.getItem('st_scanRadius'),10);if(isFinite(_sr)&&_sr>=80&&_sr<=200)S.scanRadius=_sr;}catch(e){}
const TEMP_UNITS = ['°F','°C'];
const WIND_UNITS = ['mph','kts','km/h','m/s'];
const PRES_UNITS = ['inHg','mb','mmHg','kPa'];
const VIS_UNITS = ['mi','km'];
const PRECIP_UNITS = ['in','mm','cm'];
// v4.72: radar latency. Radar imagery (RainViewer/NEXRAD) is several minutes old
// by the time it reaches the app, but storm positions are frozen at that
// observation moment — so every ETA/arrival computed from "now" reads a few
// minutes late. RADAR_LATENCY_MS is the default assumed age (5 min); when a
// RainViewer past-frame timestamp is available we use the real measured age.
// computeRadarAgeMs() is called at scan time to store the canonical age in
// S._radarAgeMs; radarAgeMin() is the single value every consumer subtracts.
const RADAR_LATENCY_MS=5*60000;
function radarAgeMs(){
  let ms=(typeof S!=='undefined'&&S._radarAgeMs!=null)?S._radarAgeMs:RADAR_LATENCY_MS;
  if(!(ms>=0))ms=RADAR_LATENCY_MS;
  if(ms>30*60000)ms=30*60000;
  return ms;
}
function radarAgeMin(){return radarAgeMs()/60000;}
function computeRadarAgeMs(useNexrad,framesOverride){
  // Prefer the real age of the latest RainViewer PAST (observed) frame — nowcast
  // frames are forecasts (future) so they're filtered out. NEXRAD exposes no
  // timestamp here, so it falls back to the 5-min default. Clamped 0–30 min so a
  // bad timestamp can never produce an absurd shift.
  // framesOverride lets the unified scan engine (radar.js) compute the age from
  // the frames it just fetched, before they're assigned to S.radarFrames.
  try{
    const frames=framesOverride||S.radarFrames;
    if(!useNexrad&&frames&&frames.length){
      const past=frames.filter(f=>f&&f.time&&(!f.path||!f.path.includes('/nowcast/')));
      if(past.length){
        const latest=past[past.length-1];
        const a=Date.now()-latest.time*1000;
        if(a>=0&&a<=30*60000)return a;
      }
    }
  }catch(e){}
  return RADAR_LATENCY_MS;
}
let _timeFormat=localStorage.getItem('st_timeFormat')||'auto';
function _detectSystem24h(){
  try{
    const d=new Date(2020,0,1,13,0,0);
    const parts=new Intl.DateTimeFormat(undefined,{hour:'numeric'}).formatToParts(d);
    const hasDayPeriod=parts.some(p=>p.type==='dayPeriod');
    if(!hasDayPeriod)return true;
    const hourPart=parts.find(p=>p.type==='hour');
    if(hourPart&&parseInt(hourPart.value,10)>=13)return true;
    return false;
  }catch(e){
    try{
      const f=new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'numeric'}).format(d);
      if(f.includes('13'))return true;
      const lo=f.toLowerCase();
      if(lo.includes('am')||lo.includes('pm'))return false;
      return true;
    }catch(e2){return false}
  }
}
function _is24h(){
  if(_timeFormat==='24h')return true;
  if(_timeFormat==='12h')return false;
  return _detectSystem24h();
}
function _pad2(n){return n<10?'0'+n:''+n}
function fmtClock(d,showSec){
  if(!(d instanceof Date)||isNaN(d))d=new Date(d);
  if(isNaN(d))return'--:--';
  const h=d.getHours(),m=d.getMinutes(),s=d.getSeconds();
  if(_is24h()){
    return _pad2(h)+':'+_pad2(m)+(showSec?':'+_pad2(s):'');
  }
  const hr12=h%12||12,ap=h>=12?'PM':'AM';
  return hr12+':'+_pad2(m)+(showSec?':'+_pad2(s):'')+' '+ap;
}
function fmtClockShort(d){
  if(!(d instanceof Date)||isNaN(d))d=new Date(d);
  if(isNaN(d))return'--:--';
  const h=d.getHours(),m=d.getMinutes();
  if(_is24h())return h+':'+_pad2(m);
  const hr12=h%12||12,ap=h>=12?'PM':'AM';
  return hr12+':'+_pad2(m)+' '+ap;
}
function reformatNwsTimes(text){
  if(!text)return text;
  function _fmt(h,mi,ap,tz){
    let h24=parseInt(h,10);const m=parseInt(mi,10);
    if(ap.toUpperCase()==='PM'&&h24<12)h24+=12;
    if(ap.toUpperCase()==='AM'&&h24===12)h24=0;
    if(_is24h())return _pad2(h24)+':'+_pad2(m)+' '+tz.toUpperCase();
    const hr12=h24%12||12;return hr12+':'+_pad2(m)+' '+(h24>=12?'PM':'AM')+' '+tz.toUpperCase();
  }
  text=text.replace(/(\d{1,2}):(\d{2})\s*(AM|PM)\s+(EST|EDT|CST|CDT|MST|MDT|PST|PDT|AKST|AKDT|HST|AST)/gi,(m,hh,mm,ap,tz)=>_fmt(hh,mm,ap,tz));
  text=text.replace(/(\d{1,2})(\d{2})\s*(AM|PM)\s+(EST|EDT|CST|CDT|MST|MDT|PST|PDT|AKST|AKDT|HST|AST)/gi,(m,hh,mm,ap,tz)=>_fmt(hh,mm,ap,tz));
  text=text.replace(/(?<![:\d])(\d{1,2})\s+(AM|PM)\s+(EST|EDT|CST|CDT|MST|MDT|PST|PDT|AKST|AKDT|HST|AST)/gi,(m,hh,ap,tz)=>_fmt(hh,'0',ap,tz));
  return text;
}
function fmtHrLabel(d){
  if(!(d instanceof Date)||isNaN(d))d=new Date(d);
  if(isNaN(d))return'--';
  if(_is24h()){return _pad2(d.getHours())+':00'}
  const hr=d.getHours(),ap=hr>=12?'p':'a';return(hr%12||12)+ap;
}
// v8.04: how the header shows a street address (owner: show / blur / none for
// screenshots). Only a leading part with a house number ("123 Main St") counts
// as the address; place names are never hidden. Stored on this device only.
function _addrMode(){try{const m=localStorage.getItem('st_addrDisplay');return m==='full'||m==='city'?m:'blur'}catch(e){return 'blur'}}
function _splitAddr(name){
  const parts=String(name||'').split(','),first=(parts[0]||'').trim();
  // A house number, or a street name ("West Main Street", "Oak Ln") ahead of the town.
  const isStreet=/^\d+[a-z]?\s+\S/i.test(first)||(parts.length>1&&/\b(street|st|lane|ln|road|rd|avenue|ave|drive|dr|court|ct|circle|cir|boulevard|blvd|way|place|pl|terrace|ter|trail|trl|parkway|pkwy|highway|hwy|loop|cove|cv|pike|row|alley|aly|square|sq|crossing|xing|run|path|point|pt|ridge|bend)\.?$/i.test(first));
  return isStreet?{street:first,rest:parts.slice(1).map(x=>x.trim()).filter(Boolean).join(', ')}:{street:'',rest:String(name||'')};
}
function setStatusLoc(prefix,name){
  if(typeof S!=='undefined')S._statusLoc={prefix,name};
  _renderLoc(document.getElementById('status-text'),prefix,name);
}
function _renderLoc(el,prefix,name){
  if(!el)return;
  const mode=_addrMode(),sp=_splitAddr(name);
  if(!sp.street||mode==='full'){el.textContent=prefix+(name||'');return}
  if(mode==='city'){el.textContent=prefix+(sp.rest||'Your location');return}
  el.textContent=prefix;
  const span=document.createElement('span');
  span.className='addr-blur';span.textContent=sp.street;span.title='Tap to show for 5 seconds';
  span.style.cssText='filter:blur(5px);cursor:pointer;-webkit-user-select:none;user-select:none';
  span.onclick=e=>{e.stopPropagation();span.style.filter='none';clearTimeout(span._t);span._t=setTimeout(()=>{span.style.filter='blur(5px)'},5000)};
  el.appendChild(span);
  if(sp.rest)el.appendChild(document.createTextNode(', '+sp.rest));
}
function syncAddrBtns(){
  const m=_addrMode();
  document.querySelectorAll('.ad-btn').forEach(b=>{
    const on=b.dataset.ad===m;
    b.style.background=on?'rgba(0,229,255,0.15)':'rgba(255,255,255,0.04)';
    b.style.borderColor=on?'var(--accent-cyan)':'var(--border-subtle)';
    b.style.color=on?'var(--accent-cyan)':'var(--text-muted)';
  });
}
function setAddrDisplay(mode){
  try{localStorage.setItem('st_addrDisplay',mode)}catch(e){}
  syncAddrBtns();
  if(typeof S!=='undefined'&&S._statusLoc)setStatusLoc(S._statusLoc.prefix,S._statusLoc.name);
  if(typeof updateTsLocation==='function')try{updateTsLocation()}catch(e){}
}
if(typeof window!=='undefined'){window.setStatusLoc=setStatusLoc;window.setAddrDisplay=setAddrDisplay;window.addEventListener('DOMContentLoaded',()=>{try{syncAddrBtns()}catch(e){}})}
function setTimeFormat(fmt){
  _timeFormat=fmt;localStorage.setItem('st_timeFormat',fmt);
  syncTimeFmtBtns();reRenderActive();
}
function syncTimeFmtBtns(){
  document.querySelectorAll('.tf-btn').forEach(b=>{
    const active=b.dataset.tf===_timeFormat;
    b.style.background=active?'rgba(0,229,255,0.15)':'rgba(255,255,255,0.04)';
    b.style.borderColor=active?'var(--accent-cyan)':'var(--border-subtle)';
    b.style.color=active?'var(--accent-cyan)':'var(--text-muted)';
  });
}
function escHtml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
// v5.96: toasts are QUEUED and staggered instead of all appearing at once. On
// load the app can fire 3–8 storm/hurricane/rain alerts within the same tick;
// dumping them together made them unreadable (and pushed some off-screen). Now
// at most _TOAST_MAX show at a time and each new one waits _TOAST_STAGGER after
// the last, so they cascade in one-by-one and each is legible. A lone toast
// (the common toggle-confirmation case) still shows instantly.
const _TOAST_MAX=3,_TOAST_STAGGER=850;
let _toastQ=[],_toastActive=0,_toastGate=false;
function _toastPump(){
  if(_toastGate||!_toastQ.length||_toastActive>=_TOAST_MAX)return;
  _toastGate=true;
  const item=_toastQ.shift();
  _renderToastEl(item.msg,item.dur);
  setTimeout(()=>{_toastGate=false;_toastPump();},_TOAST_STAGGER);
}
function _renderToastEl(msg,dur){
  const c=document.getElementById('toast-container');if(!c)return;
  const el=document.createElement('div');el.className='toast';el.textContent=msg;c.appendChild(el);
  _toastActive++;
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>{el.remove();_toastActive=Math.max(0,_toastActive-1);_toastPump();},250)},dur);
}
function toast(msg,dur){
  if(!msg)return;
  if(S.travelMode&&!msg.startsWith('🧭')&&!msg.startsWith('📍')&&!msg.startsWith('Travel')){
    const bar=document.getElementById('travel-toast-bar');
    if(bar){bar.textContent=msg;bar.style.opacity='1';clearTimeout(S._travelToastFade);S._travelToastFade=setTimeout(()=>{bar.style.opacity='0'},dur||3000);}
    return;
  }
  _toastQ.push({msg,dur:dur||3000});
  _toastPump();
}

// v5.96: Notification log — every real weather/storm/hurricane/lightning alert
// (all of which route through _sendBrowserNotification) is recorded here so the
// 📢 panel in the header can show a persistent history you can review, share or
// delete, even for alerts that fired while the app was closed/backgrounded.
function _loadNotifLog(){try{return JSON.parse(localStorage.getItem('st_notifLog')||'[]')}catch(e){return[]}}
function _saveNotifLog(a){try{localStorage.setItem('st_notifLog',JSON.stringify(a.slice(0,100)))}catch(e){}}
let _lastNotifLog={m:'',t:0};
function logNotification(msg){
  msg=String(msg||'').replace(/🔔\s*/,'').trim();if(!msg)return;
  const now=Date.now();
  // De-dupe: a single alert calls _sendBrowserNotification once, but guard against
  // an identical message repeating within a few seconds (paired paths / re-scans).
  if(msg===_lastNotifLog.m&&now-_lastNotifLog.t<5000)return;
  _lastNotifLog={m:msg,t:now};
  const log=_loadNotifLog();
  log.unshift({id:now.toString(36)+Math.random().toString(36).slice(2,6),ts:now,msg});
  _saveNotifLog(log);
  _updateNotifBadge();
  const o=document.getElementById('notif-overlay');
  if(o&&o.style.display==='block')_renderNotifPanel();
}
function _notifUnreadCount(){
  let seen=0;try{seen=parseInt(localStorage.getItem('st_notifSeen')||'0',10)||0}catch(e){}
  return _loadNotifLog().filter(n=>n.ts>seen).length;
}
function _updateNotifBadge(){
  const b=document.getElementById('notif-badge');if(!b)return;
  const n=_notifUnreadCount();
  if(n>0){b.textContent=n>9?'9+':String(n);b.style.display='block';}else{b.style.display='none';}
}
// v5.97: pull any background PUSH notifications the service worker stored while
// the app was closed (IndexedDB 'st-notif' → 'queue') into the log, so the 📢
// panel shows the real phone/browser notifications too. De-dupes against alerts
// the app itself already logged this session, then clears the queue.
function _drainPushNotifQueue(){
  try{
    if(!('indexedDB' in window))return;
    const r=indexedDB.open('st-notif',1);
    r.onupgradeneeded=()=>{try{r.result.createObjectStore('queue',{keyPath:'id'})}catch(e){}};
    r.onsuccess=()=>{
      let db=r.result,tx;
      try{tx=db.transaction('queue','readwrite')}catch(e){return}
      const store=tx.objectStore('queue'),g=store.getAll();
      g.onsuccess=()=>{
        const items=(g.result||[]).slice().sort((a,b)=>a.ts-b.ts);
        if(items.length){
          const log=_loadNotifLog();
          items.forEach(it=>{
            const msg=String(it.body||it.title||'').replace(/🔔\s*/,'').trim();if(!msg)return;
            if(log.some(n=>n.msg===msg&&Math.abs(n.ts-it.ts)<120000))return;
            log.push({id:it.ts.toString(36)+Math.random().toString(36).slice(2,6),ts:it.ts,msg});
          });
          log.sort((a,b)=>b.ts-a.ts);
          _saveNotifLog(log);
          _updateNotifBadge();
          const o=document.getElementById('notif-overlay');
          if(o&&o.style.display==='block')_renderNotifPanel();
        }
        try{store.clear()}catch(e){}
      };
      g.onerror=()=>{};
    };
    r.onerror=()=>{};
  }catch(e){}
}
function toggleNotifPanel(show){
  const o=document.getElementById('notif-overlay');if(!o)return;
  const open=(show===undefined)?o.style.display!=='block':show;
  o.style.display=open?'block':'none';
  if(open){_renderNotifPanel();try{localStorage.setItem('st_notifSeen',String(Date.now()))}catch(e){}_updateNotifBadge();}
}
function _notifRelTime(ts){
  const s=Math.max(0,Math.round((Date.now()-ts)/1000));
  if(s<60)return'just now';
  const m=Math.round(s/60);if(m<60)return m+'m ago';
  const h=Math.round(m/60);if(h<24)return h+'h ago';
  return Math.round(h/24)+'d ago';
}
// v6.49: the 📢 panel now has two tabs — Alerts (the notification log) and
// Storms (an email-style Live / Archived / Trash triage backed by the storm
// lifecycle store in storms.js). Frozen storms land in Archived with a label
// instead of vanishing; Trash self-empties after 1 h with an Archive rescue.
let _notifTab='alerts';
let _stormLCTab='archived';
function setNotifTab(t){_notifTab=t;_renderNotifPanel();}
function setStormLCTab(t){_stormLCTab=t;_renderNotifPanel();}
function _refreshNotifPanelIfOpen(){const o=document.getElementById('notif-overlay');if(o&&o.style.display==='block')_renderNotifPanel();}
// v6.51: jump the radar map to a lifecycle storm's last known point. Works for
// Live (current fix) and Archived/Trash (last snapshot before the feed froze).
function stormLCShowOnMap(id){
  const lc=(typeof _loadStormLC==='function')?_loadStormLC():{};
  const e=lc[id]; const s=e&&e.snap;
  if(!s||s.lat==null||s.lon==null){if(typeof toast==='function')toast('📍 No location on record for this storm');return;}
  if(typeof toggleNotifPanel==='function')toggleNotifPanel(false);
  if(typeof flyToStorm==='function')flyToStorm(s.lat,s.lon);
}
function _stormLCCounts(){
  if(typeof _loadStormLC!=='function')return{live:0,arch:0,del:0,total:0};
  const lc=_loadStormLC();let live=0,arch=0,del=0;
  for(const id in lc){const st=lc[id].state;if(st==='live')live++;else if(st==='archived')arch++;else if(st==='deleted')del++;}
  return{live,arch,del,total:live+arch+del};
}
function _renderNotifPanel(){
  const body=document.getElementById('notif-list');if(!body)return;
  // Empty expired trash whenever the panel is drawn.
  if(typeof _loadStormLC==='function'){const lc=_loadStormLC();if(_stormLCPurge(lc))_saveStormLC(lc);}
  const alertN=_loadNotifLog().length;
  const c=_stormLCCounts();
  // v6.52: the bell's hurricane tab is the ARCHIVE (Archived + Trash) — live
  // systems are the Weather tab's job, so the count here excludes them.
  const hurrN=c.arch+c.del;
  const tab=(t,label,active)=>`<button class="notif-tab${active?' active':''}" onclick="setNotifTab('${t}')">${label}</button>`;
  let html=`<div class="notif-tabs">${tab('alerts','📢 Alerts'+(alertN?' ('+alertN+')':''),_notifTab==='alerts')}${tab('storms','🌀 Hurricanes'+(hurrN?' ('+hurrN+')':''),_notifTab==='storms')}</div>`;
  html+=(_notifTab==='storms')?_renderNotifStorms(c):_renderNotifAlerts();
  body.innerHTML=html;
}
function _renderNotifAlerts(){
  const log=_loadNotifLog();
  if(!log.length)return '<div style="text-align:center;color:var(--text-muted);padding:40px 20px;font-size:0.85em;line-height:1.6">📭 No notifications yet.<br>Storm, rain, lightning and hurricane alerts will appear here.</div>';
  return log.map(n=>`<div class="notif-item">
      <div class="notif-item-msg">${escHtml(n.msg)}</div>
      <div class="notif-item-foot">
        <span class="notif-item-time">${_notifRelTime(n.ts)} · ${fmtClockShort(new Date(n.ts))}</span>
        <span class="notif-item-actions">
          <button onclick="shareNotif('${n.id}')">↗ Share</button>
          <button onclick="deleteNotif('${n.id}')">🗑 Delete</button>
        </span>
      </div>
    </div>`).join('');
}
function _renderNotifStorms(c){
  // v6.52: no Live list here — live hurricanes/typhoons already have a full home
  // on the Weather tab (Tropical Cyclones cards). The bell keeps only what that
  // section can't show: Archived (stale/dismissed) and Trash. A link row hands
  // off to the Weather tab section for the live view.
  if(_stormLCTab!=='archived'&&_stormLCTab!=='deleted')_stormLCTab='archived';
  const liveTxt=c.live?`<span class="lc-pill lc-live">● ${c.live} Live</span> active system${c.live===1?'':'s'}`:'<span style="color:var(--text-muted)">No active systems</span>';
  let html=`<div class="lc-live-link" onclick="stormLCGoLive()"><span>${liveTxt}</span><span class="lc-live-go">Weather tab ↗</span></div>`;
  const sub=(t,label,n,active)=>`<button class="notif-subtab${active?' active':''}" onclick="setStormLCTab('${t}')">${label}<span class="notif-subcount">${n}</span></button>`;
  html+=`<div class="notif-subtabs">${sub('archived','🗄 Archived',c.arch,_stormLCTab==='archived')}${sub('deleted','🗑 Trash',c.del,_stormLCTab==='deleted')}</div>`;
  const lc=(typeof _loadStormLC==='function')?_loadStormLC():{};
  const items=Object.keys(lc).map(id=>lc[id]).filter(e=>e.state===_stormLCTab)
    .sort((a,b)=>(b.deletedAt||b.archivedAt||b.updatedAt||0)-(a.deletedAt||a.archivedAt||a.updatedAt||0));
  if(!items.length){
    const empty={
      archived:'🗄️ Nothing archived.<br>Hurricanes whose feed repeats unchanged for 12 h land here automatically — or archive one from its card on the Weather tab.',
      deleted:'🗑 Trash is empty.<br>Deleted hurricanes clear themselves after 1 hour.'
    }[_stormLCTab];
    return html+`<div style="text-align:center;color:var(--text-muted);padding:34px 20px;font-size:0.85em;line-height:1.6">${empty}</div>`;
  }
  return html+items.map(_stormLCItemHtml).join('');
}
// Hand off to the live view: close the bell, switch to Weather, scroll to the
// Tropical Cyclones section.
function stormLCGoLive(){
  toggleNotifPanel(false);
  if(typeof switchPage==='function')switchPage('weather');
  setTimeout(()=>{const el=document.getElementById('wx-tropical-section');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},350);
}
function _stormLCItemHtml(e){
  const s=e.snap||{};
  const name=escHtml((((s.type?s.type+' ':'')+(s.name||'Storm'))).trim());
  const bits=[];
  if(s.maxWind!=null)bits.push(s.maxWind+' mph');
  if(s.minPressure!=null)bits.push(s.minPressure+' mb');
  const detail=bits.length?' <span style="color:var(--text-muted);font-size:0.85em">'+escHtml(bits.join(' · '))+'</span>':'';
  const mapBtn=(s.lat!=null&&s.lon!=null)?`<button class="lc-map-btn" onclick="stormLCShowOnMap('${e.id}')">📍 Map</button>`:'';
  let pill,foot,actions;
  if(e.state==='archived'){
    pill='<span class="lc-pill lc-arch">🗄 Archived</span>';
    const why=e.reason==='stale'?' · stale feed':e.reason==='ended'?' · dissipated (final advisory)':'';
    foot='Archived '+_notifRelTime(e.archivedAt||e.updatedAt||Date.now())+why;
    actions=mapBtn+`<button onclick="stormLCRestore('${e.id}')">↩ Live</button><button onclick="stormLCDelete('${e.id}')">🗑 Delete</button>`;
  }else{
    pill='<span class="lc-pill lc-del">🗑 Trash</span>';
    const ttl=(typeof _STORM_DELETE_TTL==='number')?_STORM_DELETE_TTL:3600000;
    const mins=Math.max(0,Math.ceil((ttl-(Date.now()-(e.deletedAt||0)))/60000));
    foot='Auto-deletes in ~'+mins+'m';
    actions=mapBtn+`<button onclick="stormLCArchive('${e.id}')">🗄 Archive instead</button>`;
  }
  return `<div class="notif-item">
      <div class="notif-item-msg"><span style="font-weight:700">${name}</span>${detail} ${pill}</div>
      <div class="notif-item-foot">
        <span class="notif-item-time">${foot}</span>
        <span class="notif-item-actions">${actions}</span>
      </div>
    </div>`;
}
function deleteNotif(id){_saveNotifLog(_loadNotifLog().filter(n=>n.id!==id));_renderNotifPanel();_updateNotifBadge();}
function clearAllNotifs(){_saveNotifLog([]);_renderNotifPanel();_updateNotifBadge();}
function shareNotif(id){
  const n=_loadNotifLog().find(x=>x.id===id);if(!n)return;
  const text=n.msg+'\n\n— via StormTracker';
  if(navigator.share){navigator.share({text}).catch(()=>{});}
  else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(()=>toast('📋 Copied to clipboard')).catch(()=>toast(n.msg,6000));}
  else toast(n.msg,6000);
}
function showSkel(el,n){el.innerHTML=Array.from({length:n},()=>`<div class="skeleton skel-line" style="width:${60+Math.random()*40}%"></div>`).join('')}
// degToDir moved to radar-shared.js (loaded first; global).

function cToF(c){return(c*9/5+32).toFixed(1)}
function calcFeelsLike(tc,wKmh,rh){
  const tf=tc*9/5+32;const wMph=(wKmh||0)*0.621371;
  if(tf<=50&&wMph>3){const wc=35.74+0.6215*tf-35.75*Math.pow(wMph,0.16)+0.4275*tf*Math.pow(wMph,0.16);return(wc-32)*5/9}
  if(tf>=80&&rh!=null){const hi=-42.379+2.04901523*tf+10.14333127*rh-0.22475541*tf*rh-0.00683783*tf*tf-0.05481717*rh*rh+0.00122874*tf*tf*rh+0.00085282*tf*rh*rh-0.00000199*tf*tf*rh*rh;return(hi-32)*5/9}
  return tc;
}
function fmtTemp(c){return S.tempUnit===0?(cToF(c)+' °F'):(c.toFixed(1)+' °C')}
function fmtTempShort(c){return S.tempUnit===0?(cToF(c)+'°'):(c.toFixed(1)+'°')}
function fmtTempDiff(c){return S.tempUnit===0?((c*9/5).toFixed(1)+' °F'):(c.toFixed(1)+' °C')}
function fmtAlt(ft){return S.tempUnit===0?(Math.round(ft).toLocaleString()+' ft'):(Math.round(ft*0.3048).toLocaleString()+' m')}
function fmtAltVal(ft){return S.tempUnit===0?Math.round(ft):Math.round(ft*0.3048)}
function fmtAltUnit(){return S.tempUnit===0?'ft':'m'}

function calcCloudBase(spreadC){return spreadC*400}
function getObserverElevM(){
  if(S._gpsAltitude!=null)return S._gpsAltitude;
  if(S._terrainData&&S._terrainData.userElev!=null)return S._terrainData.userElev;
  if(S.station&&S.station.elev!=null)return S.station.elev;
  return 0;
}
function getMetarCeilingFt(s){
  if(!s||!s.clouds||!s.clouds.length)return null;
  let lowest=null;
  for(const c of s.clouds){
    const amt=(c.amount||c.cover||'').toUpperCase();
    if(amt!=='BKN'&&amt!=='OVC'&&amt!=='VV')continue;
    let baseFt=null;
    if(c.base!=null&&typeof c.base==='object'&&c.base.value!=null)baseFt=Math.round(c.base.value*3.281);
    else if(typeof c.base==='number')baseFt=Math.round(c.base*3.281);
    if(baseFt!=null&&(lowest===null||baseFt<lowest))lowest=baseFt;
  }
  return lowest;
}
function adjustCloudBaseForUser(baseFtAglStation){
  const stationElevM=S.station&&S.station.elev!=null?S.station.elev:null;
  const userElevM=getObserverElevM();
  if(stationElevM==null)return baseFtAglStation;
  const diffFt=(stationElevM-userElevM)*3.281;
  return baseFtAglStation+diffFt;
}
function calcPressureAlt(elevFt,altInHg){return(29.92-altInHg)*1000+elevFt}
function calcDensityAlt(elevFt,altInHg,tempC){
  const pa=calcPressureAlt(elevFt,altInHg);
  const isaTemp=15-((pa/1000)*1.98);
  const dev=tempC-isaTemp;
  return pa+(120*dev);
}
function getSpreadLabel(spreadC){
  if(spreadC<=2)return'Fog/mist likely';
  if(spreadC<=4)return'High humidity, fog possible';
  if(spreadC<=8)return'Moderate humidity';
  return'Dry air, low fog risk';
}
function getFogRisk(spreadC,windKt,isDaytime,cloudPct){
  if(spreadC>8)return{level:'Unlikely',color:'var(--accent-green)',desc:'Spread too large for fog formation'};
  let score=0;
  let fogType='';
  if(spreadC<=2){score+=4;fogType='saturation'}
  else if(spreadC<=4){score+=2;fogType='high moisture'}
  if(!isDaytime){score+=2;if(cloudPct!=null&&cloudPct<30){score+=1;fogType=fogType?fogType+'/radiation':'radiation'}}
  if(windKt!=null){
    if(windKt<5){score+=1;if(!isDaytime&&cloudPct!=null&&cloudPct<30)fogType='radiation'}
    else if(windKt<=15){score+=1;fogType=fogType?fogType+'/advection':'advection'}
    else{score-=2;fogType=''}
  }
  if(score>=5)return{level:'High',color:'var(--accent-red)',desc:fogType?`${fogType.charAt(0).toUpperCase()+fogType.slice(1)} fog likely`:'Fog likely'};
  if(score>=3)return{level:'Moderate',color:'var(--accent-orange)',desc:fogType?`${fogType.charAt(0).toUpperCase()+fogType.slice(1)} fog possible`:'Fog possible'};
  if(score>=1)return{level:'Low',color:'var(--accent-yellow)',desc:'Low fog risk'};
  return{level:'Unlikely',color:'var(--accent-green)',desc:'Fog unlikely'};
}
function getStabilityLabel(spreadC,humidity,tempC){
  let score=0;
  if(tempC>25)score+=2;else if(tempC>15)score+=1;
  if(humidity>70)score+=2;else if(humidity>50)score+=1;
  if(spreadC<=4)score+=2;else if(spreadC<=8)score+=1;
  if(score>=5)return{label:'Unstable',color:'var(--accent-red)',desc:'Warm, moist air — convection likely'};
  if(score>=3)return{label:'Cond. Unstable',color:'var(--accent-orange)',desc:'Conditionally unstable — storms possible with lifting'};
  return{label:'Stable',color:'var(--accent-green)',desc:'Cool/dry air — convection unlikely'};
}
function detectInversion(spreadC,windKt,isDaytime,cloudPct){
  if(spreadC<=2&&(windKt==null||windKt<5)&&!isDaytime&&(cloudPct==null||cloudPct<25)){
    return{detected:true,text:'Possible surface inversion — fog/haze/trapped pollutants likely'};
  }
  return{detected:false,text:''};
}
function getFlightCatBadge(visSM,station){
  let effCeil=99999;
  if(station.clouds&&station.clouds.length){
    for(const c of station.clouds){
      const amt=(c.amount||c.cover||'').toUpperCase();
      const baseFt=(c.base!=null&&typeof c.base==='object'&&c.base.value!=null)?c.base.value*3.281:(typeof c.base==='number'?c.base:null);
      if((amt==='BKN'||amt==='OVC'||amt==='VV')&&baseFt!=null){effCeil=Math.min(effCeil,baseFt);break}
    }
  }
  const ceilLim=effCeil<99999;
  const visLim=visSM!=null;
  if((visLim&&visSM<1)||effCeil<500){
    const r=[];if(effCeil<500)r.push('Ceiling '+fmtAlt(effCeil));if(visLim&&visSM<1)r.push('Vis '+fmtVis(visSM));
    return{cat:'LIFR',reason:r.join(', ')||'Low IFR conditions'};
  }
  if((visLim&&visSM<3)||effCeil<1000){
    const r=[];if(effCeil<1000)r.push('Ceiling '+fmtAlt(effCeil));if(visLim&&visSM<3)r.push('Vis '+fmtVis(visSM));
    return{cat:'IFR',reason:r.join(', ')||'IFR conditions'};
  }
  if((visLim&&visSM<=5)||effCeil<=3000){
    const r=[];if(ceilLim&&effCeil<=3000)r.push('Ceiling '+fmtAlt(effCeil));if(visLim&&visSM<=5)r.push('Vis '+fmtVis(visSM));
    return{cat:'MVFR',reason:r.join(', ')||'Marginal VFR'};
  }
  return{cat:'VFR',reason:ceilLim?'Ceiling '+fmtAlt(effCeil):'Clear'};
}
function _stationCloudPct(station){
  if(!station||!station.clouds||!station.clouds.length)return null;
  let maxPct=0;
  for(const c of station.clouds){
    const amt=(c.amount||c.cover||'').toUpperCase();
    if(amt==='OVC'||amt==='VV')maxPct=Math.max(maxPct,100);
    else if(amt==='BKN')maxPct=Math.max(maxPct,75);
    else if(amt==='SCT')maxPct=Math.max(maxPct,50);
    else if(amt==='FEW')maxPct=Math.max(maxPct,25);
  }
  return maxPct;
}
// v8.67: where today sits in the daily lists. The forecast is asked for with 2 past
// days, so entry 0 is the day before yesterday (the ticker gave Dec 23's high of 75 as
// "today's" on a 31 °F Christmas morning). -1 when today is not in the list.
function dailyTodayIdx(d){
  if(!d||!Array.isArray(d.time))return -1;
  const n=new Date();
  return d.time.indexOf(n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0'));
}
function _isDaytimeNow(){
  const f=S.forecast;
  if(f&&f.current&&f.current.is_day!=null)return f.current.is_day===1;
  const _di=f?dailyTodayIdx(f.daily):-1;
  if(_di>=0&&f.daily.sunrise&&f.daily.sunset){
    const now=Date.now();
    const sr=new Date(f.daily.sunrise[_di]).getTime();
    const ss=new Date(f.daily.sunset[_di]).getTime();
    return now>=sr&&now<=ss;
  }
  const h=new Date().getHours();
  return h>=6&&h<20;
}

function kmhTo(kmh,unit){
  if(unit===0) return (kmh/1.609).toFixed(1);
  if(unit===1) return (kmh/1.852).toFixed(1);
  if(unit===2) return kmh.toFixed(1);
  return (kmh/3.6).toFixed(1);
}
function fmtWind(kmh){return kmhTo(kmh,S.windUnit)+' '+WIND_UNITS[S.windUnit]}
function ktsTo(kts,unit){
  if(unit===0) return (kts*1.151).toFixed(0);
  if(unit===1) return kts.toFixed(0);
  if(unit===2) return (kts*1.852).toFixed(0);
  return (kts*0.5144).toFixed(1);
}
function fmtWindKts(kts){return ktsTo(kts,S.windUnit)+' '+WIND_UNITS[S.windUnit]}
const _BFT_KMH=[1,6,12,20,29,39,50,62,75,89,103,118,1000];
const _BFT_NAME=['Calm','Light Air','Light Breeze','Gentle Breeze','Mod Breeze','Fresh Breeze','Strong Breeze','Near Gale','Gale','Strong Gale','Storm','Violent Storm','Hurricane'];
const _BFT_CLR=['#88ccff','#66ddaa','#44cc88','#33bb66','#aadd44','#ddcc33','#ffaa22','#ff7722','#ff4444','#dd2222','#bb1155','#991177','#770099'];
function beaufortFromKmh(kmh){for(let i=0;i<_BFT_KMH.length;i++){if(kmh<_BFT_KMH[i])return i}return 12}
function _beaufortBar(kmh){
  const bf=beaufortFromKmh(kmh);
  let bars='';
  for(let i=0;i<=12;i++){
    const fill=i<=bf?_BFT_CLR[i]:'rgba(255,255,255,0.08)';
    bars+=`<div style="flex:1;height:4px;border-radius:2px;background:${fill}"></div>`;
  }
  return`<div style="width:100%;margin-top:1px"><div style="display:flex;gap:1px;margin-bottom:1px">${bars}</div><div style="font-size:0.38em;color:${_BFT_CLR[bf]};font-weight:600;text-align:center;line-height:1">F${bf} ${_BFT_NAME[bf]}</div></div>`;
}


function fmtPres(mb){
  if(S.presUnit===0) return (mb*0.02953).toFixed(2)+' inHg';
  if(S.presUnit===1) return mb.toFixed(0)+' mb';
  if(S.presUnit===2) return (mb*0.75006).toFixed(0)+' mmHg';
  return (mb*0.1).toFixed(1)+' kPa';
}

function fmtVis(sm){
  if(S.visUnit===0) return sm.toFixed(1)+' mi';
  return (sm*1.609).toFixed(1)+' km';
}

function fmtPrecip(mm){
  if(S.precipUnit===0) return (mm/25.4).toFixed(2)+' in';
  if(S.precipUnit===1) return mm.toFixed(1)+' mm';
  return (mm/10).toFixed(2)+' cm';
}

function cycleUnit(key){
  const maxes={tempUnit:2,windUnit:4,presUnit:4,visUnit:2,precipUnit:3};
  S[key]=(S[key]+1)%maxes[key];
  try{localStorage.setItem('st_units',JSON.stringify({t:S.tempUnit,w:S.windUnit,p:S.presUnit,v:S.visUnit,pr:S.precipUnit}))}catch(e){}
  if(key==='windUnit'&&_windCurSim.spd>0&&S.activePage==='weather'){
    _windSweepAfterRender=true;
  }
  S._skipWindRestart=true;
  reRenderActive();
  S._skipWindRestart=false;
  if(typeof syncPushAlerts==='function')syncPushAlerts();
}

function saveUnits(){
  try{localStorage.setItem('st_units',JSON.stringify({t:S.tempUnit,w:S.windUnit,p:S.presUnit,v:S.visUnit,pr:S.precipUnit}))}catch(e){}
}
function loadUnits(){
  const mode=localStorage.getItem('st_unitMode');
  try{
    const u=JSON.parse(localStorage.getItem('st_units'));
    if(u!=null&&mode&&mode!=='auto'){S.tempUnit=u.t||0;S.windUnit=u.w||0;S.presUnit=u.p||0;S.visUnit=u.v||0;S.precipUnit=u.pr||0;return}
  }catch(e){console.warn('Unit prefs parse error:',e)}
  autoDetectUnits();
}
const IMPERIAL_CC=['US','LR','MM','PR','GU','VI','AS','MP','FM','MH','PW'];
function autoDetectUnits(){
  let cc='';
  try{
    const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';
    const tzCountry={'America/New_York':'US','America/Chicago':'US','America/Denver':'US','America/Los_Angeles':'US','America/Anchorage':'US','America/Phoenix':'US','Pacific/Honolulu':'US','America/Indianapolis':'US','America/Detroit':'US','America/Boise':'US','America/Juneau':'US','America/Adak':'US','Pacific/Guam':'GU','Pacific/Pago_Pago':'AS','Pacific/Palau':'PW','Pacific/Majuro':'MH','Pacific/Chuuk':'FM','Africa/Monrovia':'LR','Asia/Yangon':'MM'};
    cc=tzCountry[tz]||'';
    if(!cc&&tz.startsWith('America/')){
      const usZones=['New_York','Chicago','Denver','Los_Angeles','Anchorage','Phoenix','Honolulu','Indianapolis','Detroit','Boise','Juneau','Adak','Kentucky','North_Dakota','Menominee','Nome','Sitka','Yakutat','Metlakatla'];
      const city=tz.split('/').pop();
      if(usZones.includes(city))cc='US';
    }
    if(!cc){
      const loc=navigator.language||navigator.userLanguage||'';
      const parts=loc.split('-');
      if(parts.length>=2)cc=parts[parts.length-1].toUpperCase();
    }
  }catch(e){console.warn('Auto-detect units error:',e)}
  applyUnitsForCountry(cc);
  console.log('[Units] Auto-detected: '+(IMPERIAL_CC.includes(cc)?'Imperial':'Metric')+' ('+cc+')');
}
function applyUnitsForCountry(cc){
  const isImperial=IMPERIAL_CC.includes(cc);
  S.tempUnit=isImperial?0:1;
  S.windUnit=isImperial?0:2;
  S.presUnit=isImperial?0:1;
  S.visUnit=isImperial?0:1;
  S.precipUnit=isImperial?0:1;
  S.radarMetric=!isImperial;
  S._lastDetectedCC=cc;
}
function checkLocationUnits(countryCode){
  if(!countryCode)return;
  const cc=countryCode.toUpperCase();
  const mode=localStorage.getItem('st_unitMode')||'auto';
  if(mode!=='auto')return;
  const locIsImperial=IMPERIAL_CC.includes(cc);
  const curIsImperial=S.tempUnit===0;
  if(locIsImperial===curIsImperial)return;
  applyUnitsForCountry(cc);
  saveUnits();
  const miBtn=document.getElementById('radar-toggle-units');
  if(miBtn)miBtn.textContent=S.radarMetric?'KM':'MI';
  reRenderActive();
  toast('📐 Switched to '+(locIsImperial?'Imperial (°F, mph)':'Metric (°C, km/h)')+' for this region');
}
function applyUnitPreset(mode){
  localStorage.setItem('st_unitMode',mode);
  if(mode==='imperial'){applyUnitsForCountry('US');saveUnits()}
  else if(mode==='metric'){applyUnitsForCountry('BR');saveUnits()}
  else if(mode==='custom'){
    try{
      const saved=JSON.parse(localStorage.getItem('st_customUnits'));
      if(saved){S.tempUnit=saved.t;S.windUnit=saved.w;S.presUnit=saved.p;S.visUnit=saved.v;S.precipUnit=saved.pr;saveUnits()}
    }catch(e){}
  }
  else if(mode==='auto'){autoDetectUnits();saveUnits()}
  syncUnitSelects();
  reRenderActive();
  const miBtn=document.getElementById('radar-toggle-units');
  if(miBtn)miBtn.textContent=S.radarMetric?'KM':'MI';
}
function saveCustomUnits(){
  const obj={t:S.tempUnit,w:S.windUnit,p:S.presUnit,v:S.visUnit,pr:S.precipUnit};
  localStorage.setItem('st_customUnits',JSON.stringify(obj));
  localStorage.setItem('st_unitMode','custom');
  syncUnitSelects();
  toast('💾 Custom units saved');
}
function setIndividualUnit(key,val){
  S[key]=parseInt(val,10);
  saveUnits();
  const mode=localStorage.getItem('st_unitMode')||'auto';
  if(mode==='auto')localStorage.setItem('st_unitMode','custom');
  syncUnitSelects();
  reRenderActive();
  const miBtn=document.getElementById('radar-toggle-units');
  if(miBtn)miBtn.textContent=S.radarMetric?'KM':'MI';
}
function _ubtn(containerId,options,curVal,key){
  const c=document.getElementById(containerId);if(!c)return;
  c.innerHTML=options.map((o,i)=>{
    const active=i===curVal;
    return`<button onclick="setIndividualUnit('${key}',${i})" style="padding:3px 7px;font-size:0.68em;font-weight:${active?'700':'500'};border-radius:5px;cursor:pointer;border:1px solid ${active?'var(--accent-cyan)':'var(--border-subtle)'};background:${active?'rgba(0,229,255,0.15)':'rgba(255,255,255,0.04)'};color:${active?'var(--accent-cyan)':'var(--text-muted)'};transition:all 0.15s">${o}</button>`;
  }).join('');
}
function syncUnitSelects(){
  const mode=localStorage.getItem('st_unitMode')||'auto';
  document.querySelectorAll('.unit-preset-btn').forEach(b=>{
    const id=b.id.replace('up-','');
    const active=id===mode;
    b.style.background=active?'rgba(0,229,255,0.15)':'rgba(255,255,255,0.04)';
    b.style.borderColor=active?'var(--accent-cyan)':'var(--border-subtle)';
    b.style.color=active?'var(--accent-cyan)':'var(--text-muted)';
  });
  const desc=document.getElementById('unit-preset-desc');
  if(desc){
    const msgs={auto:'Auto mode switches units when you change location',imperial:'US standard: °F, mph, inHg, mi, in',metric:'International: °C, km/h, mb, km, mm',custom:'Your saved custom unit combination'};
    desc.textContent=msgs[mode]||'';
  }
  _ubtn('ubg-temp',['°F','°C'],S.tempUnit,'tempUnit');
  _ubtn('ubg-wind',['mph','kts','km/h','m/s'],S.windUnit,'windUnit');
  _ubtn('ubg-pres',['inHg','mb','mmHg','kPa'],S.presUnit,'presUnit');
  _ubtn('ubg-vis',['mi','km'],S.visUnit,'visUnit');
  _ubtn('ubg-precip',['in','mm','cm'],S.precipUnit,'precipUnit');
  const saveRow=document.getElementById('unit-save-row');
  if(saveRow)saveRow.style.display=(mode!=='auto')?'':'none';
}

function reRenderActive(){
  if(S.forecast) renderWeather(S.forecast);
  if(S.station) renderStation();
  renderStorms();
  if(S.map){const el=document.getElementById('radar-time');if(el)el.textContent=fmtClock(new Date())}
  if(_curLang!=='en')setTimeout(quickTranslate,300);
}

// haversine, bearingDeg and the master DBZ_SCALE palette moved to
// radar-shared.js (loaded first; globals). The color-override helpers below
// still mutate the shared DBZ_SCALE in place so every consumer picks up live.
// User color overrides for the palette (keyed by bin min dBZ, localStorage
// 'st_dbzColors'). Applied IN PLACE onto DBZ_SCALE.color so every consumer
// (radar tiles, sonar, storm cells, 3D, legend, AI tags) picks them up live.
const DBZ_DEFAULT_COLORS=DBZ_SCALE.map(e=>e.color);
function _loadDbzColors(){try{const o=JSON.parse(localStorage.getItem('st_dbzColors'));return(o&&typeof o==='object')?o:{}}catch(e){return{}}}
function applyDbzColorOverrides(){const o=_loadDbzColors();DBZ_SCALE.forEach((e,i)=>{const ov=o[e.min];e.color=(typeof ov==='string'&&/^#[0-9a-fA-F]{6}$/.test(ov))?ov:DBZ_DEFAULT_COLORS[i];});}
function setDbzColor(min,hex){const o=_loadDbzColors();if(typeof hex==='string'&&/^#[0-9a-fA-F]{6}$/.test(hex))o[min]=hex;else delete o[min];localStorage.setItem('st_dbzColors',JSON.stringify(o));applyDbzColorOverrides();}
function resetDbzColor(min){const o=_loadDbzColors();delete o[min];localStorage.setItem('st_dbzColors',JSON.stringify(o));applyDbzColorOverrides();}
function resetAllDbzColors(){localStorage.removeItem('st_dbzColors');applyDbzColorOverrides();}
function isDbzColorCustom(min){return typeof _loadDbzColors()[min]==='string';}
function dbzDefaultColor(min){const i=DBZ_SCALE.findIndex(e=>e.min===min);return i>=0?DBZ_DEFAULT_COLORS[i]:'#ffffff';}
applyDbzColorOverrides();
function _dbzEntry(dbz){for(let i=DBZ_SCALE.length-1;i>=0;i--){if(dbz>=DBZ_SCALE[i].min)return DBZ_SCALE[i]}return DBZ_SCALE[0]}
function stormCat(dbz){
  const e=_dbzEntry(dbz);
  const m=S.radarMetric;
  const rainMap={0:m?'trace':'trace',5:m?'<0.25 mm/hr':'<0.01 in/hr',15:m?'0.25 mm/hr':'0.01 in/hr',20:m?'0.6 mm/hr':'0.02 in/hr',25:m?'1.3 mm/hr':'0.05 in/hr',30:m?'2.7 mm/hr':'0.10 in/hr',35:m?'6.4 mm/hr':'0.25 in/hr',40:m?'1.1 cm/hr':'0.45 in/hr',45:m?'2.3 cm/hr':'0.92 in/hr',50:m?'3.8 cm/hr':'1.5 in/hr',55:m?'5 cm/hr':'2 in/hr',60:m?'10 cm/hr':'4 in/hr',65:m?'>20 cm/hr':'>8 in/hr'};
  return{label:e.label,cls:e.cls,color:e.color,rain:rainMap[e.min]||'trace'};
}
function dbzHex(dbz){return _dbzEntry(dbz).color}
function dbzColor(dbz){return _dbzEntry(dbz)}
const PERP_TIERS=[
  {key:'direct',     min:0,  max:3,  label:'DIRECT',     aiPhrase:'APPROACHING DIRECTLY', color:'#ef4444', emoji:'🔴'},
  {key:'near_direct',min:3,  max:6,  label:'NEAR DIRECT',aiPhrase:'NEAR DIRECT HIT',      color:'#f97316', emoji:'🟠'},
  {key:'near_miss',  min:6,  max:12, label:'NEAR MISS',  aiPhrase:'NEAR MISS',            color:'#eab308', emoji:'🟡'},
  {key:'miss',       min:12, max:24, label:'MISS',       aiPhrase:'GLANCING / MISS',      color:'#06b6d4', emoji:'🔵'},
  {key:'distant',    min:24, max:48, label:'DISTANT',    aiPhrase:'DISTANT, TRACKING',    color:'#a3a3a3', emoji:'⚪'},
  {key:'far',        min:48, max:60, label:'FAR',        aiPhrase:'FAR (60 mi+ edge)',    color:'#737373', emoji:'⚫'}
];
function perpTier(missMi){if(missMi==null||isNaN(missMi))return null;for(const t of PERP_TIERS)if(missMi>=t.min&&missMi<t.max)return t;return null}
// v6.30: THE single source of truth for the 5 cross-track (X-TRK) miss-distance
// tiers the whole app groups & labels storms by. The Storm Points accordion, the
// storm-card impact line, the notification text AND the scrolling ticker all read
// this one array, so they can never drift apart again (they used to each carry
// their own inline `miss<=1.5?'direct':...` copy). Keyed by perpMissMi — how far
// a cell's projected path passes from your exact location — with `max` as the
// upper bound (mi, inclusive; first match wins):
//   🎯 direct ≤1.5 · 🟠 nearby ≤6 · 🟡 near-miss ≤12 · 🔵 tracking ≤48 · ⚪ distant >48
// These names + bands match the ticker's breakdown ("near-miss 6-12 · tracking
// 12-48") on purpose. Semantic flags drive behavior so callers never branch on
// the key string: eta='live' → ticking countdown (aimed at you) · 'fixed' →
// possible arrival clock, no countdown · 'none' → too far/track-dependent for a
// clock. impact = the legacy high/medium/low bucket the Alerts tab renders.
const XTRK_TIERS=[
  {key:'direct',    label:'DIRECT',    plain:'Direct',    word:'Direct impact', emoji:'🎯', color:'#ef4444', max:XTRK_DIRECT_MI, eta:'live',  impact:'high'},
  {key:'nearby',    label:'NEARBY',    plain:'Nearby',    word:'Nearby pass',   emoji:'🟠', color:'#f97316', max:6,        eta:'fixed', impact:'medium'},
  {key:'near_miss', label:'NEAR-MISS', plain:'Near-Miss', word:'Near-miss',     emoji:'🟡', color:'#eab308', max:12,       eta:'none',  impact:'low'},
  {key:'tracking',  label:'TRACKING',  plain:'Tracking',  word:'Tracking',      emoji:'🔵', color:'#3b82f6', max:48,       eta:'none',  impact:'low'},
  {key:'distant',   label:'DISTANT',   plain:'Distant',   word:'Distant',       emoji:'⚪', color:'#94a3b8', max:Infinity, eta:'none',  impact:'none'}
];
function xtrkTier(missMi){if(missMi==null||isNaN(missMi))return null;for(const t of XTRK_TIERS)if(missMi<=t.max)return t;return XTRK_TIERS[XTRK_TIERS.length-1];}
function xtrkTierByKey(k){for(const t of XTRK_TIERS)if(t.key===k)return t;return null;}
const STORM_CLASS={
  direct:     {key:'direct',     short:'Direct',      label:'Direct Hit',  aiPhrase:'APPROACHING DIRECTLY', color:'#ef4444', opacity:0.85, badge:'🔴 DIRECT',      coneMin:0.85, showPct:true},
  near_direct:{key:'near_direct',short:'Near Direct', label:'Near Direct', aiPhrase:'NEAR DIRECT HIT',      color:'#f97316', opacity:0.85, badge:'🟠 NEAR DIRECT', coneMin:0.65, showPct:true},
  near_miss:  {key:'near_miss',  short:'Near Miss',   label:'Near Miss',   aiPhrase:'NEAR MISS',            color:'#eab308', opacity:0.80, badge:'🟡 NEAR MISS',   coneMin:0.45, showPct:true},
  miss:       {key:'miss',       short:'Miss',        label:'Glancing/Miss',aiPhrase:'GLANCING MISS',       color:'#06b6d4', opacity:0.70, badge:'🔵 MISS',        coneMin:null, showPct:true},
  distant:    {key:'distant',    short:'Distant',     label:'Distant',     aiPhrase:'DISTANT, TRACKING',    color:'#a3a3a3', opacity:0.55, badge:'⚪ DISTANT',     coneMin:null, showPct:true},
  far:        {key:'far',        short:'Far',         label:'Far',         aiPhrase:'FAR EDGE',             color:'#737373', opacity:0.45, badge:'⚫ FAR',         coneMin:null, showPct:false},
  nearby:     {key:'nearby',     short:'Nearby',      label:'Nearby',      aiPhrase:'NEARBY',               color:'#06b6d4', opacity:0.75, badge:'🔵 NEARBY',      coneMin:null, showPct:true},
  passing:    {key:'passing',    short:'Passing',     label:'Passing By',  aiPhrase:'PASSING TO YOUR',      color:'#eab308', opacity:0.85, badge:'🟡 PASSING',     coneMin:null, showPct:false},
  moving_away:{key:'moving_away',short:'Moving Away', label:'Moving Away', aiPhrase:'MOVING AWAY',          color:'#22c55e', opacity:0.4,  badge:'🟢 MOVING AWAY', coneMin:null, showPct:false},
  unknown:    {key:'unknown',    short:'',            label:'Unknown',     aiPhrase:'motion unknown',       color:'#888888', opacity:0.4,  badge:'',               coneMin:null, showPct:false}
};
const INBOUND_TIER_KEYS=['direct','near_direct','near_miss','miss','distant','far'];
const APPROACHING_TIER_KEYS=['direct','near_direct'];
// v4.65: single shared minimum-dBZ floor, set to MATCH the Storms tab's
// long-standing detection floor (15 dBZ). The Storms tab is the source of
// truth for "what counts as a cell"; this constant feeds the radar scan
// floor (storms.js) and the Rain Clock (weather.js) so the Rain Clock agrees
// with the cards instead of using a stricter, separate cutoff. (Earlier
// v4.63/v4.64 set this to 20 and pushed the cards up to match the Rain Clock,
// which hid inbound cards — reverted here.)
// v6.56: STORM_MIN_DBZ is now DECLARED in radar-shared.js (loads first) so the
// scanner reads the identical value — its copy had drifted to 15. Still 25.
if(typeof window!=='undefined'){window.STORM_MIN_DBZ=STORM_MIN_DBZ}
// v5.85: user-configurable RAIN FLOOR — the single "what counts as rain" number
// for the rain DISPLAYS (Rain Clock radar + forecast rings, nearest-precipitation
// readout). Default = STORM_MIN_DBZ (25 dBZ ≈ 0.05 in/hr). Lower it to surface
// light drizzle on the dial; raise it to hide it. SEPARATE from the storm
// push-alert 'Min strength' (getConeMinDbz, 40 dBZ) — that governs what triggers
// alerts, this governs what shows as rain. Clamped 5–40 dBZ.
function getRainFloorDbz(){
  let f=STORM_MIN_DBZ;
  try{const v=parseInt(localStorage.getItem('st_rainFloorDbz'),10);if(isFinite(v)&&v>=5&&v<=40)f=v;}catch(e){}
  // v8.25: falling snow is weak on radar — count it from 15 dBZ (ptype.js)
  try{if(typeof snowFloorDbz==='function'){const sf=snowFloorDbz();if(sf!=null&&sf<f)f=sf}}catch(e){}
  return f;
}
if(typeof window!=='undefined'){window.getRainFloorDbz=getRainFloorDbz}
// v5.33: the storm-track cone floor, the in-app Storm Cell Alerts "Intensity"
// gate, and the Background Storm Alerts push threshold are ONE SHARED NUMBER —
// stored in st_stormThresholds.stormDbz.val and edited from the single control
// at Settings → 📡 Background Storm Alerts → Min strength. The floor gates BOTH
// the "you are in N cones" count (storms.js) and the cones drawn on the map
// (radar.js). Default 40; the control offers 20-60 in 5 dBZ steps. We read the
// value regardless of whether the in-app notification toggle itself is on,
// since the cone floor is a display gate.
const CONE_MIN_DBZ_DEFAULT=40;
// v6.57 (QW1): ONE memoized NWS /points lookup. Boot previously fired 4-6
// IDENTICAL fetches of api.weather.gov/points/<lat>,<lon> from five call
// sites (current conditions, forecast, QPF, AFD office, station lookup).
// 1-h TTL per rounded location + in-flight dedupe so concurrent callers
// share a single request. Returns the .properties object or throws.
let _nwsPtCache={key:'',ts:0,props:null,inflight:null};
async function getNwsPointProps(timeoutMs){
  const key=S.lat.toFixed(4)+','+S.lon.toFixed(4);
  const now=Date.now();
  if(_nwsPtCache.key===key&&_nwsPtCache.props&&(now-_nwsPtCache.ts)<3600000)return _nwsPtCache.props;
  if(_nwsPtCache.key===key&&_nwsPtCache.inflight)return _nwsPtCache.inflight;
  const hdr=(typeof NWS_HDR!=='undefined')?NWS_HDR:{headers:{'User-Agent':'StormTracker/1.50'}};
  const p=(async()=>{
    const r=await fetch('https://api.weather.gov/points/'+key,{...hdr,signal:AbortSignal.timeout(timeoutMs||6000)});
    if(!r.ok)throw new Error('points '+r.status);
    const j=await r.json();
    _nwsPtCache={key,ts:Date.now(),props:j.properties||{},inflight:null};
    return _nwsPtCache.props;
  })();
  _nwsPtCache={key,ts:0,props:null,inflight:p};
  try{return await p}catch(e){if(_nwsPtCache.inflight===p)_nwsPtCache={key:'',ts:0,props:null,inflight:null};throw e}
}
if(typeof window!=='undefined'){window.getNwsPointProps=getNwsPointProps}
function getConeMinDbz(){
  try{
    const s=localStorage.getItem('st_stormThresholds');
    if(s){const o=JSON.parse(s);if(o&&o.stormDbz&&o.stormDbz.val!=null){let v=parseFloat(o.stormDbz.val);if(!isNaN(v)){if(v<20)v=20;if(v>60)v=60;return v;}}}
  }catch(e){}
  return CONE_MIN_DBZ_DEFAULT;
}
if(typeof window!=='undefined'){window.getConeMinDbz=getConeMinDbz}
function isInboundTier(k){return INBOUND_TIER_KEYS.indexOf(k)>=0}
function isApproachingTier(k){return APPROACHING_TIER_KEYS.indexOf(k)>=0}
function bumpStormScanId(){if(!S._stormScanId)S._stormScanId=0;S._stormScanId++;return S._stormScanId}
if(typeof window!=='undefined'){window.bumpStormScanId=bumpStormScanId}
function stormClass(key){return STORM_CLASS[key]||STORM_CLASS.unknown}
if(typeof window!=='undefined'){window.PERP_TIERS=PERP_TIERS;window.perpTier=perpTier;window.STORM_CLASS=STORM_CLASS;window.stormClass=stormClass;window.INBOUND_TIER_KEYS=INBOUND_TIER_KEYS;window.APPROACHING_TIER_KEYS=APPROACHING_TIER_KEYS;window.isInboundTier=isInboundTier;window.isApproachingTier=isApproachingTier;window.XTRK_TIERS=XTRK_TIERS;window.xtrkTier=xtrkTier;window.xtrkTierByKey=xtrkTierByKey}
function fmtStormDist(mi){return S.radarMetric?(mi*1.60934).toFixed(1)+' km':mi.toFixed(1)+' mi'}
function fmtCountdown(totalSec){
  if(totalSec<=0)return'NOW';
  const h=Math.floor(totalSec/3600),m=Math.floor((totalSec%3600)/60),s=totalSec%60;
  if(h>0)return h+'h:'+String(m).padStart(2,'0')+'m:'+String(s).padStart(2,'0')+'s';
  return m+'m:'+String(s).padStart(2,'0')+'s';
}
function fmtArrivalTime(etaMin){
  return fmtClockShort(new Date(Date.now()+etaMin*60000));
}
function formatStormEta(etaMin){
  if(etaMin==null||etaMin<=0)return'NOW';
  const totalSec=Math.round(etaMin*60);
  const h=Math.floor(totalSec/3600),m=Math.floor((totalSec%3600)/60),s=totalSec%60;
  if(h>0)return _pad2(h)+'h:'+_pad2(m)+'m';
  return _pad2(m)+'m:'+_pad2(s)+'s';
}
function stormKey(s){return s.lat.toFixed(3)+','+s.lng.toFixed(3)}
function autoScanInterval(){
  const n=S.storms.length;
  if(n>=4)return 10*60*1000;
  if(n>=1)return 15*60*1000;
  return 30*60*1000;
}
function scheduleAutoScan(){
  if(S.autoScanTimer)clearTimeout(S.autoScanTimer);
  const interval=autoScanInterval();
  const elapsed=Date.now()-S.lastScanMs;
  const wait=Math.max(0,interval-elapsed);
  S.autoScanTimer=setTimeout(()=>{
    if(S.lat!=null){
      if(S._lastScanWasHiRes&&S.map)scanRadarHiRes(S.map,true);
      else scanRadarForStorms();
      updateAutoScanUI();
    }
  },wait);
  updateAutoScanUI();
}
function updateAutoScanUI(){
  const el=document.getElementById('auto-scan-status');
  if(!el)return;
  const interval=autoScanInterval();
  const n=S.storms.length;
  const mins=Math.round(interval/60000);
  el.textContent=n?`Auto-scan: ${mins}m (${n} storm${n>1?'s':''})`:`Auto-scan: ${mins}m`;
}
function startEtaCountdowns(){
  if(S.etaTimer)clearInterval(S.etaTimer);
  S.etaTimer=setInterval(()=>{
    const now=Date.now();
    let expiredKeys=[];
    document.querySelectorAll('[data-eta-sec]').forEach(el=>{
      const target=parseInt(el.getAttribute('data-eta-sec'));
      const key=el.getAttribute('data-storm-key');
      const remain=Math.max(0,Math.round((target-now)/1000));
      if(remain<=0){
        if(key)expiredKeys.push(key);
      }else{
        el.textContent=fmtCountdown(remain);
      }
    });
    if(expiredKeys.length&&!S._etaRescanInProgress){
      const sinceLastScan=now-S.lastScanMs;
      if(sinceLastScan<30000){
        expiredKeys.forEach(k=>{delete S._stormETAs[k]});
        S.storms=S.storms.filter(s=>!expiredKeys.includes(stormKey(s)));if(typeof bumpStormScanId==='function')bumpStormScanId();
        computeTopStorms();
        renderStorms();updateStormBadges();
        if(S.map)plotStormMarkers(S.map);
        return;
      }
      expiredKeys.forEach(k=>{delete S._stormETAs[k]});
      S.storms=S.storms.filter(s=>!expiredKeys.includes(stormKey(s)));
      computeTopStorms();
      renderStorms();updateStormBadges();
      if(S.map)plotStormMarkers(S.map);
      S._etaRescanInProgress=true;
      const doScan=async()=>{
        if(S.lat!=null){
          if(S._lastScanWasHiRes&&S.map)await scanRadarHiRes(S.map,true);
          else await scanRadarForStorms();
        }
        S._etaRescanInProgress=false;
      };
      doScan();
    }
    document.querySelectorAll('.popup-countdown').forEach(el=>{
      const target=parseInt(el.getAttribute('data-target'));
      const remain=Math.max(0,Math.round((target-now)/1000));
      el.textContent=fmtCountdown(remain);
    });
    document.querySelectorAll('.tier-eta-cd').forEach(el=>{
      const target=parseInt(el.getAttribute('data-tier-target'));
      if(!target||isNaN(target))return;
      const remain=Math.max(0,Math.round((target-now)/1000));
      const cd=fmtCountdown(remain);
      const arr=fmtClockShort(new Date(target));
      el.innerHTML='<b>'+cd+'</b> ('+arr+')';
    });
    document.querySelectorAll('[data-dist-mi]').forEach(el=>{
      const closSpd=parseFloat(el.getAttribute('data-closing-mph')||'0');
      const targetMs=parseInt(el.getAttribute('data-target-ms')||'0');
      if(!closSpd||!targetMs)return;
      const remainHrs=Math.max(0,(targetMs-now)/3600000);
      const curDist=remainHrs*closSpd;
      el.textContent=S.radarMetric?(curDist*1.60934).toFixed(2)+' km':curDist.toFixed(2)+' mi';
    });
  },1000);
}
function toggleStormUnits(){
  S.radarMetric=!S.radarMetric;
  const btn=document.getElementById('radar-toggle-units');
  if(btn)btn.textContent=S.radarMetric?'KM':'MI';
  renderStorms();
  if(S.map)plotStormMarkers(S.map);
}
function calcDewC(tc,rh){const a=17.27,b=237.7,g=(a*tc)/(b+tc)+Math.log(Math.min(100,rh)/100);return Math.min(tc,(b*g)/(a-g))}

// pixelToDbz, NEXRAD_PAL / nexradToDbz and RV_UB / rvToDbz moved to
// radar-shared.js (loaded first; globals) so the browser app and the Node
// scanner decode radar pixels from one shared source.

// ==========================================
// NAVIGATION
// ==========================================
function _isDesktop(){return window.innerWidth>=1024}

const tsLayout = document.documentElement.dataset.layout === 'ts';
const layoutPicker = document.getElementById('interface-layout');
layoutPicker.value = tsLayout ? 'ts' : 'html';
layoutPicker.addEventListener('change', () => {
  try {
    localStorage.setItem('st_interfaceLayout', layoutPicker.value);
  } catch (_) {
    layoutPicker.value = tsLayout ? 'ts' : 'html';
    toast('Unable to save this layout on this device.');
    return;
  }
  window.location.reload();
});

if (tsLayout) {
  const alertsPage = document.getElementById('page-alerts');
  const aiPage = document.createElement('section');
  aiPage.id = 'page-ai';
  aiPage.className = 'section-page';
  aiPage.setAttribute('aria-label', 'AI weather assistant');
  alertsPage.before(aiPage);
  const overlay = document.getElementById('ai-chat-overlay');
  const panel = overlay.firstElementChild;
  panel.classList.add('ts-assistant');
  aiPage.append(panel);
  panel.querySelector('.overlay-close-btn').remove();

  const nav = document.querySelector('.bottom-nav');
  const aiTab = nav.querySelector('#nav-ai') || document.createElement('button');
  aiTab.id = 'nav-ai';
  aiTab.className = 'nav-item';
  aiTab.dataset.page = 'ai';
  aiTab.setAttribute('aria-label', 'AI assistant');
  aiTab.innerHTML = '<span class="nav-icon">🤖</span><span class="nav-label">AI</span>';
  if (!aiTab.parentElement) nav.querySelector('[data-page="alerts"]').before(aiTab);
  const tabs = ['radar','weather','station','storms','ai','alerts'];
  const glyphs = ['📡','🌤️','🏠','🌩️','🤖','🚨'];
  tabs.forEach((page,i) => {
    const tab = nav.querySelector('[data-page="'+page+'"]');
    tab.dataset.glyph = glyphs[i];
    nav.append(tab);
  });
  nav.querySelector('[data-page="3d"]').remove();
  const locationCard = document.createElement('details');
  locationCard.className = 'ts-location';
  locationCard.innerHTML = '<summary><span>📍</span><span class="ts-place"><strong id="ts-place"></strong><small id="ts-radius"></small></span></summary><div class="ts-location-actions"></div>';
  document.querySelector('.container').prepend(locationCard);
  const actions = locationCard.lastElementChild;
  for (const [id,label] of [['btn-loc-open','Location'],['btn-travel','Travel'],['btn-notif','Notifications'],['btn-share','Share image']]) {
    const control = document.getElementById(id);
    control.append(document.createTextNode(' '+label));
    actions.append(control);
  }
  const status = document.querySelector('.header-status');
  actions.prepend(status);
  const title = document.querySelector('.header-center');
  title.insertAdjacentHTML('beforeend','<small>Real-Time Storm Detection</small>');
  const keys = document.createElement('button');
  keys.className = 'header-loc-btn';
  keys.textContent = '🔑';
  keys.setAttribute('aria-label','AI provider settings');
  keys.onclick = () => {
    toggleSettingsPanel();
    document.getElementById('settings-ai-provider')?.scrollIntoView({block:'center'});
  };
  document.getElementById('btn-settings').before(keys);
  new MutationObserver(updateTsLocation).observe(status,{childList:true,subtree:true,characterData:true});
  updateTsLocation();
}

function updateTsLocation(){
  if(!tsLayout)return;
  const place=document.getElementById('ts-place');
  if(!place)return;
  if(S.locName&&typeof _renderLoc==='function')_renderLoc(place,'',S.locName);
  else place.textContent=S.locName || (Number.isFinite(S.lat)&&Number.isFinite(S.lon)?S.lat.toFixed(4)+', '+S.lon.toFixed(4):'Choose location');
  const range=Math.round(S.scanRadius*(S.radarMetric?1.60934:1))+(S.radarMetric?' km':' mi');
  const source=typeof radarSrcLabel==='function'?radarSrcLabel():S.radarSource;
  document.getElementById('ts-radius').textContent=range+' Detection Radius · '+source;
  const meta=document.getElementById('ts-radar-meta');
  if(meta)meta.textContent='Range: '+range+' · Radar source: '+source;
}
document.querySelectorAll('.nav-item').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const page=btn.dataset.page;
    switchPage(page);
  });
});

let _desktopInitDone=false;
function initDesktopMode(){
  if(_desktopInitDone||!S.lat)return;
  _desktopInitDone=true;
  document.querySelectorAll('.section-page').forEach(p=>p.classList.add('visible'));
  if(!S.map)initRadar();
  startSonarSweep();
  if(!S.station||S._stationLocKey!==S.lat+','+S.lon)fetchStation();
  renderStorms();
  setTimeout(()=>{
    if(S.map)S.map.invalidateSize();
    startSonarSweep();
  },500);
  setTimeout(()=>{if(S.map)S.map.invalidateSize()},1500);
  _initScrollSpy();
  _initDesktopSonarKeepAlive();
}

function _initDesktopSonarKeepAlive(){
  setInterval(()=>{
    if(!_isDesktop()||!S.lat)return;
    if(!_sonarAnimId&&document.getElementById('mini-sonar-canvas'))startSonarSweep();
  },2000);
}

function _initScrollSpy(){
  const pages=['weather','radar','storms','station','3d','alerts'];
  let _scrollSpyActive=true;
  const obs=new IntersectionObserver((entries)=>{
    if(!_isDesktop()||!_scrollSpyActive)return;
    let topId=null,topRatio=0;
    entries.forEach(e=>{
      if(e.isIntersecting&&e.intersectionRatio>topRatio){topRatio=e.intersectionRatio;topId=e.target.id.replace('page-','');}
    });
    if(topId)document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===topId));
  },{threshold:[0.1,0.3,0.5],rootMargin:'-60px 0px -30% 0px'});
  pages.forEach(p=>{const el=document.getElementById('page-'+p);if(el)obs.observe(el)});
}

// ==========================================
// LOCATION

function toggleLocOverlay(open){
  const el=document.getElementById('loc-overlay');
  if(open){
    if(typeof hideSuggestions==='function')hideSuggestions();
    el.classList.add('open');
    setTimeout(()=>{if(!(typeof _tripDraft!=='undefined'&&_tripDraft))document.getElementById('location-input').focus();if(typeof _syncClearBtn==='function')_syncClearBtn()},100);
    const tb=document.getElementById('travel-btn');
    if(S.travelMode){tb.textContent='⏹ Stop Travel Mode';tb.classList.add('active')}
    else{tb.textContent='🧭 Travel Mode — Follow GPS Live';tb.classList.remove('active')}
    const intRow=document.getElementById('gps-interval-row');
    if(intRow)intRow.style.display=S.travelMode?'block':'none';
    if(S.travelMode){const intSel=document.getElementById('gps-interval-sel');if(intSel)intSel.value=String(S.gpsInterval||5);}
    renderFavorites();
    if(typeof renderTrips==='function')renderTrips();
    const saveBtn=document.getElementById('fav-save-btn');
    if(saveBtn)saveBtn.style.display=S.lat?'':'none';
  }
  else{
    if(typeof hideSuggestions==='function')hideSuggestions();
    el.classList.remove('open');
  }
}
var _3dLoaded=false,_3dLoading=false;
function _activate3DSafe(){
  // activate3DView is async — exceptions surface as promise rejections, never
  // sync throws, so wrap in Promise.resolve().catch() (a bare try/catch is inert).
  try{
    Promise.resolve(activate3DView()).catch(function(e){
      console.error('[3D] activate error:',e);
      var le=document.getElementById('v3d-loading');if(le)le.style.display='none';
      var ee=document.getElementById('v3d-engine-error');if(ee)ee.style.display='flex';
    });
  }catch(e){console.error('[3D] activate error:',e)}
}
function _ensure3DLoaded(){
  // v5.40: NEVER wipe #view3d-container's innerHTML — it holds required markup
  // (v3d-loading spinner, v3d-empty-msg, v3d-engine-error, the whole HUD).
  // Toggle the existing overlays instead.
  if(_3dLoaded){if(typeof activate3DView==='function')_activate3DSafe();return;}
  if(_3dLoading)return;
  _3dLoading=true;
  // v5.42: size #page-3d BEFORE showing the spinner. On mobile the page has no
  // CSS height — resize3DPage() (in view3d.js, not loaded yet) normally sets it,
  // so without this the container collapses to 0px and the spinner is invisible
  // while the scripts download. Same formula as resize3DPage().
  var _pg=document.getElementById('page-3d');
  if(_pg&&!_pg.style.height){
    var _hdr=document.querySelector('.app-header');
    var _hdrH=_hdr?_hdr.offsetHeight:0;
    var _navH=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'))||60;
    _pg.style.height=(window.innerHeight-_hdrH-_navH)+'px';
  }
  var loadEl=document.getElementById('v3d-loading');
  if(loadEl)loadEl.style.display='flex';
  function _fail(src){
    console.error('[3D] failed to load:',src);
    _3dLoading=false;
    var le=document.getElementById('v3d-loading');if(le)le.style.display='none';
    var ee=document.getElementById('v3d-engine-error');if(ee)ee.style.display='flex';
  }
  function _ld(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;s.onerror=function(){_fail(src)};document.head.appendChild(s);}
  // Derive the cache-bust counter from our own script tag so it can't drift.
  var _vq='';
  try{var _cs=document.querySelector('script[src*="js/core.js"]');var _m=_cs&&_cs.src.match(/[?&]v=(\d+)/);if(_m)_vq='?v='+_m[1];}catch(e){}
  var CDN='https://cdn.jsdelivr.net/npm/three@0.128.0/';
  _ld(CDN+'build/three.min.js',function(){
    _ld(CDN+'examples/js/controls/OrbitControls.js',function(){
      _ld(CDN+'examples/js/utils/BufferGeometryUtils.js',function(){
        _ld('js/view3d.js'+_vq,function(){
          _3dLoaded=true;_3dLoading=false;
          var le=document.getElementById('v3d-loading');if(le)le.style.display='none';
          if(typeof activate3DView==='function')_activate3DSafe();
        });
      });
    });
  });
}
function switchPage(page){
  if(!tsLayout&&page==='ai'){toggleAIChat();return}
  if(tsLayout){
    updateTsLocation();
    document.documentElement.classList.toggle('ai-tab-open',page==='ai');
    if(page==='ai')_applyAIPanelMode();
  }
  S.activePage=page;if(typeof applyAppBg==='function')try{applyAppBg()}catch(e){}
  if(_isDesktop()){
    const target=document.getElementById('page-'+page);
    if(target)target.scrollIntoView({behavior:'smooth',block:'start'});
    document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
    S.activePage=page;
    if(page==='radar'&&S.lat&&S.map){
      setTimeout(()=>{S.map.invalidateSize();if(S._showZones&&S._rawScanPts.length)buildStormZones(S.map,S._rawScanPts);if(S._showPathArrows)buildPathArrows(S.map);if(typeof plotLightningStrikes==='function')plotLightningStrikes(S.map);if(typeof refreshLightningStrikes==="function")refreshLightningStrikes()},200);   // v6.57 (QW4): unforced on tab switch — the scan path refreshes anyway; force burns paid quota
    }
    if(page==='3d'){_ensure3DLoaded();}else{if(typeof deactivate3DView==='function')deactivate3DView();}
    if(_curLang!=='en'){setTimeout(()=>quickTranslate(),200);setTimeout(()=>quickTranslate(),800)}
    return;
  }
  document.querySelectorAll('.nav-item').forEach(b=>{b.classList.toggle('active',b.dataset.page===page)});
  document.querySelectorAll('.section-page').forEach(p=>{p.classList.toggle('visible',p.id==='page-'+page)});
  S.activePage=page;
  if(page==='radar'&&S.lat){
    if(S.map){setTimeout(()=>{S.map.invalidateSize();if(S._showZones&&S._rawScanPts.length)buildStormZones(S.map,S._rawScanPts);if(S._showPathArrows)buildPathArrows(S.map);if(typeof plotLightningStrikes==='function')plotLightningStrikes(S.map);if(typeof refreshLightningStrikes==="function")refreshLightningStrikes()},150);if(S._nextRefreshAt)startScanRefreshTimer()}   // v6.57 (QW4): lightning unforced on tab switch
    else{initRadar()}
  }
  if(page==='weather'){startSonarSweep();if(typeof refreshRainClock==='function')refreshRainClock(true)}else{stopSonarSweep()}
  if(page==='station'){const navBtn=document.getElementById('nav-station');if(!tsLayout&&navBtn&&navBtn.style.display==='none'){switchPage('weather');return}if(S.lat&&(!S.station||S._stationLocKey!==S.lat+','+S.lon))fetchStation()}
  if(page==='alerts'&&S.lat){fetchAlerts();fetchHazards()}
  if(page==='storms'&&S.lat)renderStorms();
  if(page==='3d'){_ensure3DLoaded();}else{if(typeof deactivate3DView==='function')deactivate3DView();}
  if(_curLang!=='en'){setTimeout(()=>quickTranslate(),200);setTimeout(()=>quickTranslate(),800)}
}
function updateStormBadges(){
  if(tsLayout)updateTsLocation();
  // v4.67: the pill mirrors the Storms-tab "inbound" cards (S._inboundShown,
  // the filtered+capped inbound set) so the header number matches the cards and
  // honors the user's active storm filter. Falls back to the unfiltered
  // top-storms list only before the Storms tab has rendered once.
  const _inboundArr=Array.isArray(S._inboundShown)?S._inboundShown:(S._topStorms||[]);
  // v8.45: the number is whole storms, not radar points. Rain with no storm in it shows without a number.
  const _sg=typeof sgInbound==='function'?sgInbound():null;
  const inbound=_sg?_sg.storms.length:_inboundArr.length,rainOnly=!!(_sg&&_sg.rain);
  const maxDbz=_sg&&_sg.storms.length?Math.max(..._sg.storms.map(g=>g.peak)):_inboundArr.length?Math.max(..._inboundArr.map(s=>s.dbz)):0;
  const sevIcon=maxDbz>=61?'‼️':maxDbz>=52?'🚨':maxDbz>=46?'⚠️':maxDbz>=41?'🟡':maxDbz>=20?'🟢':'🔵';
  const sevBg=maxDbz>0?dbzHex(maxDbz):'#6b7280';
  const hdr=document.getElementById('header-storm-count');
  const nav=document.getElementById('nav-storm-badge');
  if(hdr){
    hdr.textContent=inbound?`${sevIcon} ${inbound} inbound`:rainOnly?'🌧️ inbound':'🌪️ 0';
    hdr.style.background=inbound||rainOnly?sevBg:'#6b7280';
  }
  if(nav){
    nav.textContent=rainOnly?'🌧️':inbound.toString();
    nav.style.background=rainOnly?'transparent':inbound?sevBg:'#6b7280';
  }
  const navIcon=document.getElementById('nav-storms-icon');
  if(navIcon)navIcon.textContent=inbound>0?sevIcon:'🌪️';
  const hdrLightning=document.getElementById('header-lightning');
  if(hdrLightning)hdrLightning.className=inbound>0?'lightning-active':'';
}
// ═══ v6.91: BASEMAP PROVIDERS ═══════════════════════════════════════════════
// CARTO began requiring an API key on basemaps.cartocdn.com — unauthenticated
// tiles now come back stamped "API KEY REQUIRED" — and their docs say the
// raster basemaps are being retired outright. So the map background stops being
// one hard-coded URL pasted into three files and becomes a pluggable choice:
// Auto picks the best provider available and benches one that starts failing,
// or you pin a style by hand from the layers panel.
//
// Auto deliberately defaults to a KEYLESS provider. A watermarked CARTO tile is
// a 200 OK carrying a picture, not an HTTP error, so no amount of tile-error
// handling can detect it — the only robust answer is not to depend on a key we
// don't have. Esri's legacy tiled services need no key; they are also no longer
// updated and could be withdrawn, which is exactly what the fallback chain and
// the manual override are for.
const BASEMAPS={
  auto:{label:'Auto'},
  // v7.45: Esri's Canvas basemaps are PUBLISHED as LOD 0-16, but the cache is
  // regional — Pensacola was refusing a zoom it is supposed to serve, and the
  // refusal arrives as an image carrying the message rather than an HTTP error,
  // so the v7.44 back-off guard never sees it. Ask one level shallower and let
  // Leaflet upscale past it (which is the behaviour anyway above maxNative).
  dark:{label:'Dark',maxNative:15,
    tiles:['https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'],
    attrib:'Esri, HERE, Garmin, © OpenStreetMap contributors',
    licence:{name:'ODbL',url:'https://www.openstreetmap.org/copyright'}},
  terrain:{label:'Terrain',maxNative:15,
    tiles:['https://services.arcgisonline.com/ArcGIS/rest/services/Elevation/World_Hillshade/MapServer/tile/{z}/{y}/{x}',
           'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}'],
    attrib:'Esri, USGS, NOAA, © OpenStreetMap contributors',
    licence:{name:'ODbL',url:'https://www.openstreetmap.org/copyright'}},
  satellite:{label:'Satellite',maxNative:17,
    tiles:['https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
           'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'],
    attrib:'Esri, Maxar, Earthstar Geographics'},
  stadia:{label:'Stadia',maxNative:20,keyStore:'st_stadiaKey',keyOptional:true,
    tiles:['https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png'],
    attrib:'© Stadia Maps, © OpenMapTiles, © OpenStreetMap contributors',
    licence:{name:'ODbL',url:'https://www.openstreetmap.org/copyright'}},
  carto:{label:'CARTO',maxNative:19,keyStore:'st_cartoKey',
    tiles:['https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'],
    attrib:'© CARTO, © OpenStreetMap contributors',
    licence:{name:'ODbL',url:'https://www.openstreetmap.org/copyright'}},
  // v7.47: the street-level option — Esri's Canvas styles carry almost no road
  // detail at the zoom where you are placing a pin on a driveway, which is what
  // the location picker is for.
  //
  // v7.45 pointed this at tile.openstreetmap.org. That was wrong. The OSMF
  // copyright page states plainly: "Although OpenStreetMap is open data, we
  // cannot provide a free-of-charge map API or map tiles for third-parties."
  // Their tile servers are donated infrastructure for OSM's own site, not a CDN
  // for other people's apps, and a published PWA is exactly the third party they
  // mean. The DATA is free; their SERVING of it is not on offer.
  //
  // So this now draws from Esri's World Street Map — a service meant to be
  // consumed by third parties, keyless, already the vendor the rest of this file
  // depends on. It is OSM-derived in many regions, so the OSM credit and the
  // ODbL link below are still required, and are still given.
  osm:{label:'Streets',maxNative:17,dim:true,
    tiles:['https://services.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'],
    attrib:'Esri, HERE, Garmin, USGS, NGA, © OpenStreetMap contributors',
    licence:{name:'ODbL',url:'https://www.openstreetmap.org/copyright'}},
  // Auto-only backstop, and a deliberately DIFFERENT vendor: if Esri's legacy
  // tiled services are ever withdrawn they all go together, so the fallback has
  // to come from somewhere else entirely. USGS National Map is free, keyless and
  // public domain; it is US-only, which is fine for a NEXRAD app, and it is a
  // light-styled map so it renders through the dim filter to match the app.
  usgs:{label:'USGS',maxNative:16,dim:true,autoOnly:true,
    tiles:['https://basemap.nationalmap.gov/arcgis/rest/services/USGSTopo/MapServer/tile/{z}/{y}/{x}'],
    attrib:'USGS The National Map (US coverage)'},
  none:{label:'Off',tiles:[],attrib:''}
};
function basemapChoice(){try{return localStorage.getItem('st_basemap')||'auto'}catch(e){return 'auto'}}
function _bmKey(id){
  const d=BASEMAPS[id];
  if(!d||!d.keyStore)return '';
  try{return (localStorage.getItem(d.keyStore)||'').trim()}catch(e){return ''}
}
// Providers that started erroring are benched for 12 h rather than forever — a
// CDN hiccup shouldn't permanently demote a provider the user chose.
function _bmBad(){try{return JSON.parse(localStorage.getItem('st_bmBad')||'{}')}catch(e){return {}}}
function _bmMarkBad(id){
  const m=_bmBad();m[id]=Date.now()+12*3600000;
  try{localStorage.setItem('st_bmBad',JSON.stringify(m))}catch(e){}
}
function _bmIsBad(id){const m=_bmBad();return !!(m[id]&&m[id]>Date.now())}
// opts.preferDeep: this map is for picking a spot, not watching weather, so a
// style that actually draws streets at z19 wins — but only when the user is on
// Auto. A pinned choice (Satellite is a perfectly good way to place a pin) is
// theirs to keep. v7.45.
function basemapResolve(opts){
  const c=basemapChoice();
  if(c!=='auto'&&BASEMAPS[c]){
    // a pinned keyed provider with no key would just render watermarks
    if(BASEMAPS[c].keyStore&&!BASEMAPS[c].keyOptional&&!_bmKey(c))return 'dark';
    return c;
  }
  const order=[];
  if(opts&&opts.preferDeep&&!_bmIsBad('osm'))order.push('osm');
  if(_bmKey('carto'))order.push('carto');
  if(_bmKey('stadia'))order.push('stadia');
  // keyless chain: preferred dark style, then a different vendor entirely.
  // Someone opening a shared link has set nothing up, so Auto has to land on a
  // working map by itself — 'none' is the last resort, not the second step.
  // v7.45: OSM sits between the Esri canvas and the US-only USGS backstop — if
  // Esri is marked bad, streets at z19 beat a topo sheet that stops at z16.
  order.push('dark','osm','usgs');
  for(const id of order){if(!_bmIsBad(id))return id}
  return 'none';
}
function _bmUrl(tpl,keyStr){
  let u=tpl.replace('{r}',(window.devicePixelRatio>1)?'@2x':'');
  if(keyStr){
    // a pasted full URL wins outright, so a provider whose key parameter we get
    // wrong is still usable without a code change
    if(/^https?:/i.test(keyStr))return keyStr;
    const k=encodeURIComponent(keyStr);
    u+=(u.indexOf('?')<0?'?':'&')+'api_key='+k+'&key='+k;
  }
  return u;
}
function applyBasemap(map,opts){
  if(!map||typeof L==='undefined')return null;
  opts=opts||{};
  const id=basemapResolve(opts);
  const def=BASEMAPS[id]||BASEMAPS.dark;
  if(map._bmLayers){for(const l of map._bmLayers){try{map.removeLayer(l)}catch(e){}}}
  map._bmLayers=[];map._bmId=id;map._bmOpts=opts;
  const keyStr=_bmKey(id);
  const maxZoom=opts.maxZoom||19;
  (def.tiles||[]).forEach((tpl,i)=>{
    // v7.44: honour anything we have already learned about this service's real
    // depth. Esri's published LOD is not a promise — it changed under us, and
    // "zoom level unsupported" was being read as a dead basemap.
    const _bmKeyId='bm:'+id+':'+i;
    const _bmWant=Math.min(maxZoom,def.maxNative||maxZoom);
    const _bmLearned=(typeof depthCapGet==='function')?depthCapGet(_bmKeyId):null;
    const layer=L.tileLayer(_bmUrl(tpl,keyStr),{
      maxZoom:maxZoom,
      maxNativeZoom:(_bmLearned!=null&&_bmLearned<_bmWant)?_bmLearned:_bmWant,
      subdomains:'abc',
      opacity:(id==='terrain'&&i===0)?0.9:1,
      className:def.dim?'bm-dim':'',
      // Leaflet's own control (the location-picker map) renders attribution as
      // HTML; the radar map builds its own line in _bmSyncAttrib. Same credit,
      // same linked name, both maps.
      attribution:_bmAttribHtml(def)
    });
    // v7.44: a refusal while we are asking deeper than z10 is almost always a
    // ZOOM limit, not an outage — step down a level and keep the provider. Esri
    // started refusing a zoom its published LOD said it served, and the old
    // handler read that as a dead basemap and blacklisted it for 12 hours.
    // The guard steps down first and only calls it an outage at the floor; it
    // runs even on a manually pinned basemap, because picking "Dark" is a choice
    // of provider, not a demand for a zoom it will not serve.
    if(typeof attachDepthGuard==='function'){
      attachDepthGuard(layer,_bmKeyId,10,()=>{
        if(basemapChoice()!=='auto')return;    // a manual pick is the user's call
        _bmMarkBad(id);
        try{applyBasemap(map,opts)}catch(e){}
      });
    }
    layer.addTo(map);
    try{layer.bringToBack()}catch(e){}
    map._bmLayers.push(layer);
  });
  _bmSyncAttrib();
  return id;
}
// Attribution is a licence condition for every provider here, and the radar map
// runs with Leaflet's own attribution control disabled, so it gets its own line
// under the map instead.
// ODbL asks for two things — credit OpenStreetMap, and make clear the data is
// under the Open Database Licence. v7.47 did that with a separate "· ODbL"
// chip bolted onto the end. v7.48 does what OSM's own attribution guidelines
// actually recommend: make the NAME the link, pointed at the copyright page,
// which is where the licence is explained. One link, no bolted-on chip, and
// still both halves of the condition.
const _OSM_TOKEN='OpenStreetMap';
// Build the attribution as DOM nodes with the OSM name linked in place. These
// are our own constants, but an attribution line is not worth an HTML sink.
function _bmAttribNodes(def,doc){
  const frag=doc.createDocumentFragment();
  const txt=def.attrib||'';
  const url=def.licence&&def.licence.url;
  const i=url?txt.indexOf(_OSM_TOKEN):-1;
  if(i<0){if(txt)frag.appendChild(doc.createTextNode(txt));return frag}
  if(i>0)frag.appendChild(doc.createTextNode(txt.slice(0,i)));
  const a=doc.createElement('a');
  a.href=url;
  a.target='_blank';
  a.rel='noopener noreferrer';
  a.textContent=_OSM_TOKEN;
  a.title='OpenStreetMap data, Open Database Licence (ODbL)';
  a.style.color='inherit';
  a.style.textDecoration='underline';
  frag.appendChild(a);
  const rest=txt.slice(i+_OSM_TOKEN.length);
  if(rest)frag.appendChild(doc.createTextNode(rest));
  return frag;
}
// The same thing as an HTML string, for Leaflet's own attribution control
// (the location-picker map), which renders HTML rather than taking nodes.
function _bmAttribHtml(def){
  const txt=def.attrib||'';
  const url=def.licence&&def.licence.url;
  if(!url||txt.indexOf(_OSM_TOKEN)<0)return txt;
  return txt.replace(_OSM_TOKEN,
    '<a href="'+url+'" target="_blank" rel="noopener noreferrer"'
    +' title="OpenStreetMap data, Open Database Licence (ODbL)">'+_OSM_TOKEN+'</a>');
}
function _bmSyncAttrib(){
  const el=document.getElementById('basemap-attrib');
  if(!el)return;
  const def=BASEMAPS[basemapResolve()]||{};
  while(el.firstChild)el.removeChild(el.firstChild);
  if(!def.attrib)return;
  el.appendChild(document.createTextNode('Map: '));
  el.appendChild(_bmAttribNodes(def,document));
}
function setBasemapChoice(id){
  if(!BASEMAPS[id])return;
  try{localStorage.setItem('st_basemap',id)}catch(e){}
  try{localStorage.removeItem('st_bmBad')}catch(e){}   // a manual pick clears the bench
  try{if(S.map)applyBasemap(S.map,S.map._bmOpts||{maxZoom:11})}catch(e){}
  try{if(S._pickMap)applyBasemap(S._pickMap,{maxZoom:19})}catch(e){}
  try{if(typeof _syncLayersPanel==='function')_syncLayersPanel()}catch(e){}
  // the 3D view paints its ground plane once per open, so only rebuild it when
  // it is actually on screen
  try{
    if(typeof buildMapGround3D==='function'&&S.lat!=null){
      const c=document.getElementById('view3d-container');
      if(c&&c.offsetParent!==null)buildMapGround3D(S.lat,S.lon);
    }
  }catch(e){}
}
function setBasemapKey(id){
  const d=BASEMAPS[id];
  if(!d||!d.keyStore)return;
  const cur=_bmKey(id);
  const v=window.prompt(d.label+' key — paste the key, or a full tile URL template if your key uses a different parameter. Leave blank to remove.',cur||'');
  if(v==null)return;
  try{
    if(v.trim())localStorage.setItem(d.keyStore,v.trim());
    else localStorage.removeItem(d.keyStore);
  }catch(e){}
  setBasemapChoice(v.trim()?id:basemapChoice());
}
// The 3D view paints its ground plane by hand from raw tile images, so it needs
// the resolved URL rather than a Leaflet layer.
function basemapTileUrl(z,x,y){
  const id=basemapResolve(),def=BASEMAPS[id]||BASEMAPS.dark;
  const tpl=(def.tiles&&def.tiles[0])||'';
  if(!tpl)return '';
  const srv=['a','b','c'][(Math.abs(x)+Math.abs(y))%3];
  return _bmUrl(tpl,_bmKey(id))
    .replace('{s}',srv).replace('{z}',z).replace('{x}',x).replace('{y}',y);
}
if(typeof window!=='undefined'){
  window.BASEMAPS=BASEMAPS;window.basemapChoice=basemapChoice;
  window.basemapResolve=basemapResolve;window.applyBasemap=applyBasemap;
  window.setBasemapChoice=setBasemapChoice;window.setBasemapKey=setBasemapKey;
  window.basemapTileUrl=basemapTileUrl;
}
