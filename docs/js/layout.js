// v8.13: Weather tab in four cards — Now, Rain & Storms, Forecast, Tropics.
// The existing renderers are untouched: after they draw, this regroups their
// sections into the cards (moving the same DOM nodes, so every live update by id
// still lands). Settings → "Weather tab layout" switches back to the classic list.
const WX_CARDS=[['now','🌡️','Now'],['rain','📡','Rain & Storms'],['fc','📈','Forecast'],['trop','🌀','Tropics']];

function wxCardsOn(){
  if(typeof document!=='undefined'&&document.documentElement.dataset.layout==='ts')return false;
  if(typeof wxLayout==='function')return wxLayout()!=='classic';   // Station builds on the cards
  try{return localStorage.getItem('st_wxCards')!=='0'}catch(e){return true}
}
function setWxCards(on){
  if(typeof setWxLayout==='function'){setWxLayout(on?'cards':'classic');return}
  try{localStorage.setItem('st_wxCards',on?'1':'0')}catch(e){}
  syncWxCardsBtns();
  if(typeof renderWeather==='function'&&typeof S!=='undefined'&&S._lastWeatherData)try{renderWeather(S._lastWeatherData)}catch(e){}
  else if(typeof location!=='undefined')location.reload();
}
function syncWxCardsBtns(){
  const on=wxCardsOn();
  document.querySelectorAll('.wxl-btn').forEach(b=>{
    const a=(b.dataset.v==='cards')===on;
    b.style.background=a?'rgba(0,229,255,0.15)':'rgba(255,255,255,0.04)';
    b.style.borderColor=a?'var(--accent-cyan)':'var(--border-subtle)';
    b.style.color=a?'var(--accent-cyan)':'var(--text-muted)';
  });
}
function _wxCardOrder(){
  let o=null;try{o=JSON.parse(localStorage.getItem('st_wxCardOrder'))}catch(e){}
  const ids=WX_CARDS.map(c=>c[0]);
  if(!Array.isArray(o))return ids;
  o=o.filter(k=>ids.includes(k));
  ids.forEach(k=>{if(!o.includes(k))o.push(k)});
  return o;
}
function moveWxCard(id,dir){
  const o=_wxCardOrder(),i=o.indexOf(id),j=i+dir;
  if(i<0||j<0||j>=o.length)return;
  [o[i],o[j]]=[o[j],o[i]];
  try{localStorage.setItem('st_wxCardOrder',JSON.stringify(o))}catch(e){}
  const page=document.getElementById('page-weather');
  o.forEach(k=>{const c=document.getElementById('wxc-'+k);if(c&&page)page.appendChild(c)});
}

function _wxCard(id){
  let c=document.getElementById('wxc-'+id);
  if(c)return c;
  const meta=WX_CARDS.find(x=>x[0]===id);
  c=document.createElement('div');c.id='wxc-'+id;c.className='card wx-card';c.dataset.card=id;
  c.innerHTML=`<div class="wx-card-head"><span class="card-title m-0"><span class="icon">${meta[1]}</span> ${meta[2]}</span>`
    +`<div class="sec-btns"><button onclick="moveWxCard('${id}',-1)" title="Move up">▲</button><button onclick="moveWxCard('${id}',1)" title="Move down">▼</button></div></div>`
    +`<div class="wx-card-body"></div>`;
  return c;
}
const _wxBody=c=>c.querySelector('.wx-card-body');
function _wxPut(body,node){if(node&&node.parentElement!==body)body.appendChild(node)}

