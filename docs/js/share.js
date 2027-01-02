// v8.06: Share image. Builds a picture of the chosen tabs and sections, with the
// location shown in full, as the city only, or hidden, and opens the share sheet.
// A web page cannot block or detect screenshots, so this is the safe way to send
// a picture of the app. The capture library (html-to-image, MIT) loads on first use.
const SHARE_TABS=[['weather','🌤️ Weather'],['storms','🌩️ Storms'],['radar','📡 Radar'],['alerts','🚨 Alerts'],['station','🏠 Station']];
const _share={blob:null,url:null,busy:false,queued:false,timer:null,fontCSS:null,lib:null};
const SHARE_MAX_H=2400;   // css px kept from one section; the rest is cut
const SHARE_SEC_MS=25000; // give up on one section after this long
const SHARE_MAX_SHAPES=3000; // sections drawing more shapes than this (the hex grid) are left out

function _shareOpts(){
  let o={};try{o=JSON.parse(localStorage.getItem('st_shareOpts')||'{}')||{}}catch(e){}
  if(!Array.isArray(o.tabs))o.tabs=null;
  if(!o.off||typeof o.off!=='object')o.off={};
  if(o.loc!=='full')o.loc='hide'; // two choices: show all of it, or none of it
  if(typeof o.title!=='boolean')o.title=true;
  return o;
}
function _shareSave(o){try{localStorage.setItem('st_shareOpts',JSON.stringify(o))}catch(e){}}

// Replacements that remove the address (and exact coordinates) from text.
// Pure, so it can be tested: returns [[find, replace], ...], longest first.
// Hidden removes all of it: street, city, state and ZIP.
function shareRedactions(name,lat,lon,mode){
  if(mode==='full')return [];
  const out=[];
  const full=String(name||'').trim();
  if(full){
    out.push([full,'My location']);
    const parts=full.split(',').map(x=>x.trim()).filter(Boolean);
    for(let i=1;i<parts.length;i++)out.push([parts.slice(0,i+1).join(', '),'My location']);
    for(const pt of parts){
      out.push([pt,'•••']);
      for(const w of pt.split(/\s+/))if(/^\d{5}(-\d{4})?$/.test(w))out.push([w,'•••']); // ZIP inside "FL 32501"
    }
  }
  for(const v of [lat,lon]){
    if(!Number.isFinite(v))continue;
    for(let d=6;d>=3;d--){const s=v.toFixed(d);out.push([s,'••'])}
  }
  return out.filter(([f])=>f&&f.length>=2).sort((a,b)=>b[0].length-a[0].length);
}
function shareRedactText(text,reps){
  let t=String(text),hit=false;
  // Whole words only, so "FL" does not eat the start of "FLOOD".
  for(const [f,r] of reps){
    if(!t.includes(f))continue;
    const re=new RegExp('(^|[^A-Za-z0-9])'+f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![A-Za-z0-9])','g');
    const n=t.replace(re,(m,pre)=>pre+r);
    if(n!==t){t=n;hit=true}
  }
  return hit?t.replace(/(?:, ){2,}/g,', ').replace(/ · , /g,' · ').replace(/^, |, $/g,''):t;
}
// Title line for the picture.
function shareTitleLoc(name,mode){
  return mode==='full'?String(name||''):'';
}

function _shareLoadLib(){
  if(_share.lib)return _share.lib;
  // v8.32: one retry after a failed download (Dec 20: a single network blip
  // on the phone showed "capture library failed to load"); the service worker
  // now also keeps a copy for offline use.
  const load=(src,res,rej)=>{
    const s=document.createElement('script');s.src=src;
    s.onload=()=>window.htmlToImage?res(window.htmlToImage):rej(new Error('capture library missing'));
    s.onerror=()=>{s.remove();rej(new Error('capture library failed to load'))};
    document.head.appendChild(s);
  };
  _share.lib=new Promise((res,rej)=>{
    if(window.htmlToImage)return res(window.htmlToImage);
    const src='js/vendor/html-to-image.js?v=982';
    load(src,res,()=>setTimeout(()=>load(src+'&retry=1',res,e=>{_share.lib=null;rej(e)}),1500));
  });
  return _share.lib;
}

