// v8.07: Next-hour rain from Pirate Weather (minute by minute, HRRR sub-hourly
// model). The key stays on the StormTracker relay; this page only calls /pirate.
// The relay caches each ~1.4 mi square for 10+ minutes, so the free plan's
// 10,000 calls a month go a long way.
const PW_REFRESH_MS=10*60000;
const PW_WET=0.0001; // in/h; Pirate's own summary counts even trace drizzle, so the bars do too
const _pw={key:'',at:0,busy:false};

function _pwBase(){try{return (typeof _pushApiUrl==='function')?_pushApiUrl():'https://stormtracker-proxy.joshua-622.workers.dev'}catch(e){return 'https://stormtracker-proxy.joshua-622.workers.dev'}}

async function fetchPirate(force){
  if(typeof S==='undefined'||!Number.isFinite(S.lat)||!Number.isFinite(S.lon))return;
  const key=S.lat.toFixed(2)+','+S.lon.toFixed(2);
  if(_pw.busy)return;
  if(!force&&key===_pw.key&&Date.now()-_pw.at<PW_REFRESH_MS)return;
  _pw.busy=true;
  try{
    const r=await fetch(_pwBase()+'/pirate?lat='+S.lat.toFixed(4)+'&lon='+S.lon.toFixed(4));
    _pw.key=key;_pw.at=Date.now();
    if(!r.ok){S._pirate=null;console.warn('[Pirate] relay answered',r.status);}
    else{
      const d=await r.json();
      const fetchedAt=Number(r.headers.get('X-StormTracker-Fetched-At'))||Date.now();
      S._pirate={data:d,fetchedAt,cache:r.headers.get('X-StormTracker-Cache')||''};
      console.log('[Pirate] next hour: '+((d.minutely&&d.minutely.summary)||'no minutely')+' · cache '+S._pirate.cache);
      try{const md=(d.minutely&&d.minutely.data)||[];console.log('[Pirate] minutes in/h: '+md.map(m=>(+m.precipIntensity||0).toFixed(4)).join(' ')+' | prob: '+md.filter((m,i)=>i%5===0).map(m=>Math.round((+m.precipProbability||0)*100)).join(' ')+' | now wind '+(d.currently&&d.currently.windSpeed)+' mph gust '+(d.currently&&d.currently.windGust)+' from '+(d.currently&&d.currently.windBearing))}catch(e){}
    }
  }catch(e){console.warn('[Pirate]',e&&e.message)}
  finally{_pw.busy=false}
  renderNextHour();
}

// Rain rate (in/h) to a bar height from 0 to 1; light rain still shows.
// Scaled to the hour's peak (at least 0.02 in/h) so a drizzly hour is readable,
// like CARROT's chart; the label above gives the real rate.
function pwBarHeight(inPerHr,peak){
  const v=Math.max(0,Number(inPerHr)||0);
  if(v<PW_WET)return 0;
  const top=Math.max(0.02,Number(peak)||0);
  return Math.min(1,0.12+0.88*Math.sqrt(v/top));
}
function pwRateLabel(inPerHr){
  const v=Number(inPerHr)||0;
  if(v<PW_WET)return 'Dry';
  if(v<0.004)return 'Trace drizzle';
  if(v<0.01)return 'Drizzle';
  if(v<0.04)return 'Light';
  if(v<0.16)return 'Moderate';
  if(v<0.6)return 'Heavy';
  return 'Very heavy';
}
function pwBarColor(inPerHr){
  const v=Number(inPerHr)||0;
  return v<0.01?'#7dd3fc':v<0.04?'#38bdf8':v<0.16?'#22c55e':v<0.6?'#facc15':'#ef4444';
}
// Short line for the card from the minute data, used when the summary is missing.
function pwNextHourLine(mins){
  if(!Array.isArray(mins)||!mins.length)return '';
  const wet=mins.map(m=>(Number(m.precipIntensity)||0)>=PW_WET);
  const now=wet[0],chg=wet.findIndex(w=>w!==now);
  if(now)return chg<0?'Rain for the next hour.':'Rain ending in about '+chg+' min.';
  return chg<0?'No rain expected in the next hour.':'Rain starting in about '+chg+' min.';
}

