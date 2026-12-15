// v8.14: Forecast card — one swipeable 48-hour timeline. Each hour is a column:
// time, weather icon, a line (temperature by default) drawn across the top, rain
// chance, a rain-amount bar (the Next Hour colours, which follow Settings) and
// the wind. Day dividers and the model's front passages are marked on it.
const FCT_COL=46,FCT_HOURS=48,FCT_LINE_H=64;
const FCT_LINES=[['temp','🌡️ Temp','temperature_2m','#fb923c'],['feels','🤗 Feels','apparent_temperature','#f472b6'],['dew','💧 Dew pt','dew_point_2m','#38bdf8'],['gust','🌬️ Gusts','wind_gusts_10m','#5eead4'],['pres','📉 Pressure','pressure_msl','#a78bfa']];

function _fctLine(){try{const v=localStorage.getItem('st_fcLine');if(FCT_LINES.some(l=>l[0]===v))return v}catch(e){}return 'temp'}
function fctSetLine(id){try{localStorage.setItem('st_fcLine',id)}catch(e){}renderForecastTimeline()}

// Value in the user's units, as a number (for the line) and as a label.
function _fctVal(kind,v){
  if(v==null||!Number.isFinite(Number(v)))return null;
  v=Number(v);
  if(kind==='temp'||kind==='feels'||kind==='dew')return typeof S!=='undefined'&&S.tempUnit===0?v*9/5+32:v;
  if(kind==='gust')return typeof kmhTo==='function'?Number(kmhTo(v,S.windUnit)):v/1.609;
  if(kind==='pres')return typeof S!=='undefined'&&S.presUnit===0?v*0.02953:S&&S.presUnit===2?v*0.75006:S&&S.presUnit===3?v*0.1:v;
  return v;
}
function _fctLabel(kind,v){
  if(v==null)return '';
  if(kind==='temp'||kind==='feels'||kind==='dew')return Math.round(v)+'°';
  if(kind==='pres')return typeof S!=='undefined'&&S.presUnit===0?v.toFixed(2):S&&S.presUnit===3?v.toFixed(1):Math.round(v)+'';
  return Math.round(v)+'';
}
// The 48 hourly indices starting at the current hour.
function fctWindow(h,now){
  if(!h||!Array.isArray(h.time))return [];
  now=now||Date.now();
  let i0=h.time.findIndex(t=>new Date(t).getTime()>now-3600000);
  if(i0<0)return [];
  const out=[];for(let i=i0;i<h.time.length&&out.length<FCT_HOURS;i++)out.push(i);
  return out;
}