// One wind line for the Now card: the same reading as the sonar's SURFACE corner
// (nearest station when fresh, else the model's current wind). Tap for the gauge.
function wxWindRow(){
  if(typeof S==='undefined')return '';
  const ob=typeof _scopeSurfaceObs==='function'?_scopeSurfaceObs():null;
  const w=S.weather||{};
  const kmh=ob?ob.kmh:Number(w.wind_speed_10m);
  if(!Number.isFinite(kmh))return '';
  const gust=ob?ob.gustKmh:Number(w.wind_gusts_10m);
  const dir=ob?ob.dir:w.wind_direction_10m;
  const f=v=>typeof fmtWind==='function'?fmtWind(v):Math.round(v/1.609)+' mph';
  const calm=kmh<1;
  const from=dir!=null&&!calm&&typeof _dirWithDegrees==='function'?'from '+_dirWithDegrees(dir):'';
  const g=Number.isFinite(gust)&&gust>=kmh+4.8?' · Gusts '+f(gust):'';
  const bf=typeof beaufortFromKmh==='function'?beaufortFromKmh(kmh):null;
  const bfName=bf!=null&&typeof _BFT_NAME!=='undefined'?' · F'+bf+' '+_BFT_NAME[bf]:'';
  const src=ob?'Measured · '+ob.src:'Model estimate';
  const rot=dir!=null&&!calm?((Number(dir)+180)%360):0;
  return `<div><b>${calm?'Calm':f(kmh)}</b> <span>${from}</span></div>${g?`<div>${g.replace(' · ','')}</div>`:''}<div class="wx-wind-sub">${src}${bfName}</div><div class="wx-wind-sub">tap for the full gauge</div>`;
}
// v8.14: the row shows YOUR gauge (Settings → gauge style), live, at about half
// size; tapping opens the full Wind section with the gauge at full size.
function wxToggleWindGauge(){
  let open='0';try{open=localStorage.getItem('st_wxWindOpen')==='1'?'0':'1';localStorage.setItem('st_wxWindOpen',open)}catch(e){}
  _wxPlaceGauge();
}
function _wxPlaceGauge(){
  const row=document.querySelector('#wxc-now .wx-wind-slot');
  const sec=document.querySelector('#wxc-now [data-sec="wind"]');
  if(!row||!sec)return;
  let open=false;try{open=localStorage.getItem('st_wxWindOpen')==='1'}catch(e){}
  const holder=row.querySelector('.wx-gauge-holder');
  const gauge=document.querySelector('#wxc-now .wind-gauge-full');
  if(!gauge||!holder)return;
  if(open){
    sec.style.display='';
    const stats=sec.querySelector('.wind-stats-2x2');
    if(gauge.parentElement!==sec)sec.insertBefore(gauge,stats||null);
    gauge.style.transform='';gauge.style.width=gauge.style.height='';holder.style.width=holder.style.height='';holder.style.display='none';
  }else{
    sec.style.display='none';holder.style.display='';
    if(gauge.parentElement!==holder)holder.appendChild(gauge);
    // drawn at a fixed 300 px (the full gauge's own size) and scaled down, so
    // every gauge style keeps its proportions and live updates
    const D=300,k=104/D;
    gauge.style.width=D+'px';gauge.style.height=D+'px';
    gauge.style.transformOrigin='top left';gauge.style.transform='scale('+k.toFixed(3)+')';
    holder.style.width=Math.round(D*k)+'px';holder.style.height=Math.round(D*k)+'px';
  }
}

// Forecast card tabs: Rain (48 h precipitation) and Trends (48 h lines with
// their own Temp / Wind / … pills), plus Hourly when that section is enabled.
function _wxFcTabs(body){
  const tabs=[['rain','💧 Rain','#rain-forecast-bars'],['trends','📈 Trends','[data-sec="trends"]'],['hourly','🕐 Hourly','[data-sec="hourly"]']]
    .filter(t=>body.querySelector(t[2]));
  let bar=body.querySelector('.wx-tabs');
  if(!bar){bar=document.createElement('div');bar.className='wx-tabs';body.prepend(bar)}
  let cur='rain';try{cur=localStorage.getItem('st_wxFcTab')||'rain'}catch(e){}
  if(!tabs.find(t=>t[0]===cur))cur=tabs.length?tabs[0][0]:'rain';
  const html=tabs.map(t=>`<button type="button" data-t="${t[0]}" class="${t[0]===cur?'on':''}" onclick="wxFcTab('${t[0]}')">${t[1]}</button>`).join('');
  if(bar._last!==html){bar._last=html;bar.innerHTML=html}
  tabs.forEach(t=>{const n=body.querySelector(t[2]);if(n)n.style.display=t[0]===cur?'':'none'});
}
function wxFcTab(t){
  try{localStorage.setItem('st_wxFcTab',t)}catch(e){}
  const c=document.getElementById('wxc-fc');if(c)_wxFcTabs(_wxBody(c));
}
function wxMountOutlook(){
  const c=document.getElementById('wxc-fc');if(!c)return;
  const body=_wxBody(c);
  let slot=body.querySelector('.wx-outlook');
  const html=(typeof S!=='undefined'&&S._wxOutlookHtml)||'';
  if(!html){if(slot)slot.remove();return}
  if(!slot){slot=document.createElement('div');slot.className='wx-outlook sonar-brief'}
  const week=body.querySelector('[data-sec="forecast"]');
  if(week){if(slot.nextElementSibling!==week)body.insertBefore(slot,week)}else if(slot.parentElement!==body)body.appendChild(slot);
  if(slot._last!==html){slot._last=html;slot.innerHTML=html}
}

