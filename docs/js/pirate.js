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
  if(v<0.1)return 'Light';   // v8.51: the usual cutoffs — light under 0.10 in/h, heavy over 0.30
  if(v<0.3)return 'Moderate';
  if(v<0.9)return 'Heavy';
  return 'Very heavy';
}
// Short line for the card from the minute data, used when the summary is missing.
function pwNextHourLine(mins){
  if(!Array.isArray(mins)||!mins.length)return '';
  const wet=mins.map(m=>(Number(m.precipIntensity)||0)>=PW_WET);
  const now=wet[0],chg=wet.findIndex(w=>w!==now);
  if(now)return chg<0?'Rain for the next hour.':'Rain ending in about '+chg+' min.';
  return chg<0?'No rain expected in the next hour.':'Rain starting in about '+chg+' min.';
}

// v8.09: radar and model side by side for the next hour. Radar (Rain Clock
// minutes, dBZ) is measured and projected along tracked motion; the model is
// Pirate Weather's minute forecast. Returns one plain line comparing them.
const PW_RADAR_WET=20; // dBZ: light rain on radar
function pwCompare(radarDbz,modelIn){
  const n=61,rw=[],mw=[];
  for(let t=0;t<n;t++){rw.push((Number(radarDbz&&radarDbz[t])||0)>=(typeof pwWetDbz==='function'?pwWetDbz():PW_RADAR_WET));mw.push((Number(modelIn&&modelIn[t])||0)>=PW_WET)}
  const rAny=rw.some(Boolean),mAny=mw.some(Boolean);
  if(!rAny&&!mAny)return{kind:'agree-dry',text:'Radar and model agree: dry for the next hour.'};
  const same=rw.filter((w,i)=>w===mw[i]).length/n;
  // v8.73: one side dry is never "agree", however short the rain (home, Dec 29: radar had 6 min of it)
  if(rAny&&!mAny)return{kind:'model-dry',text:rw[0]?'Radar shows rain the model does not. Go by the radar.':'Only radar shows rain coming; the model stays dry. Check again as it gets closer.'};
  if(!rAny&&mAny)return{kind:'radar-dry',text:'The model expects rain that radar does not see yet. It may form nearby, or the model may be early.'};
  const rs=rw.indexOf(true),ms=mw.indexOf(true);
  if(same>=0.8&&Math.abs(ms-rs)<5)return{kind:'agree',text:'Radar and model agree on when it rains.'};
  if(rs===0&&ms===0){
    // v8.51: a gap under 4 min (PW_SEQ_MIN) is not an end; when rain comes back later it is a break
    const stop=a=>{let i=0;for(;;){const s=a.indexOf(false,i);if(s<0)return null;let e=a.indexOf(true,s);if(e<0)return{at:s,back:false};if(e-s>=4)return{at:s,back:true};i=e}};
    const r=stop(rw),m=stop(mw),say=x=>(x.back?'has a break':'ends it')+' in about '+x.at+' min';
    if(r&&!m)return{kind:'timing',text:'Both show rain now. Radar '+say(r)+'; the model keeps it going all hour.'};
    if(!r&&m)return{kind:'timing',text:'Both show rain now. Radar keeps it going all hour; the model '+say(m)+'.'};
    if(r&&m&&Math.abs(r.at-m.at)>=5)return{kind:'timing',text:'Both show rain now. Radar '+say(r)+'; the model '+say(m)+'.'};
    return{kind:'agree',text:'Radar and model both show rain now.'};
  }
  const d=ms-rs;
  if(Math.abs(d)<5)return{kind:'agree',text:'Radar and model agree on when rain starts.'};
  return{kind:'timing',text:'The model brings rain '+Math.abs(d)+' min '+(d<0?'earlier':'later')+' than radar.'};
}
// v8.12: one palette — the app's radar colours (DBZ_SCALE) for the radar strip,
// the model bars and the Rain Clock ring alike.
function _pwDbzColor(v){return v>=pwWetDbz()?(typeof dbzHex==='function'?dbzHex(v):'#4ade80'):'rgba(255,255,255,0.06)'}
// Rain rate to radar strength (Marshall-Palmer, Z = 200 R^1.6, R in mm/h), so a
// model rate lands on the same colour radar would show for it.
// v8.12: model bars step through colours in one direction only as rain gets
// stronger (owner, Dec 14: stronger rain was turning a LIGHTER blue). Drizzle is
// blue, then the radar map's own green, yellow, orange and red.
function pwModelColor(inPerHr){
  // Each step borrows the colour of a radar band from Settings → radar colours
  // (DBZ_SCALE, which a custom colour edits in place), so a change there shows here.
  const v=Math.max(0,Number(inPerHr)||0);
  const band=v<0.01?20:v<0.1?30:v<0.25?40:v<0.5?45:50;   // drizzle, light–moderate, heavy, very heavy, intense
  if(typeof dbzHex==='function')return dbzHex(band);
  return {20:'#2E7BF0',30:'#28D028',40:'#FCE300',45:'#FF9D00',50:'#FF3B23'}[band];
}
function pwRateToDbz(inPerHr){
  const mm=Math.max(0,Number(inPerHr)||0)*25.4;
  return mm>0?10*Math.log10(200*Math.pow(mm,1.6)):0;
}

