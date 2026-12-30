// v8.76: ONE speed test at launch, shared by every download (owner, Dec 30 2026: at the lodge
// the test took 7.2 s, winds aloft gave up after 5 s and the app blamed Open-Meteo).
//  netReady()      resolves when the launch test has answered, so data requests start on a
//                  link that is known to work. GPS does not wait for it.
//  netWaitMs(ms)   a time limit stretched to the measured speed. Up to 1.5 s: unchanged.
//  netTimeout(ms)  AbortSignal.timeout with that limit.
const NET_PING_MAX_MS=20000,NET_WAIT_MAX_MS=60000,NET_NORMAL_MS=1500;
let _netWaitRtt=null,_netReadyDone=false,_netReadyResolve=null;
const _netReadyP=new Promise(r=>{_netReadyResolve=r});
function netReady(){return _netReadyP}
function netIsReady(){return _netReadyDone}
// ms: the measured answer time; null = no answer at all (offline, or past the longest wait)
function netMeasured(ms,online){
  _netWaitRtt=ms!=null?ms:online?NET_PING_MAX_MS:null;   // offline keeps the normal limits: fail fast, use saved data
  if(!_netReadyDone){_netReadyDone=true;_netReadyResolve(_netWaitRtt)}
}
// A new server costs about three round trips (name, handshake, answer), and several
// downloads share the link at once. APP TUNING.
function netWaitMs(ms){
  if(_netWaitRtt==null||_netWaitRtt<=NET_NORMAL_MS)return ms;
  return Math.max(ms,Math.min(NET_WAIT_MAX_MS,Math.round(ms+3*_netWaitRtt)));
}
function netTimeout(ms){return AbortSignal.timeout(netWaitMs(ms))}
function netMeasuredSlow(){return _netWaitRtt!=null&&_netWaitRtt>NET_NORMAL_MS}
// The measure is RainViewer's radar list (needed anyway): a new server plus a small download,
// like most of what follows. This app's own site is asked too, so an outage at RainViewer
// cannot hold the launch: once it has answered, the list gets three times as long again (2.5 s
// at least), then the launch goes on. HEAD, because the service worker leaves that alone.
async function netPing(maxMs){
  const t0=performance.now(),ctrl=new AbortController(),to=setTimeout(()=>ctrl.abort(),maxMs);
  const took=()=>Math.round(performance.now()-t0);
  const list=fetch('https://api.rainviewer.com/public/weather-maps.json',{signal:ctrl.signal,cache:'no-store'})
    .then(async r=>{if(!r.ok)throw new Error('HTTP '+r.status);const text=await r.text();return{ms:took(),text}});
  const own=fetch('manifest.json?_ping='+Date.now(),{method:'HEAD',signal:ctrl.signal,cache:'no-store'})
    .then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return{ms:took()}});
  const listText=list.then(x=>x.text,()=>null);
  Promise.allSettled([list,own]).then(()=>clearTimeout(to));
  const backup=own.then(o=>new Promise(r=>{
    const t=setTimeout(()=>r(o),Math.max(2500,3*o.ms));
    list.catch(()=>{clearTimeout(t);r(o)});
  }));
  try{return{ms:(await Promise.any([list,backup])).ms,list:listText}}
  catch(e){throw(e&&e.errors&&e.errors[0])||e}
}