// Tropics: one folded line unless a storm is within the proximity radius.
function _wxTropics(body){
  const sec=document.getElementById('wx-tropical-section');
  if(!sec)return false;
  const sys=typeof _getFilteredSystems==='function'?(_getFilteredSystems()||[]):[];
  if(!sys.length&&!sec.textContent.trim())return false;
  let d=body.querySelector('details.wx-trop');
  if(!d){d=document.createElement('details');d.className='wx-trop';d.innerHTML='<summary></summary>';body.appendChild(d)}
  const near=sys.filter(s=>s.dist!=null&&s.dist<=(S._nhcProxRadius||500));
  if(near.length&&!d._userClosed)d.open=true;
  if(!d._wired){d._wired=true;d.addEventListener('toggle',()=>{if(!d.open)d._userClosed=true})}
  const names=sys.slice(0,3).map(s=>{const c=typeof _saffirSimpson==='function'?_saffirSimpson(s.maxWind):null;return s.name+(c&&c.cat&&c.cat!=='Unknown'?' '+c.cat:'')}).join(' · ');
  const nearest=sys.filter(s=>s.dist!=null).sort((a,b)=>a.dist-b.dist)[0];
  const far=nearest?' · nearest '+Math.round(nearest.dist).toLocaleString()+' mi':'';
  const sum=`🌀 <b>Tropical cyclones (${sys.length})</b>${names?' · '+names:''}${far}`;
  const sm=d.querySelector('summary');if(sm._last!==sum){sm._last=sum;sm.innerHTML=sum}
  if(sec.parentElement!==d)d.appendChild(sec);
  return true;
}

