// StormTracker — lightning history, age colours, alert ring and all-clear (v8.71)
//
// S._ltgStrikes stays "the last 15 minutes": alerts, the AI, the sonar and the
// storm logic read it and must not start counting older strikes. The longer
// record here (S._ltgHist) only feeds the map and the all-clear countdown.
const LTG_WINDOWS=[15,30,60],LTG_RINGS=[5,10,15,20,25];
const LTG_CLEAR_MS=30*60000;        // NWS/NOAA guidance: wait 30 min after the last thunder or strike
const LTG_FEED_FRESH_MS=11*60000;   // older than this, nothing can be said (satellite snapshots lag up to ~10 min)
const LTG_FEED_LAG_MS=3*60000;      // the data itself must reach this close to the 30-minute mark
const LTG_POLL_MS=2*60000,LTG_POLL_MI=30;
const LTG_FEED_SPAN_MS=15*60000;    // what each regular request covers
function _ltgPick(key,list,def){try{const v=parseInt(localStorage.getItem(key),10);if(list.includes(v))return v}catch(e){}return def}
function ltgWindowMin(){return _ltgPick('st_ltgWindow',LTG_WINDOWS,30)}
function ltgRingMi(){return _ltgPick('st_ltgRing',LTG_RINGS,10)}
function _ltgDist(mi){return S.radarMetric?Math.round(mi*1.60934)+' km':Math.round(mi)+' mi'}

// Age colours: white now, then yellow, orange and red.
const LTG_AGES=[{max:5,c:'#ffffff',t:'under 5'},{max:15,c:'#ffe600',t:'5–15'},{max:30,c:'#ff9d00',t:'15–30'},{max:60,c:'#ff4d3d',t:'30–60 min'}];
function ltgAgeColor(min){for(const a of LTG_AGES)if(min<a.max)return a.c;return LTG_AGES[LTG_AGES.length-1].c}
function ltgBoltSvg(color,size){
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 16 16" style="vertical-align:middle;overflow:visible"><path d="M9.6.8 3 9.2h4.2L6 15.2l7-8.8H8.6z" fill="'+color+'" stroke="#0a0f19" stroke-width="1.4" stroke-linejoin="round" paint-order="stroke"/></svg>';
}
function ltgAgeKey(win){
  return LTG_AGES.filter((a,i)=>i===0||LTG_AGES[i-1].max<win).map(a=>'<span style="white-space:nowrap">'+ltgBoltSvg(a.c,11)+' '+a.t+'</span>').join(' ')+(win<60?' min':'');
}