// ── v8.48: the hour as a sequence (owner, Dec 23): Light → Moderate → Heavy →
// Light, with times, plus one plain sentence. Rules only, no AI. Radar leads; the
// model tells the story only when radar has no rain coming.
const PW_LEVELS=[
  {name:'Dry',dbz:0,rate:0},
  {name:'Light',dbz:20,rate:0.004},
  {name:'Moderate',dbz:30,rate:0.1},
  {name:'Heavy',dbz:40,rate:0.3},
  {name:'Very heavy',dbz:45,rate:0.9}];
const PW_SEQ_MIN=4,PW_SEQ_PEAK_MIN=2,PW_SEQ_MAX=6; // minutes a step must last; a peak may be shorter; most steps shown
// v8.49: radar rain starts at the user's own rain floor, as the Radar rain window does
function pwWetDbz(){try{const f=typeof getRainFloorDbz==='function'?Number(getRainFloorDbz()):NaN;return f>0?Math.min(f,PW_LEVELS[2].dbz):PW_RADAR_WET}catch(e){return PW_RADAR_WET}}
function pwLevel(v,key){let l=0;for(let i=1;i<PW_LEVELS.length;i++)if((Number(v)||0)>=(i===1&&key==='dbz'?pwWetDbz():PW_LEVELS[i][key]))l=i;return l}
// values: one per minute · key: 'dbz' (radar) or 'rate' (model, in/h) → [{lvl,start,end}] (end not included)
function pwSequence(values,key){
  const seg=[];
  (values||[]).forEach((v,i)=>{const l=pwLevel(v,key),s=seg[seg.length-1];if(s&&s.lvl===l)s.end=i+1;else seg.push({lvl:l,start:i,end:i+1})});
  const join=i=>{ // fold step i into the neighbour closest in strength; a tie goes to the stronger
    const a=seg[i-1],b=seg[i+1],x=seg[i].lvl,da=a?Math.abs(a.lvl-x):9,db=b?Math.abs(b.lvl-x):9;
    if(a&&(da<db||(da===db&&a.lvl>=b.lvl))){a.end=seg[i].end;seg.splice(i,1)}else{b.start=seg[i].start;seg.splice(i,1)}
    for(let k=1;k<seg.length;k++)if(seg[k].lvl===seg[k-1].lvl){seg[k-1].end=seg[k].end;seg.splice(k--,1)}
  };
  const peak=i=>seg[i].lvl>0&&(!seg[i-1]||seg[i-1].lvl<seg[i].lvl)&&(!seg[i+1]||seg[i+1].lvl<seg[i].lvl);
  for(;seg.length>1;){
    let pick=-1;
    // the first step is what is happening now, so it is never smoothed away
    seg.forEach((s,i)=>{const n=s.end-s.start;if(i&&n<(peak(i)?PW_SEQ_PEAK_MIN:PW_SEQ_MIN)&&(pick<0||n<seg[pick].end-seg[pick].start))pick=i});
    if(pick<0&&seg.length>PW_SEQ_MAX){
      // too many steps to read: drop the shortest one that is not the hour's heaviest
      const top=Math.max(...seg.map(s=>s.lvl));
      seg.forEach((s,i)=>{if(i&&s.lvl<top&&(pick<0||s.end-s.start<seg[pick].end-seg[pick].start))pick=i});
    }
    if(pick<0)break;
    join(pick);
  }
  return seg;
}
// One short line; the boxes already show every step and its time.
// "Light rain now, heaviest around 5:58 PM (heavy), then easing to light."
function pwSequenceText(seg,clock){
  if(!seg.length||seg.every(s=>!s.lvl))return '';
  const nm=l=>PW_LEVELS[l].name.toLowerCase(),n=seg.length-1,first=seg[0],last=seg[n];
  const pi=seg.reduce((m,s,i)=>s.lvl>seg[m].lvl?i:m,0),pk=seg[pi];
  if(!n)return PW_LEVELS[first.lvl].name+' rain for the next hour.';
  let t;
  if(!first.lvl){
    t='Dry until around '+clock(seg[1].start)+', then '+nm(seg[1].lvl)+' rain';
    if(pi>1)t+=', heaviest around '+clock(pk.start)+' ('+nm(pk.lvl)+')';
  }else t=PW_LEVELS[first.lvl].name+' rain now'+(pi?', heaviest around '+clock(pk.start)+' ('+nm(pk.lvl)+')':'');
  if(!last.lvl)t+=', ending around '+clock(last.start-1);
  else if(last.lvl===pk.lvl)t+=n>pi||pi>1||first.lvl?', still '+nm(last.lvl)+' in an hour':'';
  else t+=', then easing to '+nm(last.lvl);
  return t+'.';
}
// When the other source puts its heaviest rain (only said when it differs)
function pwPeakNote(a,b,clock){
  const top=q=>q.reduce((m,s)=>s.lvl>m.lvl?s:m,{lvl:0,start:0}),x=top(a),y=top(b);
  if(!x.lvl)return '';
  if(!y.lvl)return 'The model stays dry.';
  if(x.lvl===y.lvl)return Math.abs(x.start-y.start)<10?'':'The model has its heaviest rain around '+clock(y.start)+'.';
  return 'The model peaks '+(y.lvl>x.lvl?'stronger':'lighter')+': '+PW_LEVELS[y.lvl].name.toLowerCase()+' rain'+(y.start>=5?' around '+clock(y.start):'')+'.';
}
// v8.49: the headline's "heavier rain possible" counts rain within 5 mi of your path;
// the steps count only what is tracked over you. Say so when the steps show less.
function pwNearNote(seg,behind,clock){
  if(!behind)return '';
  const l=pwLevel(behind.dbz,'dbz');
  if(seg.some(s=>s.lvl>=l))return '';
  return PW_LEVELS[l].name+' rain may pass close by around '+clock(Math.round(behind.etaMin))+'.';
}
function pwSequenceHtml(radar,model,clock,behind){
  const rs=radar?pwSequence(radar,'dbz'):[],ms=pwSequence(model,'rate');
  const useRadar=rs.some(s=>s.lvl),seg=useRadar?rs:ms;
  if(!seg.some(s=>s.lvl))return '';
  const colour=l=>l?(typeof dbzHex==='function'?dbzHex(PW_LEVELS[l].dbz):'#4ade80'):'#64748b';
  const chips=seg.map((s,i)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;padding:3px 7px;border-radius:8px;border:1px solid ${colour(s.lvl)};background:rgba(255,255,255,0.04)"><b style="font-size:0.72em;color:var(--text-primary);white-space:nowrap">${PW_LEVELS[s.lvl].name}</b><span style="font-size:0.56em;color:var(--text-secondary);white-space:nowrap">${i?clock(s.lvl?s.start:s.start-1):'Now'}</span></span>`)
    .map((h,i)=>i?`<span style="display:inline-flex;align-items:center;gap:4px"><span style="color:var(--text-muted);font-size:0.8em">→</span>${h}</span>`:h).join('');
  const note=[radar?pwNearNote(rs,behind,clock):'',useRadar?pwPeakNote(rs,ms,clock):radar?'Radar shows no rain reaching you yet.':''].filter(Boolean).join(' ');
  return `<div id="nexthour-seq" style="margin:4px 0 7px"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:4px">${chips}</div>`
    +`<div style="font-size:0.74em;line-height:1.4;color:var(--text-primary);margin-top:5px">${useRadar?'Radar':'Model'}: ${pwSequenceText(seg,clock)}${note?' <span style="color:var(--text-secondary)">'+note+'</span>':''}</div></div>`;
}

function renderNextHour(){
  const page=document.getElementById('page-weather');if(!page)return;
  const p=S._pirate,mins=p&&p.data&&p.data.minutely&&p.data.minutely.data;
  // v8.13: card layout — under the sonar's readouts (Rain & Storms card)
  const slot=(typeof wxCardsOn==='function'&&wxCardsOn())?document.getElementById('sonar-nexthour-slot'):null;
  const host=slot?null:page.querySelector('[data-sec="rainbars"]');
  let block=document.getElementById('nexthour-block');
  const old=document.getElementById('nexthour-card');if(old)old.remove();
  if(!Array.isArray(mins)||!mins.length){if(block)block.remove();return}
  if(!block){block=document.createElement('div');block.id='nexthour-block'}
  // At the bottom of the 48-hour precipitation card. If that card is hidden, stand alone.
  if(slot){
    if(block.parentElement!==slot)slot.appendChild(block);
    block.className='';block.style.cssText='margin:8px 0 2px;padding:8px;background:var(--bg-elevated);border:1px solid var(--border-subtle);border-radius:10px';
  }else if(host){
    if(block.parentElement!==host||block.nextElementSibling)host.appendChild(block);
    block.className='';block.style.cssText='margin:10px 0 2px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.06)';
  }else{
    const hero=page.querySelector('.weather-hero');if(!hero)return;
    if(block.previousElementSibling!==hero)hero.after(block);
    block.className='card weather-section';block.dataset.sec='nexthour';block.style.cssText='padding:10px 10px 8px;margin-bottom:8px';
  }
  const sixty=mins.slice(0,61);
  const model=sixty.map(m=>Number(m.precipIntensity)||0);
  const peak=model.reduce((m,x)=>Math.max(m,x),0);
  const rc=S._rainClockData;
  const radar=rc&&rc.ready&&Array.isArray(rc.minutes)&&!rc.awaitingMotion&&rc.radarReady!==false?rc.minutes.slice(0,61).map(v=>Number(v)||0):null;
  const cmp=radar?pwCompare(radar,model):null;
  let radarNow=null;try{radarNow=typeof rainOverUserNow==='function'?rainOverUserNow():null}catch(e){}
  const summary=(p.data.minutely.summary||pwNextHourLine(sixty)).replace(/[<>&]/g,'');
  const age=Math.max(0,Math.round((Date.now()-p.fetchedAt)/60000));
  const cmpColor=!cmp?'':cmp.kind.startsWith('agree')?'var(--accent-green,#22c55e)':cmp.kind==='model-dry'?'#facc15':'#fb923c';
  const modelBars=sixty.map((m,i)=>{
    const v=model[i],h=pwBarHeight(v,peak),pr=Math.max(0.75,Math.min(1,Number(m.precipProbability)||0));
    const col=pwModelColor(v);
    return `<div title="${i} min · ${pwRateLabel(v)} ${v.toFixed(3)} in/h · about ${Math.round(pwRateToDbz(v))} dBZ" style="flex:1;display:flex;align-items:flex-end;height:100%"><div style="width:100%;height:${h?Math.max(4,Math.round(h*100)):3}%;border-radius:2px;background:${h?col:'rgba(255,255,255,0.08)'};opacity:${h?pr:1}"></div></div>`;
  }).join('');
  const radarStrip=radar?radar.map((v,i)=>`<div title="${i} min · radar ${Math.round(v)} dBZ" style="flex:1;height:100%;background:${_pwDbzColor(v)};border-radius:1px"></div>`).join(''):'';
  const ticks=[0,10,20,30,40,50,60].map(t=>`<span style="position:absolute;left:${(t/60*100).toFixed(1)}%;transform:translateX(${t===0?'0':t===60?'-100%':'-50%'})">${t===0?'Now':t+'m'}</span>`).join('');
  const t0=Date.now(),clock=m=>typeof fmtClock==='function'?fmtClock(new Date(t0+m*60000)):'+'+m+' min';
  let behind=null;try{const la=typeof lineArrivalEstimate==='function'&&!(rc&&rc.stale)?lineArrivalEstimate():null;behind=la&&la.behind||null}catch(e){}
  // minute 0 is the rain measured over you, the same figure the headline shows
  const seqHtml=pwSequenceHtml(radar&&radarNow&&radarNow.maxDbz?[radarNow.maxDbz,...radar.slice(1)]:radar,model,clock,behind);
  const lbl='font-size:0.58em;color:var(--text-muted);letter-spacing:.06em;text-transform:uppercase';
  block.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:baseline"><span style="${lbl}">☔ Next hour · minute by minute</span>
      <span style="font-size:0.62em;color:var(--text-muted)">${peak>=PW_WET?'Model peak '+pwRateLabel(peak).toLowerCase()+' · '+(peak<0.01?peak.toFixed(3):peak.toFixed(2))+' in/h':'Model: dry'}</span></div>
    ${seqHtml||`<div style="font-size:0.8em;color:var(--text-primary);margin:2px 0 4px">${radarNow?'Radar: '+String(radarNow.label||'rain').replace(/[<>&]/g,'')+' over you now. ':''}Model: ${summary}</div>`}
    ${cmp?`<div style="font-size:0.68em;color:${cmpColor};margin:0 0 6px">${cmp.kind.startsWith('agree')?'✓ ':'⚠ '}${cmp.text}</div>`:''}
    ${radar?`<div style="display:flex;align-items:center;gap:6px;margin-bottom:3px"><span style="${lbl};width:38px">Radar</span><div style="flex:1;display:flex;gap:1px;height:9px">${radarStrip}</div></div>`:''}
    <div style="display:flex;align-items:flex-end;gap:6px"><span style="${lbl};width:38px">Model</span><div style="flex:1;display:flex;gap:1px;align-items:flex-end;height:52px">${modelBars}</div></div>
    <div style="display:flex;gap:6px"><span style="width:38px"></span><div style="flex:1;position:relative;height:14px;margin-top:3px;font-size:0.6em;color:var(--text-muted)">${ticks}</div></div>
    <div style="font-size:0.56em;color:var(--text-muted);opacity:0.8;margin-top:2px">Radar: measured, moved along tracked storm motion · Model: Pirate Weather minute forecast, ${age<1?'just now':age+' min ago'}</div>
`;
  // v8.25: Pirate's summary says "rain" for whatever falls; name it by the observed type
  try{if(typeof precipKindNow==='function')ptypeApply(block,precipKindNow().kind)}catch(e){}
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
    if(page)new MutationObserver(()=>{if(S._pirate&&!document.getElementById('nexthour-block'))renderNextHour()}).observe(page,{childList:true});
  });
}