let _wxBusy=false,_wxQueued=false,_wxObs=null,_wxRuns=0;
function wxApplyCards(){
  const page=document.getElementById('page-weather');
  if(!wxCardsOn()){document.documentElement.classList.remove('wx-cards');return}
  if(!page)return;
  if(!page.querySelector('.weather-hero')&&!document.getElementById('mini-sonar-card'))return;   // welcome / loading
  if(_wxBusy){_wxQueued=true;return}
  _wxBusy=true;
  try{
    document.documentElement.classList.add('wx-cards');
    const cards={};WX_CARDS.forEach(([id])=>{cards[id]=_wxCard(id)});
    // Now: compact header + one wind row (+ the full wind section, folded)
    const nb=_wxBody(cards.now);
    _wxPut(nb,page.querySelector(':scope > .weather-hero')||nb.querySelector('.weather-hero'));
    let row=nb.querySelector('.wx-wind-slot');
    if(!row){row=document.createElement('div');row.className='wx-wind-slot wx-wind-row';row.setAttribute('role','button');row.onclick=wxToggleWindGauge;
      row.innerHTML='<div class="wx-gauge-holder"></div><div class="wx-wind-txt"></div>'}
    const txt=row.querySelector('.wx-wind-txt'),rh=wxWindRow();if(txt._last!==rh){txt._last=rh;txt.innerHTML=rh}
    _wxPut(nb,row);
    const wind=page.querySelector(':scope > [data-sec="wind"]');
    if(wind)_wxPut(nb,wind);
    _wxPlaceGauge();
    // Rain & Storms: the sonar (status, readouts, Next Hour, brief) and the Rain Clock
    const rb=_wxBody(cards.rain);
    _wxPut(rb,document.getElementById('mini-sonar-card'));
    _wxPut(rb,document.getElementById('rain-clock'));
    // the sonar's zoom / settings / Open Radar buttons join the card's title bar
    const tools=document.querySelector('#mini-sonar-card>div:first-child>div');
    const head=cards.rain.querySelector('.wx-card-head');
    if(tools&&head&&!tools.classList.contains('wx-head-tools')){
      head.querySelectorAll('.wx-head-tools').forEach(n=>n.remove());
      if(tools.parentElement)tools.parentElement.style.display='none';   // its "Radar Sonar" title row
      tools.classList.add('wx-head-tools');tools.removeAttribute('style');
      head.insertBefore(tools,head.querySelector('.sec-btns'));
    }
    // Forecast: tabs over 48 h rain / trends / hourly, the front note, then the week
    const fb=_wxBody(cards.fc);
    _wxPut(fb,document.getElementById('rain-forecast-bars'));
    for(const k of ['trends','hourly'])_wxPut(fb,page.querySelector(`:scope > [data-sec="${k}"]`));
    _wxPut(fb,page.querySelector(':scope > [data-sec="forecast"]'));
    const week=fb.querySelector('[data-sec="forecast"]');if(week)fb.appendChild(week);
    // v8.14: one swipeable 48 h timeline replaces the Rain / Trends tabs; the
    // old charts stay in the DOM (hidden) for anything that reads them
    for(const sel of ['#rain-forecast-bars','[data-sec="trends"]']){const n=fb.querySelector(sel);if(n)n.style.display='none'}
    {const hs=fb.querySelector('[data-sec="hourly"]');if(hs)hs.style.display=''}
    const oldTabs=fb.querySelector('.wx-tabs:not(.fct-btns)');if(oldTabs)oldTabs.remove();
    if(typeof renderForecastTimeline==='function')renderForecastTimeline();
    const tl=fb.querySelector('.fct');if(tl&&fb.firstElementChild!==tl)fb.prepend(tl);
    wxMountOutlook();
    // Tropics
    const tb=_wxBody(cards.trop);
    const hasTrop=_wxTropics(tb);
    // place the cards in the saved order, right after anything that must stay on top
    // v8.14.1: only move a card when it is out of place. Re-appending cards
    // that were already in order re-inserted them on every pass (animated icons
    // restarted, the page jumped) and each move looked like a new render.
    const want=_wxCardOrder().filter(id=>{
      const c=cards[id],keep=id==='trop'?hasTrop:_wxBody(c).children.length>0;
      if(!keep&&c.parentElement)c.remove();
      return keep;
    }).map(id=>cards[id]);
    const have=[...page.children].filter(n=>n.classList.contains('wx-card'));
    const inOrder=have.length===want.length&&want.every((c,i)=>have[i]===c);
    if(!inOrder)want.forEach(c=>page.appendChild(c));
    // anything the cards do not claim (banners, stale notes) stays above them
    const first=page.querySelector(':scope > .wx-card');
    [...page.children].forEach(n=>{if(!n.classList.contains('wx-card')&&first&&n.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_PRECEDING)page.insertBefore(n,first)});
  }catch(e){console.warn('[Layout]',e&&e.message)}
  finally{
    if(typeof stationOn==='function'&&stationOn())try{stnRender()}catch(e){console.warn('[Station]',e&&e.message)}
    _wxBusy=false;
    // our own moves are not a new render: drop them so the observer stays quiet
    try{if(_wxObs)_wxObs.takeRecords()}catch(e){}
    _wxRuns++;
  }
  if(_wxQueued){_wxQueued=false;requestAnimationFrame(wxApplyCards)}
}

if(typeof window!=='undefined'){
  Object.assign(window,{wxRuns:()=>_wxRuns,wxCardsOn,setWxCards,moveWxCard,wxToggleWindGauge,wxFcTab,wxMountOutlook,wxApplyCards,wxWindRow});
  window.addEventListener('DOMContentLoaded',()=>{
    syncWxCardsBtns();
    const page=document.getElementById('page-weather');
    if(!page)return;
    let t=null;
    // The Weather tab is rebuilt on every refresh; regroup after each rebuild.
    _wxObs=new MutationObserver(()=>{if(_wxBusy)return;clearTimeout(t);t=setTimeout(wxApplyCards,30)});
    _wxObs.observe(page,{childList:true});
    // keep the wind row in step with new station readings
    setInterval(()=>{if(!document.hidden&&wxCardsOn()){const r=document.querySelector('#wxc-now .wx-wind-txt');if(r){const h=wxWindRow();if(r._last!==h){r._last=h;r.innerHTML=h}}}},30000);
  });
}