// --- the longer record -------------------------------------------------------
function _ltgHist(){
  let h=S._ltgHist;
  // A new place starts over: what we know about strikes there begins with its first answer.
  if(!h||S.lat==null||haversine(h.lat,h.lon,S.lat,S.lon)>5)h=S._ltgHist=_ltgLoad()||{lat:S.lat,lon:S.lon,list:[],keys:new Set(),okAt:0,since:Infinity,triedAt:0};
  return h;
}
// Kept on this device so closing and reopening the app doesn't lose the countdown.
function _ltgSave(h){
  try{
    if(!h.list.length){localStorage.removeItem('st_ltgHist');return}
    const l=h.list.slice().sort((a,b)=>b.t-a.t).slice(0,600).map(f=>[+f.lat.toFixed(4),+f.lon.toFixed(4),f.t,f.src]);
    localStorage.setItem('st_ltgHist',JSON.stringify({lat:h.lat,lon:h.lon,okAt:h.okAt,since:isFinite(h.since)?h.since:null,l}));
  }catch(e){}
}
function _ltgLoad(){
  try{
    const o=JSON.parse(localStorage.getItem('st_ltgHist')||'null'),now=Date.now();
    if(!o||S.lat==null||!Array.isArray(o.l)||haversine(o.lat,o.lon,S.lat,S.lon)>5||now-o.okAt>60*60000)return null;
    const list=o.l.filter(f=>now-f[2]<60*60000).map(f=>({lat:f[0],lon:f[1],t:f[2],src:f[3]}));
    return {lat:o.lat,lon:o.lon,list,keys:new Set(list.map(_ltgKey)),okAt:o.okAt,since:o.since==null?Infinity:o.since,triedAt:0};
  }catch(e){return null}
}
const _ltgKey=f=>f.src+f.lat.toFixed(4)+','+f.lon.toFixed(4)+','+f.t;
// Add an answer. since = how far back this answer is complete (ms), or null when
// strikes may have been cut off, which leaves the known span alone.
function ltgRemember(flashes,src,at,since){
  const h=_ltgHist(),cut=Date.now()-60*60000;
  for(const f of flashes){
    if(!f.t||f.t<cut)continue;
    const g=Object.assign({},f,{src}),k=_ltgKey(g);
    if(h.keys.has(k))continue;
    h.keys.add(k);h.list.push(g);
  }
  if(h.list.length&&(h.list.length>5000||h.list.some(f=>f.t<cut))){
    h.list=h.list.filter(f=>f.t>=cut).sort((a,b)=>b.t-a.t).slice(0,5000);
    h.keys=new Set(h.list.map(_ltgKey));
  }
  if(since!=null){
    // continuous only if this answer reaches back to the previous one
    h.since=since<=h.okAt?Math.min(h.since,since):since;
    h.okAt=Math.max(h.okAt,at);
  }
  _ltgSave(h);
  return h;
}
function ltgMapStrikes(now){
  const h=S._ltgHist,cur=S._ltgStrikes;
  if(!h||!cur||now-cur.ts>=LTG_FRESH_MS||haversine(h.lat,h.lon,S.lat,S.lon)>5)return cur&&now-cur.ts<LTG_FRESH_MS?cur.flashes:[];
  const cut=now-ltgWindowMin()*60000;
  return h.list.filter(f=>f.src===cur.src&&f.t>=cut);
}

// --- all clear -----------------------------------------------------------------
// null: no strike in the ring within the last hour (or nothing known yet)
// wait: counting down · clear: 30 min without one · unknown: feed too old to say
function ltgClearState(now){
  const h=S._ltgHist;
  if(!h||S.lat==null||!h.list.length||haversine(h.lat,h.lon,S.lat,S.lon)>5)return null;
  const ring=ltgRingMi();let last=0,lastMi=null,out=Infinity;
  for(const f of h.list){
    const d=haversine(S.lat,S.lon,f.lat,f.lon);
    if(d<=ring){if(f.t>last){last=f.t;lastMi=d}}
    else if(d<=LTG_POLL_MI&&now-f.t<15*60000&&d<out)out=d;
  }
  if(!last||now-last>60*60000)return null;
  // After a gap in the data a strike may have been missed, so count from the end of the gap.
  const from=Math.max(last,h.since===Infinity?h.okAt:h.since);
  const fresh=now-h.okAt<LTG_FEED_FRESH_MS,left=from+LTG_CLEAR_MS-now;
  const base={last,lastMi,ring,outMi:isFinite(out)?out:null,at:from+LTG_CLEAR_MS};
  if(!fresh)return Object.assign(base,{state:'unknown'});
  if(left>0||h.okAt<base.at-LTG_FEED_LAG_MS)return Object.assign(base,{state:'wait',left:Math.max(left,0)});
  return Object.assign(base,{state:'clear'});
}
function ltgClearText(st){
  if(!st)return '';
  if(st.state==='wait')return '⚡ All clear in '+Math.max(1,Math.ceil(st.left/60000))+' min · last strike '+(st.lastMi<1?'<1 mi':_ltgDist(st.lastMi))+' away';
  if(st.state==='clear')return '✅ No strikes within '+_ltgDist(st.ring)+' for 30 min'+(st.outMi!=null?' · but one '+_ltgDist(st.outMi)+' away':'');
  return '⚡ Lightning was close · waiting for new data';
}
let _ltgClearTold=0,_ltgWaiting=0;
function ltgClearTick(){
  try{
    const now=Date.now(),st=ltgClearState(now),shown=typeof _ltgShown!=='function'||_ltgShown();
    const el=document.getElementById('ltg-clear-chip');
    if(el){
      const txt=shown?ltgClearText(st):'';
      if(el._t!==txt){el._t=txt;el.textContent=txt;el.style.display=txt?'':'none'}
      const c=st&&st.state==='clear'&&st.outMi==null?'#4ade80':'#ffe600';
      if(el._c!==c){el._c=c;el.style.color=c}
    }
    if(st&&st.state==='wait')_ltgWaiting=st.last;
    if(st&&st.state==='clear'&&_ltgWaiting===st.last&&_ltgClearTold!==st.last){
      _ltgClearTold=st.last;
      const m='No strikes detected within '+_ltgDist(st.ring)+' for 30 minutes.'+(st.outMi!=null?' There is still lightning '+_ltgDist(st.outMi)+' away.':'')+' If you hear thunder, go back inside.';
      if(typeof _sendBrowserNotification==='function')_sendBrowserNotification(st.outMi!=null?'⚡ 30 minutes since the last close strike':'✅ Lightning all clear',m);
      if(typeof toast==='function')toast((st.outMi!=null?'⚡ ':'✅ ')+m);
    }
    // Lightning close by: ask every 2 minutes rather than waiting for the next radar picture.
    if(!document.hidden&&typeof refreshLightningStrikes==='function'&&now-(typeof _ltgLastAt==='number'?_ltgLastAt:0)>=LTG_POLL_MS){
      const h=S._ltgHist,near=h&&S.lat!=null&&h.list.some(f=>now-f.t<LTG_CLEAR_MS&&haversine(S.lat,S.lon,f.lat,f.lon)<=LTG_POLL_MI);
      if(near||(st&&st.state!=='clear')||(st&&now-h.okAt>LTG_FEED_FRESH_MS-LTG_POLL_MS))refreshLightningStrikes();
    }
  }catch(e){console.warn('[ltg] all-clear check failed:',e&&e.message||e)}
}
if(typeof window!=='undefined'&&typeof document!=='undefined'&&typeof setInterval==='function'){
  setInterval(ltgClearTick,15000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(ltgClearTick,800)});
}