function _shareLabel(el,i){
  if(el.classList.contains('weather-hero'))return 'Current conditions';
  if(el.id==='radar-map'||el.querySelector&&el.querySelector('#radar-map'))return 'Radar map';
  const t=el.querySelector&&el.querySelector('.card-title,.sec-title,.section-title,h2,h3,h4');
  let s=(t?t.textContent:el.textContent||'').replace(/\s+/g,' ').trim();
  if(!s)s='Section '+(i+1);
  return s.length>42?s.slice(0,40)+'…':s;
}
function _shareKey(el,i){
  return (el.dataset&&(el.dataset.sec||el.dataset.alertSec))||el.id||((el.className||'').toString().split(' ')[0]+'#'+i);
}
// Top-level blocks of a tab that have something in them.
function _shareSections(tab){
  const page=document.getElementById('page-'+tab);if(!page)return [];
  const out=[];
  [...page.children].forEach((el,i)=>{
    if(el.classList.contains('welcome-screen'))return;
    if(el.style&&el.style.display==='none')return;
    const hasText=(el.textContent||'').trim().length>0,hasGfx=!!(el.querySelector&&el.querySelector('canvas,svg,img,.leaflet-container'));
    if(!hasText&&!hasGfx)return;
    out.push({el,key:_shareKey(el,i),label:_shareLabel(el,i),heavy:el.querySelectorAll('path,polygon,polyline,circle,rect,line,use').length>SHARE_MAX_SHAPES,
      controls:!!el.querySelector('select')});
  });
  return out;
}