function renderNextHour(){
  const page=document.getElementById('page-weather');if(!page)return;
  let card=document.getElementById('nexthour-card');
  const p=S._pirate,mins=p&&p.data&&p.data.minutely&&p.data.minutely.data;
  if(!Array.isArray(mins)||!mins.length){if(card)card.remove();return}
  const hero=page.querySelector('.weather-hero');if(!hero)return;
  if(!card){
    card=document.createElement('div');card.id='nexthour-card';
    card.className='card weather-section';card.dataset.sec='nexthour';
    card.style.cssText='padding:10px 10px 8px;margin-bottom:8px';
  }
  if(card.previousElementSibling!==hero)hero.after(card);
  const sixty=mins.slice(0,61);
  const peak=sixty.reduce((m,x)=>Math.max(m,Number(x.precipIntensity)||0),0);
  const summary=(p.data.minutely.summary||pwNextHourLine(sixty)).replace(/[<>&]/g,'');
  const age=Math.max(0,Math.round((Date.now()-p.fetchedAt)/60000));
  // Radar is measured; this chart is a model. Say so when they disagree.
  let radarNow=null;try{radarNow=typeof rainOverUserNow==='function'?rainOverUserNow():null}catch(e){}
  const modelDryNow=(Number(sixty[0]&&sixty[0].precipIntensity)||0)<PW_WET;
  const clash=radarNow&&modelDryNow?`<div style="font-size:0.68em;color:#facc15;margin:-4px 0 6px">Radar shows ${String(radarNow.label||'rain').replace(/[<>&]/g,'').toLowerCase()} over you now. This model forecast has not caught up, so go by the radar.</div>`:'';
  const bars=sixty.map((m,i)=>{
    const v=Number(m.precipIntensity)||0,h=pwBarHeight(v,peak),pr=Math.max(0.35,Math.min(1,Number(m.precipProbability)||0));
    return `<div title="${i} min · ${pwRateLabel(v)} ${v.toFixed(2)} in/h · ${Math.round((Number(m.precipProbability)||0)*100)}%" style="flex:1;display:flex;align-items:flex-end;height:100%"><div style="width:100%;height:${h?Math.max(4,Math.round(h*100)):3}%;border-radius:2px;background:${h?pwBarColor(v):'rgba(255,255,255,0.08)'};opacity:${h?pr:1}"></div></div>`;
  }).join('');
  const ticks=[0,10,20,30,40,50,60].map(t=>`<span style="position:absolute;left:${(t/60*100).toFixed(1)}%;transform:translateX(${t===0?'0':t===60?'-100%':'-50%'})">${t===0?'Now':t+'m'}</span>`).join('');
  card.innerHTML=`
    <div class="sec-header" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
      <span class="card-title m-0" style="font-size:0.78em"><span class="icon">☔</span> Next Hour</span>
      <span style="font-size:0.62em;color:var(--text-muted)">${peak>=PW_WET?'Peak '+pwRateLabel(peak).toLowerCase()+' · '+(peak<0.01?peak.toFixed(3):peak.toFixed(2))+' in/h':'Dry'}</span>
    </div>
    <div style="font-size:0.8em;color:var(--text-primary);margin:2px 0 8px">${summary}</div>${clash}
    <div style="display:flex;gap:1px;align-items:flex-end;height:64px;padding:0 1px">${bars}</div>
    <div style="position:relative;height:14px;margin-top:3px;font-size:0.6em;color:var(--text-muted)">${ticks}</div>
    <div style="font-size:0.56em;color:var(--text-muted);opacity:0.8;margin-top:4px">Pirate Weather · minute-by-minute model forecast · ${age<1?'just now':age+' min ago'}</div>`;
}

if(typeof window!=='undefined'){
  Object.assign(window,{fetchPirate,renderNextHour});
  // Fetch when a location is set or moves, and every 10 minutes while open.
  setInterval(()=>{if(!document.hidden)fetchPirate(false)},60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)fetchPirate(false)});
  window.addEventListener('DOMContentLoaded',()=>{
    setTimeout(()=>fetchPirate(false),4000);
    const page=document.getElementById('page-weather');
    // The weather tab is rebuilt on every refresh; put the card back each time.
    if(page)new MutationObserver(()=>{if(S._pirate&&!document.getElementById('nexthour-card'))renderNextHour()}).observe(page,{childList:true});
  });
}