// v8.24: at startup the call can land before the Forecast card exists or
// before the hourly forecast has arrived, and nothing asked again until the
// 10-minute refresh (the Cards view showed no timeline). Retry briefly instead.
let _fctRetry=0,_fctRetryT=null;
function _fctRetryLater(){
  if(_fctRetryT||_fctRetry>=20||typeof wxCardsOn!=='function'||!wxCardsOn())return;
  _fctRetry++;_fctRetryT=setTimeout(()=>{_fctRetryT=null;renderForecastTimeline()},1500);
}
function renderForecastTimeline(){
  const card=document.getElementById('wxc-fc');if(!card){_fctRetryLater();return}
  const body=card.querySelector('.wx-card-body');if(!body){_fctRetryLater();return}
  const h=typeof S!=='undefined'?S._hourlyData:null;
  const idx=fctWindow(h);
  let box=body.querySelector('.fct');
  if(!idx.length){if(box)box.remove();_fctRetryLater();return}
  _fctRetry=0;
  if(!box){box=document.createElement('div');box.className='fct';body.prepend(box)}
  const line=_fctLine(),L=FCT_LINES.find(l=>l[0]===line);
  const n=idx.length,W=n*FCT_COL;
  const vals=idx.map(i=>_fctVal(line,h[L[2]]&&h[L[2]][i]));
  const fin=vals.filter(v=>v!=null);
  const lo=Math.min(...fin),hi=Math.max(...fin),span=Math.max(hi-lo,line==='pres'?(S.presUnit===0?0.05:2):3);
  const y=v=>6+(1-(v-lo)/span)*(FCT_LINE_H-14);
  const pts=vals.map((v,k)=>v==null?null:[k*FCT_COL+FCT_COL/2,y(v)]);
  let path='',pen=false;pts.forEach(p=>{if(!p){pen=false;return}path+=(pen?' L':' M')+p[0].toFixed(1)+','+p[1].toFixed(1);pen=true});
  const labels=pts.map((p,k)=>p&&(k%3===0||vals[k]===hi||vals[k]===lo)?`<text x="${p[0]}" y="${Math.max(9,p[1]-5)}" font-size="10.5" font-weight="700" fill="${L[3]}" text-anchor="middle">${_fctLabel(line,vals[k])}</text>`:'').join('');
  // rain bars: same forward-only colours as Next Hour (which follow Settings)
  const mmIn=mm=>Math.max(0,Number(mm)||0)/25.4;
  const peakIn=Math.max(0.02,...idx.map(i=>mmIn(h.precipitation&&h.precipitation[i])));
  const totalMm=idx.reduce((a,i)=>a+(Number(h.precipitation&&h.precipitation[i])||0),0);
  const colour=v=>typeof pwModelColor==='function'?pwModelColor(v):'#28D028';
  const now=Date.now();
  // the model's front passages inside the window
  let fronts=[];
  try{const m=typeof _frontModelData==='function'?_frontModelData():null;const fp=m&&typeof frontPassages==='function'?frontPassages(m):null;
    if(fp)fronts=fp.events.filter(e=>e.type!=='weak'&&e.t>now-3600000)}catch(e){}
  const t0=new Date(h.time[idx[0]]).getTime();
  const fmtH=d=>{const hr=d.getHours();if(typeof _is24h==='function'&&_is24h())return String(hr).padStart(2,'0');return hr===0?'12a':hr<12?hr+'a':hr===12?'12p':(hr-12)+'p'};
  const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let cols='';
  idx.forEach((i,k)=>{
    const d=new Date(h.time[i]),hr=d.getHours();
    const isDay=h.is_day?h.is_day[i]===1:(hr>=7&&hr<18);
    const ic=typeof wmoIcon==='function'&&h.weather_code?wmoIcon(h.weather_code[i],isDay):'';
    const pp=h.precipitation_probability?h.precipitation_probability[i]:null;
    const pin=mmIn(h.precipitation&&h.precipitation[i]);
    const bh=pin>=0.001?Math.max(4,Math.round(Math.sqrt(pin/peakIn)*34)):2;
    const ws=h.wind_speed_10m?h.wind_speed_10m[i]:null,wd=h.wind_direction_10m?h.wind_direction_10m[i]:null;
    const wsTxt=ws!=null&&typeof kmhTo==='function'?Math.round(Number(kmhTo(ws,S.windUnit))):'';
    const div=hr===0?`<div class="fct-day"><em>${days[d.getDay()]}</em></div>`:'';
    cols+=`<div class="fct-col" data-t="${d.getTime()}">${div}<div class="fct-h">${k===0?'Now':fmtH(d)}</div><div class="fct-ic">${ic}</div><div class="fct-line"></div>`
      +`<div class="fct-pp">${pp!=null&&pp>=10?pp+'%':''}</div>`
      +`<div class="fct-bar"><i style="height:${bh}px;background:${pin>=0.001?colour(pin):'rgba(255,255,255,0.08)'}" title="${pin.toFixed(2)} in"></i></div>`
      +`<div class="fct-w">${wd!=null?`<span style="transform:rotate(${(Number(wd)+180)%360}deg)">↑</span>`:''}<br>${wsTxt}</div></div>`;
  });
  const frontMarks=fronts.map(e=>{const x=10+((e.t-t0)/3600000)*FCT_COL+FCT_COL/2;if(x<10||x>W+10)return '';
    const lbl=(e.type==='cold'?'❄️ Cold front ':'🌤️ Warm front ')+(typeof fmtClock==='function'?fmtClock(new Date(e.t)):'');
    return `<div class="fct-front ${e.type}" style="left:${x.toFixed(0)}px"><em>${lbl}</em></div>`}).join('');
  const unitLbl=line==='gust'?(typeof WIND_UNITS!=='undefined'?WIND_UNITS[S.windUnit]:'mph'):line==='pres'?['inHg','mb','mmHg','kPa'][S.presUnit||0]:'';
  const total=typeof fmtPrecip==='function'?fmtPrecip(totalMm):(totalMm/25.4).toFixed(2)+' in';
  const btns=FCT_LINES.map(l=>`<button type="button" class="${l[0]===line?'on':''}" onclick="fctSetLine('${l[0]}')">${l[1]}</button>`).join('');
  const html=`<div class="fct-top"><span>48 hours · swipe ←→</span><span>Rain total ${total}${unitLbl?' · line in '+unitLbl:''}</span></div>
    <div class="fct-scroll"><div class="fct-strip" style="width:${W+20}px">${cols}
      <svg class="fct-svg" width="${W}" height="${FCT_LINE_H}" style="left:10px"><path d="${path}" fill="none" stroke="${L[3]}" stroke-width="2.5" stroke-linejoin="round"/>${labels}</svg>${frontMarks}</div></div>
    <div class="wx-tabs fct-btns">${btns}</div>`;
  if(box._last!==html){
    const sc=box.querySelector('.fct-scroll'),left=sc?sc.scrollLeft:0;
    box._last=html;box.innerHTML=html;
    const sc2=box.querySelector('.fct-scroll');if(sc2)sc2.scrollLeft=left;
  }
}
// Tap a day in the daily forecast below to jump the timeline to it.
function fctJumpToDay(name){
  const box=document.querySelector('#wxc-fc .fct');if(!box)return false;
  const days=['sun','mon','tue','wed','thu','fri','sat'];
  const k=days.findIndex(d=>String(name).toLowerCase().startsWith(d));
  const today=/^(today|this|now|tonight|afternoon|evening)/i.test(name);
  const cols=[...box.querySelectorAll('.fct-col')];
  const col=today?cols[0]:cols.find(c=>{const d=new Date(Number(c.dataset.t));return d.getDay()===k&&d.getHours()===(k>=0?8:0)})||cols.find(c=>new Date(Number(c.dataset.t)).getDay()===k);
  if(!col)return false;
  const sc=box.querySelector('.fct-scroll');sc.scrollTo({left:col.offsetLeft-10,behavior:'smooth'});
  box.scrollIntoView({block:'nearest',behavior:'smooth'});
  return true;
}
if(typeof window!=='undefined'){
  Object.assign(window,{renderForecastTimeline,fctSetLine,fctJumpToDay,fctWindow});
  setInterval(()=>{if(!document.hidden)try{renderForecastTimeline()}catch(e){}},10*60000);   // keep "Now" current
  document.addEventListener('click',e=>{
    const wk=e.target.closest&&e.target.closest('#wxc-fc [data-sec="forecast"]');if(!wk)return;
    if(e.target.closest('button,a,summary,details[open] *'))return;
    const row=e.target.closest('[class*="day"],[class*="row"],.card,div');
    const txt=(row&&row.textContent||'').trim().split(/\s+/)[0];
    if(txt)fctJumpToDay(txt);
  });
}