function openShareImage(){
  if(!Number.isFinite(S.lat)){if(typeof toast==='function')toast('Set a location first');return}
  let m=document.getElementById('share-modal');
  if(!m){
    m=document.createElement('div');m.id='share-modal';
    m.style.cssText='position:fixed;inset:0;z-index:10001;background:#05080f;display:flex;flex-direction:column;color:var(--text-primary)';
    m.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:space-between;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;border-bottom:1px solid var(--border-subtle);flex-shrink:0">
        <button onclick="closeShareImage()" aria-label="Close" style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,0.06);border:1px solid var(--border-subtle);color:var(--text-muted);font-size:1.05em;cursor:pointer">✕</button>
        <span style="font-weight:700">📤 Share image</span><span style="width:34px"></span>
      </div>
      <div style="flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px">
        <div id="share-preview" style="display:flex;justify-content:center;align-items:flex-start;min-height:160px;max-height:46vh;overflow:auto;background:rgba(255,255,255,0.03);border:1px solid var(--border-subtle);border-radius:12px;padding:8px"></div>
        <div class="setting-heading" style="margin-top:14px">Location in picture</div>
        <div class="seg-row" id="share-loc" style="margin:6px 0 4px">
          <button class="mini-btn" data-v="full" onclick="shareSet('loc','full')">Show</button>
          <button class="mini-btn" data-v="hide" onclick="shareSet('loc','hide')">Hidden</button>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:0.85em;margin:8px 0"><input type="checkbox" id="share-title" onchange="shareSet('title',this.checked)"> Title bar with time</label>
        <div class="setting-heading" style="margin-top:10px">Tabs</div>
        <div id="share-tabs" style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0"></div>
        <div class="setting-heading" style="margin-top:10px">Sections</div>
        <div id="share-secs" style="margin:6px 0 80px"></div>
      </div>
      <div style="padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--border-subtle);flex-shrink:0">
        <button id="share-go" onclick="shareImageNow()" style="width:100%;padding:12px;border-radius:12px;border:none;background:var(--accent-blue,#3b82f6);color:#fff;font-weight:700;font-size:1em;cursor:pointer">Share</button>
      </div>`;
    document.body.appendChild(m);
  }
  m.style.display='flex';
  const o=_shareOpts();
  if(!o.tabs||!o.tabs.length){o.tabs=[SHARE_TABS.some(t=>t[0]===S.activePage)?S.activePage:'weather'];_shareSave(o)}
  _shareRenderOpts();
  _shareSchedule(0);
}
function closeShareImage(){
  const m=document.getElementById('share-modal');if(m)m.style.display='none';
  if(_share.url){URL.revokeObjectURL(_share.url);_share.url=null}
  _share.blob=null;
}
function shareSet(k,v){const o=_shareOpts();o[k]=v;_shareSave(o);_shareRenderOpts();_shareSchedule()}
function shareToggleTab(tab){
  const o=_shareOpts();let t=o.tabs||[];
  t=t.includes(tab)?t.filter(x=>x!==tab):SHARE_TABS.map(x=>x[0]).filter(x=>x===tab||t.includes(x));
  if(!t.length)return;
  o.tabs=t;_shareSave(o);_shareRenderOpts();_shareSchedule();
}
// Sections left out until the person changes them. On the Radar tab only the
// map is on at first; the rest are controls.
function _shareOff(tab,o){
  if(Array.isArray(o.off[tab]))return o.off[tab];
  if(tab==='radar')return _shareSections(tab).filter(s=>s.label!=='Radar map').map(s=>s.key);
  return _shareSections(tab).filter(s=>s.controls).map(s=>s.key); // sort / filter rows
}
function shareToggleSec(tab,key,on){
  const o=_shareOpts();const off=new Set(_shareOff(tab,o));
  if(on)off.delete(key);else off.add(key);
  o.off[tab]=[...off];_shareSave(o);_shareSchedule();
}
function _shareBtnStyle(b,on){
  b.style.background=on?'rgba(0,229,255,0.15)':'rgba(255,255,255,0.04)';
  b.style.borderColor=on?'var(--accent-cyan)':'var(--border-subtle)';
  b.style.color=on?'var(--accent-cyan)':'var(--text-muted)';
}
function _shareRenderOpts(){
  const o=_shareOpts();
  document.querySelectorAll('#share-loc button').forEach(b=>_shareBtnStyle(b,b.dataset.v===o.loc));
  const tc=document.getElementById('share-title');if(tc)tc.checked=o.title;
  const tabsEl=document.getElementById('share-tabs');
  tabsEl.innerHTML=SHARE_TABS.filter(([t])=>_shareSections(t).length).map(([t,l])=>`<button class="mini-btn" data-t="${t}" onclick="shareToggleTab('${t}')" style="border:1px solid">${l}</button>`).join('');
  tabsEl.querySelectorAll('button').forEach(b=>_shareBtnStyle(b,o.tabs.includes(b.dataset.t)));
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const reps=shareRedactions(S.locName,S.lat,S.lon,o.loc);
  let h='';
  for(const t of o.tabs){
    const secs=_shareSections(t);if(!secs.length)continue;
    const off=new Set(_shareOff(t,o));
    h+=`<div style="font-size:0.72em;color:var(--text-muted);margin:8px 0 2px;text-transform:uppercase;letter-spacing:.05em">${esc((SHARE_TABS.find(x=>x[0]===t)||[t,t])[1])}</div>`;
    h+=secs.map(s=>s.heavy
      ?`<label style="display:flex;align-items:center;gap:8px;padding:7px 2px;border-bottom:1px solid rgba(255,255,255,0.05);font-size:0.85em;opacity:0.5"><input type="checkbox" disabled> <span>${esc(shareRedactText(s.label,reps))} <span class="text-xxs-muted">(too large to include)</span></span></label>`
      :`<label style="display:flex;align-items:center;gap:8px;padding:7px 2px;border-bottom:1px solid rgba(255,255,255,0.05);font-size:0.85em"><input type="checkbox" ${off.has(s.key)?'':'checked'} onchange="shareToggleSec('${t}','${esc(s.key).replace(/'/g,'')}',this.checked)"> <span>${esc(shareRedactText(s.label,reps))}</span></label>`).join('');
  }
  document.getElementById('share-secs').innerHTML=h||'<div class="text-xxs-muted">Nothing to share on these tabs yet.</div>';
}
function _shareSchedule(ms){
  clearTimeout(_share.timer);
  _share.timer=setTimeout(_shareBuild,ms==null?350:ms);
}

// Show one tab under the (opaque) share screen so it can be measured and drawn.
function _shareShowTab(tab){
  const pages=[...document.querySelectorAll('.section-page')];
  const was=pages.map(p=>[p,p.classList.contains('visible')]);
  pages.forEach(p=>p.classList.toggle('visible',p.id==='page-'+tab));
  return ()=>was.forEach(([p,v])=>p.classList.toggle('visible',v));
}
function _shareRedactDom(root,reps){
  const undo=[];if(!reps.length)return ()=>{};
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){
    const v=n.nodeValue;if(!v||!v.trim())continue;
    const r=shareRedactText(v,reps);
    if(r!==v){undo.push([n,v]);n.nodeValue=r}
  }
  root.querySelectorAll('input').forEach(i=>{const v=i.value,r=shareRedactText(v,reps);if(v&&r!==v){undo.push([i,v,1]);i.value=r}});
  return ()=>undo.forEach(([n,v,isInput])=>{if(isInput)n.value=v;else n.nodeValue=v});
}
const _shareTimed=pr=>Promise.race([pr,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timed out')),SHARE_SEC_MS))]);
// Canvases, pictures and videos in a section that can be copied without
// tainting the picture (other sites' images that do not allow it are left out).
function _shareMedia(el,bad,cut){
  const probe=document.createElement('canvas');probe.width=probe.height=1;
  const pg=probe.getContext('2d');
  return [...el.querySelectorAll('canvas,img,video')].filter(m=>{
    if(bad.has(m)||!m.getClientRects().length||m.classList.contains('leaflet-tile'))return false;   // map tiles stay under the markers
    const r=m.getBoundingClientRect();
    if(r.width<2||r.height<2||r.top>cut)return false;
    if(m.tagName==='IMG'&&!(m.complete&&m.naturalWidth))return false;
    if(m.tagName==='VIDEO'&&m.readyState<2)return false;
    if(getComputedStyle(m).visibility==='hidden'||Number(getComputedStyle(m).opacity)===0)return false;
    try{pg.clearRect(0,0,1,1);pg.drawImage(m,0,0,1,1);pg.getImageData(0,0,1,1);return true}catch(e){return false}
  });
}
function _sharePaintMedia(shot,el,r,media){
  const g=shot.getContext('2d'),k=shot.width/r.width;
  for(const m of media){
    const q=m.getBoundingClientRect();
    try{g.drawImage(m,(q.left-r.left)*k,(q.top-r.top)*k,q.width*k,q.height*k)}catch(e){}
  }
}
const _shareFrame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));

async function _shareCaptureTab(lib,tab,o,reps){
  const restoreTab=_shareShowTab(tab);
  const page=document.getElementById('page-'+tab);
  const restoreText=_shareRedactDom(page,reps);
  const shots=[];
  // The drive line leads to the door. It comes off the map itself when the location is
  // hidden: the copy takes drawn lines as one piece, so leaving them out there fails.
  const noDrive=o.loc==='hide'&&typeof driveHide==='function';
  try{
    if(noDrive)driveHide(true);
    await _shareFrame();
    if(tab==='radar'&&S.map){try{S.map.invalidateSize()}catch(e){}await new Promise(r=>setTimeout(r,900))}
    const off=new Set(_shareOff(tab,o));
    const bg=getComputedStyle(document.body).backgroundColor||'#05080f';
    // A canvas drawn from another site's pictures cannot be copied; leave it out.
    const bad=new Set();
    page.querySelectorAll('canvas').forEach(c=>{try{c.toDataURL()}catch(e){bad.add(c)}});
    for(const s of _shareSections(tab)){
      if(off.has(s.key)||s.heavy)continue;
      const r=s.el.getBoundingClientRect();if(r.width<4||r.height<4)continue;
      // Long lists (thousands of storm cards) are cut at SHARE_MAX_H: nodes that
      // start below it are never copied, which keeps the capture quick.
      const cut=r.top+SHARE_MAX_H,tall=r.height>SHARE_MAX_H;
      const opts={pixelRatio:2,backgroundColor:bg,cacheBust:false,
        imagePlaceholder:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',
        filter:n=>{
          if(bad.has(n)||(n.classList&&n.classList.contains('leaflet-control-container')))return false;
          // Closed drop-downs: keep the heading, skip what is folded inside.
          const par=n.parentElement;
          if(par&&par.tagName==='DETAILS'&&!par.open&&n.tagName!=='SUMMARY')return false;
          if(n.nodeType===1&&n.getClientRects){
            // Hidden parts (collapsed storm groups, closed menus) are not drawn anyway.
            if(!n.getClientRects().length&&!(n instanceof SVGElement))return false;
            if(tall&&n.getBoundingClientRect().top>cut)return false;
          }
          return true;
        }};
      if(tall){opts.height=SHARE_MAX_H;opts.style={maxHeight:SHARE_MAX_H+'px',overflow:'hidden'}}
      if(_share.fontCSS!=null)opts.fontEmbedCSS=_share.fontCSS;
      // Pictures and drawn canvases (the radar sonar, icons) are painted onto
      // the shot directly: iPhone Safari leaves them blank inside the copied page.
      const media=_shareMedia(s.el,bad,tall?cut:Infinity);
      media.forEach(m=>{m._stVis=m.style.visibility;m.style.visibility='hidden'});
      const t0=performance.now();
      try{
        if(_share.fontCSS==null){try{_share.fontCSS=await lib.getFontEmbedCSS(s.el)}catch(e){_share.fontCSS=''}opts.fontEmbedCSS=_share.fontCSS}
        shots.push(await _shareTimed(lib.toCanvas(s.el,opts)));
        console.log('[Share] '+tab+' · '+s.label.slice(0,24)+' '+Math.round(performance.now()-t0)+' ms'+(tall?' (cut)':''));
      }catch(e){
        if(e&&e.message==='timed out'){console.warn('[Share] section timed out',s.label);continue}
        try{opts.skipFonts=true;delete opts.fontEmbedCSS;shots.push(await _shareTimed(lib.toCanvas(s.el,opts)))}
        catch(e2){console.warn('[Share] section skipped',s.label,e2&&e2.message)}
      }finally{media.forEach(m=>{m.style.visibility=m._stVis||''})}
      if(shots.length&&media.length)_sharePaintMedia(shots[shots.length-1],s.el,r,media);
    }
  }finally{restoreText();restoreTab();if(noDrive)driveHide(false)}
  return shots;
}

// v8.51: the official alerts in effect go on every picture — the alert bar is not
// part of any tab, so a shared picture used to leave out a Flood Watch.
function shareAlertLines(alerts,unknown,now){
  const t=now||Date.now(),seen=new Set(),out=[];
  const list=typeof sortAlertsForTicker==='function'?sortAlertsForTicker(alerts||[],t):(alerts||[]);
  for(const a of list){
    const p=a.properties||a,ev=String(p.event||'').trim(),end=new Date(p.ends||p.expires||NaN);
    if(!ev||end.getTime()<=t||seen.has(ev))continue;seen.add(ev);
    const day=!isNaN(end)&&end.toDateString()!==new Date(t).toDateString()?end.toLocaleDateString([],{weekday:'short'})+' ':'';
    out.push({text:ev+(isNaN(end)?'':' · until '+day+(typeof fmtClock==='function'?fmtClock(end):end.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}))),
      color:/warning/i.test(ev)?'#ff6b6b':/watch/i.test(ev)?'#fbbf24':'#7dd3fc'});
  }
  if(unknown)out.unshift({text:"Official alerts couldn't be loaded — check weather.gov",color:'#fbbf24'});
  const MAX=5;return out.length>MAX?[...out.slice(0,MAX-1),{text:'+'+(out.length-MAX+1)+' more official alerts',color:'#c9d6ea'}]:out;
}
function _shareCompose(shots,o){
  const pr=2,pad=10*pr,gap=8*pr;
  const W=Math.max(360*pr,...shots.map(c=>c.width))+pad*2;
  let unk=false;try{unk=typeof nwsAlertsUnknown==='function'&&nwsAlertsUnknown()}catch(e){}
  const al=shareAlertLines(S.alerts,unk),alH=al.length?(al.length*20+14)*pr:0;
  const titleH=o.title?64*pr:0,footH=26*pr;
  let H=titleH+(alH?pad+alH:0)+pad+shots.reduce((a,c)=>a+c.height+gap,0)+footH;
  // iPhone canvases top out near 16.7 million pixels.
  const k=Math.min(1,Math.sqrt(16e6/(W*H)));
  const cv=document.createElement('canvas');cv.width=Math.round(W*k);cv.height=Math.round(H*k);
  const g=cv.getContext('2d');g.scale(k,k);
  const grd=g.createLinearGradient(0,0,0,H);grd.addColorStop(0,'#0a1328');grd.addColorStop(1,'#05080f');
  g.fillStyle=grd;g.fillRect(0,0,W,H);
  const font=(w,s)=>w+' '+(s*pr)+'px Inter,-apple-system,system-ui,sans-serif';
  if(o.title){
    g.fillStyle='#00e5ff';g.font=font(800,19);g.textBaseline='top';
    g.fillText('⚡ StormTracker',pad,14*pr);
    const loc=shareTitleLoc(S.locName,o.loc);
    const when=new Date().toLocaleString([], {weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
    g.fillStyle='#c9d6ea';g.font=font(600,12.5);
    g.fillText((loc?loc+' · ':'')+when,pad,40*pr,W-pad*2);
  }
  let y=titleH+pad;
  if(alH){
    g.fillStyle='rgba(251,191,36,0.10)';g.strokeStyle='rgba(251,191,36,0.55)';g.lineWidth=pr;
    g.fillRect(pad,y,W-pad*2,alH);g.strokeRect(pad,y,W-pad*2,alH);
    g.font=font(700,12.5);g.textBaseline='middle';
    al.forEach((a,i)=>{g.fillStyle=a.color;g.fillText('⚠️ '+a.text,pad+10*pr,y+(7+10+i*20)*pr,W-pad*2-20*pr)});
    y+=alH+pad;
  }
  for(const c of shots){g.drawImage(c,Math.round((W-c.width)/2),y);y+=c.height+gap}
  g.fillStyle='rgba(201,214,234,0.55)';g.font=font(500,10.5);g.textBaseline='middle';
  g.fillText('capflyingfun.github.io/StormTracker',pad,H-footH/2);
  return cv;
}

async function _shareBuild(){
  if(_share.busy){_share.queued=true;return}
  const m=document.getElementById('share-modal');if(!m||m.style.display==='none')return;
  _share.busy=true;
  const prev=document.getElementById('share-preview'),go=document.getElementById('share-go');
  prev.innerHTML='<div class="text-xxs-muted" style="padding:40px 0">Building picture…</div>';
  go.disabled=true;go.style.opacity='0.6';
  try{
    const lib=await _shareLoadLib();
    const o=_shareOpts();
    const reps=shareRedactions(S.locName,S.lat,S.lon,o.loc);
    let shots=[];
    for(const t of SHARE_TABS.map(x=>x[0]).filter(t=>o.tabs.includes(t)))shots=shots.concat(await _shareCaptureTab(lib,t,o,reps));
    if(!shots.length){prev.innerHTML='<div class="text-xxs-muted" style="padding:40px 0">Pick at least one section.</div>';_share.blob=null;return}
    const cv=_shareCompose(shots,o);
    const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
    if(!blob)throw new Error('could not make the picture');
    if(_share.url)URL.revokeObjectURL(_share.url);
    _share.blob=blob;_share.url=URL.createObjectURL(blob);
    prev.innerHTML=`<img src="${_share.url}" alt="Share preview" style="width:100%;max-width:300px;height:auto;border-radius:8px">`;
    go.disabled=false;go.style.opacity='1';
  }catch(e){
    console.warn('[Share]',e);_share.blob=null;
    prev.innerHTML='<div class="text-xxs-muted" style="padding:40px 0">Could not build the picture ('+String(e&&e.message||e).replace(/[<>&]/g,'')+').</div>';
  }finally{
    _share.busy=false;
    if(_share.queued){_share.queued=false;_shareSchedule(0)}
  }
}

// Called straight from the tap, with the picture already made, so the iPhone
// share sheet is allowed to open.
function shareImageNow(){
  const b=_share.blob;if(!b)return;
  const d=new Date(),p=n=>String(n).padStart(2,'0');
  const file=new File([b],`StormTracker-${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.png`,{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){
    navigator.share({files:[file],title:'StormTracker'}).catch(e=>{if(e&&e.name!=='AbortError'&&typeof toast==='function')toast('Share failed')});
    return;
  }
  const a=document.createElement('a');a.href=_share.url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();
}
if(typeof window!=='undefined'){Object.assign(window,{openShareImage,closeShareImage,shareSet,shareToggleTab,shareToggleSec,shareImageNow})}