// --- alert ring on the map -------------------------------------------------------
function drawLtgRing(map){
  if(S._ltgRing){try{map.removeLayer(S._ltgRing)}catch(e){}S._ltgRing=null}
  if(S.lat==null||typeof L==='undefined'||(typeof _ltgShown==='function'&&!_ltgShown()))return;
  const mi=ltgRingMi();
  const south=[S.lat-mi/69,S.lon];
  S._ltgRing=L.layerGroup([
    L.circle([S.lat,S.lon],{radius:mi*1609.34,color:'#ffe600',fill:false,weight:1.5,opacity:.8,dashArray:'2 5',interactive:false}),
    L.marker(south,{interactive:false,keyboard:false,icon:L.divIcon({className:'ltg-ring-label',iconSize:[60,14],iconAnchor:[30,-1],html:'⚡ '+_ltgDist(mi)})})
  ]).addTo(map);
}

// --- settings ----------------------------------------------------------------------
function setLtgWindow(v){
  const n=parseInt(v,10);if(!LTG_WINDOWS.includes(n))return;
  try{localStorage.setItem('st_ltgWindow',String(n))}catch(e){}
  if(S.map&&typeof plotLightningStrikes==='function')plotLightningStrikes(S.map);
  if(S._ltgViewStrikes&&typeof refreshViewLightning==='function'){_ltgViewKey='';refreshViewLightning()}
  if(typeof toast==='function')toast('⚡ Showing strikes from the last '+n+' min');
}
function setLtgRing(v){
  const n=parseInt(v,10);if(!LTG_RINGS.includes(n))return;
  try{localStorage.setItem('st_ltgRing',String(n))}catch(e){}
  if(S.map)drawLtgRing(S.map);
  ltgClearTick();
  if(typeof _afterPushCfg==='function')_afterPushCfg();   // the background scan uses the same distance
  if(typeof toast==='function')toast('⚡ Lightning alert distance: '+_ltgDist(n));
}
function syncLtgSettings(){
  const w=document.getElementById('settings-ltg-window'),r=document.getElementById('settings-ltg-ring');
  if(w)w.value=String(ltgWindowMin());
  if(r){for(const o of r.options)o.textContent=_ltgDist(+o.value);r.value=String(ltgRingMi())}
}
