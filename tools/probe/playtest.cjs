// StormTracker live play-test — runs on a GitHub Actions runner (open
// internet), drives the app like a player and saves screenshots + a report.
//
//   node tools/probe/playtest.cjs <request.json> <outDir>
//
// request.json:
//   target  "live"   = https://capflyingfun.github.io/StormTracker/ (what users run)
//           "branch" = this checkout's docs/, served locally at /StormTracker/
//   places  what to TYPE into the location search (first suggestion is tapped)
//   zooms   sonar zoom levels to step to with the ＋/ー buttons
//   tabs    weather | radar | storms | alerts | ...
//   sizes   phone | phone-land | tablet | desktop
//   timezone IANA zone for the browser clock (default America/Chicago) —
//            runners are UTC, which put 2 AM on the Rain Clock at 8 PM local
// Nothing here talks to a mock: every byte of weather is real and current.
const fs=require('fs'),path=require('path'),http=require('http');
const {chromium}=require(process.env.PW_DIR?path.join(process.env.PW_DIR,'node_modules/playwright'):'playwright');
const req=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const OUT=process.argv[3];fs.mkdirSync(OUT,{recursive:true});
const SIZES={phone:[393,852,2,true],'phone-land':[932,430,2,true],tablet:[1180,820,2,true],desktop:[1920,1080,1,false]};
const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

function serveDocs(){
  const ROOT=path.resolve(__dirname,'../../docs');
  const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.ico':'image/x-icon','.mp4':'video/mp4'};
  return new Promise(res=>{const s=http.createServer((q,r)=>{
    let u=decodeURIComponent(q.url.split('?')[0]);
    if(!u.startsWith('/StormTracker/')){r.writeHead(302,{Location:'/StormTracker/'});return r.end()}
    let f=path.join(ROOT,u.slice('/StormTracker/'.length));
    if(!f.startsWith(ROOT)){r.writeHead(403);return r.end()}
    if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
    fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});r.end(b)});
  }).listen(0,()=>res({url:`http://127.0.0.1:${s.address().port}/StormTracker/`,close:()=>s.close()}))});
}

(async()=>{
  const target=req.target==='branch'?'branch':'live';
  const srv=target==='branch'?await serveDocs():null;
  const URL_=srv?srv.url:'https://capflyingfun.github.io/StormTracker/';
  const zooms=(req.zooms||[80]).map(Number);
  const tabs=req.tabs||['weather'];
  const report={target,url:URL_,startedUtc:new Date().toISOString(),note:req.note||'',runs:[]};
  // ── home-address privacy (see @home below) ──
  // Every form of the address that can show up is collected: the typed secret,
  // the search suggestion that was tapped and the app's own location name, each
  // with and without the house number and with street-type abbreviations
  // (Lane/Ln …). Home coordinates are rounded to 1 decimal (~7 mi) wherever they appear.
  const homeSecrets=[],homeNames=new Set(),homeCoords=[];
  const _esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const _SUF=[['lane','ln'],['street','st'],['road','rd'],['drive','dr'],['avenue','ave'],['court','ct'],['boulevard','blvd'],['circle','cir'],['place','pl'],['terrace','ter'],['parkway','pkwy'],['highway','hwy'],['trail','trl'],['way','wy']];
  function addHomeName(str){
    const street=String(str||'').split(',')[0].trim();if(street.length<4)return;
    const forms=new Set([street]);
    for(const [a,b] of _SUF){const re=new RegExp('\\b('+a+'|'+b+')\\.?$','i');if(re.test(street)){forms.add(street.replace(re,a));forms.add(street.replace(re,b))}}
    for(const f of [...forms]){const noNum=f.replace(/^\d+[a-z]?\s+/i,'');if(noNum!==f)forms.add(noNum);const num=(f.match(/^\d+/)||[])[0];if(num&&num.length>=3)homeNames.add(num)}
    for(const f of forms)if(f.length>=4){homeNames.add(f);homeNames.add(encodeURIComponent(f));homeNames.add(f.replace(/\s+/g,'+'))}
  }
  function redactHome(text){
    let t=String(text);
    const names=[...homeNames].sort((x,y)=>y.length-x.length);
    for(const v of names){
      t=/^\d+$/.test(v)?t.replace(new RegExp('(^|[^0-9.])'+v+'(?![0-9])','g'),'$1[home]'):t.replace(new RegExp(_esc(v),'gi'),'[home]');
    }
    for(const [la,lo] of homeCoords){
      // logged request URLs carry lat/lon and bounding boxes centred on the house
      t=t.replace(/(https?:\/\/[^\s"'`?]+)\?[^\s"'`)\]]*/g,'$1?[query hidden]');
      // 1 decimal (~7 mi, city level); 2 decimals (~1/2 mi) was too close to the house
      t=t.replace(/-?\d{1,3}\.\d{2,}/g,m=>{const v=+m;return (Math.abs(v-la)<0.05||Math.abs(v-lo)<0.05)?v.toFixed(1):m});
    }
    return t;
  }
  // Optional raw API checks from the runner's network: {"fetch":["url",...]}
  report.fetch=[];
  let _fi=0;for(const u of (req.fetch||[])){try{const r=await fetch(u,{headers:{'User-Agent':'StormTracker-playtest','Accept':'application/geo+json, application/json;q=0.9, */*;q=0.5'}});const raw=await r.text();if(req.fetchSave)fs.writeFileSync(path.join(OUT,'fetch-'+(_fi++)+'.json'),raw);const t=raw.replace(/\s+/g,' ');
    const cnt=(req.fetchCount||[]).map(k=>k+'×'+(t.split(k).length-1)).join(' ');report.fetch.push({url:u,status:r.status,body:(cnt?'['+cnt+'] ':'')+t.slice(0,300)})}catch(e){report.fetch.push({url:u,error:e.message})}}
  const b=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{});
  for(const sizeName of (req.sizes||['phone'])){
    const [w,h,dpr,touch]=SIZES[sizeName]||SIZES.phone;
    for(const place of (req.places||['Pensacola, FL'])){
      // "@home" = the owner's address from the HOME_ADDRESS Actions secret. The
      // results branch is public, so a home run never shows the address: the
      // screenshots of the typed search are skipped, the header location line
      // is masked, coordinates are rounded to ~0.5 mi, and every text output is
      // scrubbed (see redactHome).
      const isHome=place==='@home';
      const typed=isHome?String(process.env.HOME_ADDRESS||'').trim():place;
      if(isHome&&!typed){report.runs.push({place:'home (private)',size:sizeName,shots:[],consoleErrors:[],failedRequests:[],steps:['HOME_ADDRESS secret not available; skipped']});continue}
      if(isHome){homeSecrets.push(typed);addHomeName(typed)}
      const tag=`${isHome?'home':slug(place)}-${sizeName}`,run={place:isHome?'home (private)':place,size:sizeName,shots:[],consoleErrors:[],failedRequests:[],steps:[],home:isHome};
      report.runs.push(run);
      const step=s=>{s=redactHome(s);run.steps.push(s);console.log(`[${tag}] ${s}`)};
      const shot=async(name,el)=>{const f=`${tag}-${name}.png`;try{
        if(isHome&&/^0[01]-/.test(name))return;                       // the typed address is on screen
        const mask=isHome?[p.locator('#status-text'),p.locator('#location-input'),p.locator('.loc-sug-item')]:[];
        if(el){const e=await p.$(el);if(!e){step('no element '+el);return}await e.scrollIntoViewIfNeeded();await e.screenshot({path:path.join(OUT,f),mask})}
        else await p.screenshot({path:path.join(OUT,f),mask});run.shots.push(f)}catch(e){step('shot '+name+' failed: '+e.message)}};
      const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr,isMobile:touch,hasTouch:touch,serviceWorkers:'block',timezoneId:req.timezone||'America/Chicago',
        userAgent:touch?'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1':undefined});
      // A first-time visitor who has already said "no thanks" to GPS and the
      // tour, with the scan range opened up far enough for the widest zoom.
      const maxZ=Math.max(...zooms);
      await ctx.addInitScript(({r,ls})=>{try{localStorage.setItem('st_skipTutorial','1');localStorage.setItem('st_tutorialSeen','1');localStorage.setItem('st_autoGps','0');
        if(r>80)localStorage.setItem('st_scanRadius',String(Math.min(200,Math.ceil(r/20)*20)));
        for(const k in (ls||{}))localStorage.setItem(k,String(ls[k]))}catch(e){}},{r:maxZ,ls:req.localStorage||{}});   // req.localStorage: preset settings (e.g. a layout)
      const p=await ctx.newPage();
      // Dec 23: every fresh probe browser pulled the 361-point pressure grid through our
      // shared weather worker and used up its daily budget. Grids now get a 404 from it,
      // which the app treats as "no shared cache here" and asks Open-Meteo directly.
      await p.route('**/stormtracker-proxy*/weather',rt=>{let n=0;try{n=(new URLSearchParams(JSON.parse(rt.request().postData()).query).get('latitude')||'').split(',').length}catch(e){}
        return n>1?rt.fulfill({status:404,headers:{'Access-Control-Allow-Origin':'*'},body:''}):rt.continue()});
      p.on('console',m=>{const t=m.text();if(m.type()==='error')run.consoleErrors.push(t.slice(0,300));else if((req.logMatch&&new RegExp(req.logMatch).test(t)))run.steps.push('log: '+t.slice(0,240))});
      p.on('pageerror',e=>run.consoleErrors.push('PAGEERROR '+e.message.slice(0,300)));
      p.on('response',async r=>{if(r.status()<400)return;let why='';
        try{if(r.status()<500&&/json|text/.test(r.headers()['content-type']||''))why=' → '+(await r.text()).replace(/\s+/g,' ').slice(0,240)}catch(e){}
        run.failedRequests.push(r.status()+' '+r.url().slice(0,700)+why)});
      p.on('requestfailed',r=>run.failedRequests.push('FAIL '+(r.failure()||{}).errorText+' '+r.url().slice(0,160)));
      const t0=Date.now();
      await p.goto(URL_,{waitUntil:'load',timeout:60000});await sleep(4000);
      await shot('00-landing');
      // ── type the location like a player ──
      await p.evaluate(()=>{const o=document.getElementById('loc-overlay');if(o&&getComputedStyle(o).display==='none'&&typeof toggleLocOverlay==='function')toggleLocOverlay(true)});
      await sleep(600);
      const inp=p.locator('#location-input');
      await inp.click().catch(()=>{});await inp.fill('');await inp.type(typed,{delay:70});
      let picked=false;
      try{await p.waitForSelector('.loc-sug-item',{timeout:15000});await shot('01-suggestions');
        const first=await p.locator('.loc-sug-item').first().innerText();if(isHome)addHomeName(first.replace(/\s+/g,' '));await p.locator('.loc-sug-item').first().click();picked=true;step('tapped suggestion: '+first.replace(/\s+/g,' '))}
      catch(e){step('no suggestions in 15s — pressing Enter');await inp.press('Enter')}
      try{await p.waitForFunction(()=>typeof S==='object'&&S.lat,null,{timeout:20000})}catch(e){step('location never set')}
      if(isHome){try{const h=await p.evaluate(()=>({n:S.locName,la:S.lat,lo:S.lon}));addHomeName(h.n);if(Number.isFinite(h.la))homeCoords.push([h.la,h.lo])}catch(e){}}
      // ── let the real data land: weather + radar scan ──
      try{await p.waitForFunction(()=>S._rawScanPts!==undefined&&!!S.scanTime&&!S._fullScanActive,null,{timeout:75000});step('radar scan finished')}catch(e){step('radar scan not finished after 75s')}   // Dec 23: an empty array mid-scan used to pass, and a slow scan read as 0 pts
      try{await p.waitForFunction(()=>{const a=document.getElementById('app-loading');return !a||getComputedStyle(a).display==='none'},null,{timeout:60000});step('startup screen gone')}
      catch(e){step('STILL on startup screen after 60s: '+(await p.evaluate(()=>(document.getElementById('boot-steps')||{}).innerText||'').catch(()=>'')).replace(/\s+/g,' '))}
      await sleep(8000);
      run.state=await p.evaluate(()=>{const g=(f)=>{try{return f()}catch(e){return null}};return{
        lat:g(()=>S.lat),lon:g(()=>S.lon),name:g(()=>(document.querySelector('.loc-name,#loc-name,#location-name')||{}).textContent),
        scanRadius:g(()=>S.scanRadius),rawScanPts:g(()=>S._rawScanPts&&S._rawScanPts.length),
        maxDbz:g(()=>S._rawScanPts&&S._rawScanPts.reduce((m,p)=>Math.max(m,p.dbz),0)),
        radarSource:g(()=>S.radarSource||S.radarSrc||null),wxSource:g(()=>S.weather&&S.weather._source),pill:g(()=>(document.getElementById('header-storm-count')||{}).textContent),inboundMax:g(()=>Array.isArray(S._inboundShown)&&S._inboundShown.length?Math.max(...S._inboundShown.map(x=>x.dbz)):null),directMax:g(()=>S._stormTiers&&S._stormTiers.direct&&S._stormTiers.direct.length?Math.max(...S._stormTiers.direct.map(x=>x.dbz)):null),sfcObs:g(()=>S._sfcObs),wind:g(()=>S.weather&&[S.weather.wind_speed_10m,S.weather.wind_direction_10m]),cur:g(()=>{const c=S.weather;return c&&{t:c.temperature_2m,feels:c.apparent_temperature,rh:c.relative_humidity_2m,p:c.pressure_msl,cloud:c.cloud_cover,gust:c.wind_gusts_10m,obs:c._obsInfo}}),hero:g(()=>[...document.querySelectorAll('.hero-desc-line,.hero-source-line')].map(e=>e.innerText.trim()).join(' | ')),stormCount:g(()=>S.storms&&S.storms.length),
        version:g(()=>document.title)}});
      if(isHome&&run.state){run.state.name=null;for(const k of ['lat','lon'])if(typeof run.state[k]==='number')run.state[k]=+run.state[k].toFixed(1)}
      step('state '+JSON.stringify(run.state));
      run.secondsToData=Math.round((Date.now()-t0)/1000);
      // Optional: save the raw scan (and again after N minutes, from a fresh
      // load) so system motion can be measured offline against the app's vectors.
      const dump=async(lbl)=>{const d=await p.evaluate(()=>({t:Date.now(),lat:S.lat,lon:S.lon,
        steering:(typeof steeringNow==='function')?steeringNow():null,
        corfidi:(typeof corfidiVectors==='function')?corfidiVectors():null,
        line:(typeof lineMotionBest==='function')?lineMotionBest():null,
        arrival:(typeof lineArrivalEstimate==='function')?lineArrivalEstimate():null,
        front:(typeof lineFrontEta==='function')?lineFrontEta():null,
        passages:(typeof frontPassages==='function'&&S._pmet)?frontPassages(S._pmet):null,
        // storm ETAs as the app shows them (Storms tab / sonar relative-motion), for accuracy checks
        storms:(()=>{try{const a=S._topStormAnalysis||{};const pick=[].concat(a.inbound||[],a.overhead||[],a.nearby||[]).slice(0,25);
          return pick.map(st=>{let b=null;try{b=(typeof calcStormETAForBriefing==='function')?calcStormETAForBriefing(st):null}catch(e){}
            return{lat:st.lat,lng:st.lng||st.lon,dbz:st.dbz||st.maxDbz,dist:st.distance,bearing:st.bearing,
              cls:b&&b.classification,etaMin:b&&b.etaMin,closingMph:b&&b.closingMph,missMi:b&&b.perpMissMi,side:b&&b.sideBearing,
              movDir:b&&b.movDirDeg,movMph:b&&b.movSpdMph,src:b&&b.source}})}catch(e){return{error:e.message}}})(),
        // v7.66: the Storm Points tiers exactly as the Storms tab groups them (same storm
        // set + X-TRK tiers), so logged DIRECT/NEARBY counts match the screen
        tiers:(()=>{try{const g=S._stormTiers||{};const o={};for(const k of Object.keys(g)){const a=g[k]||[];
          o[k]={n:a.length,top:a.slice(0,6).map(st=>{const b=st._brief||{},e=st._eta||{};
            return{dist:st.distance,bearing:st.bearing,dbz:st.dbz,missMi:b.perpMissMi,cls:b.classification,
              etaMin:e._targetMs?Math.round((e._targetMs-Date.now())/60000):(e.eta!=null?Math.round(e.eta):null)}})}}
          return o}catch(e){return{error:e.message}}})(),
        counts:(()=>{const a=S._topStormAnalysis||{};return{inbound:(a.inbound||[]).length,overhead:(a.overhead||[]).length,nearby:(a.nearby||[]).length,storms:(S.storms||[]).length}})(),
        strip:((document.getElementById('mini-sonar-rc-info')||{}).innerText||'').replace(/\n+/g,' | ').slice(0,900),
        aloft:S._aloftData,w300:S._w300||null,
        pts:(S._rawScanPts||[]).map(p=>[+p.lat.toFixed(4),+p.lng.toFixed(4),p.dbz])}));
        if(isHome){for(const k of ['lat','lon'])if(typeof d[k]==='number')d[k]=+d[k].toFixed(2)}
        fs.writeFileSync(path.join(OUT,`${tag}-scan-${lbl}.json`),JSON.stringify(d));step(`scan dump ${lbl}: ${d.pts.length} pts`)};
      if(req.dumpMet){try{await p.waitForFunction(()=>S._pmet,null,{timeout:30000})}catch(e){}
        const m=await p.evaluate(()=>S._pmet||null);if(m){fs.writeFileSync(path.join(OUT,`${tag}-meteogram.json`),JSON.stringify(m));step('meteogram dumped: '+m.times.length+' h')}else step('no meteogram')}
      if(req.dumpGrid){try{await p.waitForFunction(()=>S._pgrid,null,{timeout:30000})}catch(e){}
        const g=await p.evaluate(()=>{const g=S._pgrid;if(!g)return null;const o={};for(const k in g)o[k]=Array.isArray(g[k])&&g[k][0]&&g[k][0].length?g[k].map(a=>Array.from(a)):g[k];return o});
        if(g){fs.writeFileSync(path.join(OUT,`${tag}-pgrid.json`),JSON.stringify(g));step('pressure grid dumped: '+g.times.length+' h')}else step('no pressure grid')}
      // line-motion lab: RainViewer past frames exactly as the app reads them
      if(req.rvFrames){
        const fr=await p.evaluate(async(o)=>{
          const rv=await _fetchRvScanFrames(false);
          const past=(rv&&rv.frames||[]).filter(f=>f&&f.path&&!/nowcast/.test(f.path)).slice(-(o.n||7));
          const z=o.z||7,T=o.t||2,n=Math.pow(2,z),lat=S.lat,lon=S.lon;
          const fx=(lon+180)/360*n,fy=(1-Math.log(Math.tan(lat*Math.PI/180)+1/Math.cos(lat*Math.PI/180))/Math.PI)/2*n;
          const tx0=Math.max(0,Math.min(n-T,Math.round(fx-T/2))),ty0=Math.max(0,Math.min(n-T,Math.round(fy-T/2)));
          const out=[];
          for(const f of past){
            const g=await _fmFetchGrid(f.path,z,tx0,ty0,T);if(!g)continue;
            const la=[],lo=[],db=[],P=2;
            for(let y=0;y<g.H;y+=P)for(let x=0;x<g.W;x+=P){let m=0;for(let j=0;j<P;j++)for(let i=0;i<P;i++){const v=g.g[(y+j)*g.W+x+i];if(v>m)m=v}
              if(m<15)continue;const ll=_fmPxToLatLon(tx0*256+x+P/2,ty0*256+y+P/2,z);la.push(+ll[0].toFixed(4));lo.push(+ll[1].toFixed(4));db.push(Math.round(m))}
            out.push({vt:f.time*1000,lat:la,lon:lo,dbz:db});
          }
          return{refLat:lat,refLon:lon,z,frames:out};
        },req.rvFrames).catch(e=>({error:e.message}));
        fs.writeFileSync(path.join(OUT,tag+'-rvframes.json'),JSON.stringify(fr));
        step('RainViewer frames saved: '+(fr.frames?fr.frames.length:fr.error));
      }
      if(req.dumpScan)await dump('a');
      if(req.dumpScan&&req.repeatAfterMin){
        step(`waiting ${req.repeatAfterMin} min for a second scan`);await sleep(req.repeatAfterMin*60000);
        await p.reload({waitUntil:'load'});
        try{await p.waitForFunction(()=>S.lat&&S._rawScanPts&&S._rawScanPts.length,null,{timeout:90000})}catch(e){}
        try{await p.waitForFunction(()=>{const a=document.getElementById('app-loading');return !a||getComputedStyle(a).display==='none'},null,{timeout:60000})}catch(e){}
        await sleep(10000);await dump('b');
        await p.evaluate(()=>{switchPage('weather');window.scrollTo(0,0)}).catch(()=>{});await sleep(2000);
        for(const z of zooms.slice(0,1)){await shot('30-sonar-after-'+z+'mi','#mini-sonar-wrap')}
        await shot('31-weather-after');
      }
      for(const t of tabs){
        if(t!=='weather'){
          // tap the real bottom-bar button like a player; fall back to switchPage
          const btn=p.locator('.nav-item[data-page="'+t+'"]').first();
          try{await btn.scrollIntoViewIfNeeded({timeout:3000});await btn.click({timeout:5000})}catch(e){await p.evaluate(x=>switchPage(x),t).catch(()=>{})}
          await sleep(t==='radar'?9000:3000);
          const st=await p.evaluate(()=>({active:S.activePage,vis:[...document.querySelectorAll('.section-page.visible')].map(e=>e.id).join(','),w:innerWidth,desk:(typeof _isDesktop==='function')?_isDesktop():null})).catch(e=>({err:e.message}));
          step('tab '+t+': '+JSON.stringify(st));
          if(st.active!==t){await p.evaluate(x=>switchPage(x),t).catch(()=>{});await sleep(2000);step('tab '+t+' retry: '+await p.evaluate(()=>S.activePage).catch(()=>'?'))}
        }else{
          const btn=p.locator('.nav-item[data-page="weather"]').first();try{await btn.click({timeout:5000})}catch(e){}
        }
        if(t==='radar'&&req.mapIsobars){await p.evaluate(()=>{if(typeof toggleMapIsobars==='function')toggleMapIsobars()}).catch(()=>{});await sleep(1500);
          step('map isobars: '+await p.evaluate(()=>{const e=document.getElementById('pres-anim-time');return (e?e.textContent:'no bar')+' · '+document.querySelectorAll('.iso-lbl').length+' labels · '+[...document.querySelectorAll('.iso-hl')].map(x=>x.textContent).join('')}));
          await shot('11-radar-isobars-now');
          await p.evaluate(()=>{const s=document.getElementById('pres-anim-slider');if(s){s.value=String(+s.max);s.dispatchEvent(new Event('input'))}}).catch(()=>{});await sleep(1200);
          step('map isobars last frame: '+await p.evaluate(()=>(document.getElementById('pres-anim-time')||{}).textContent));
          await shot('12-radar-isobars-plus24');}
        if(t==='radar'&&req.velocity){
          // tap the toolbar button like a user would
          try{await p.locator('#btn-velocity').click({timeout:5000})}catch(e){step('velocity btn: '+e.message)}
          await sleep(9000);
          step('velocity: '+await p.evaluate(()=>{const l=document.getElementById('vel-legend');const imgs=[...document.querySelectorAll('img.leaflet-tile')].filter(i=>i.src.includes('-N0S-'));
            return (l?l.innerText.replace(/\s+/g,' '):'no legend')+' · tiles '+imgs.length+' loaded '+imgs.filter(i=>i.complete&&i.naturalWidth>0).length}).catch(e=>e.message));
          await shot('11-radar-velocity');
          try{await p.evaluate(()=>{S.map.setView([S.lat,S.lon],9)})}catch(e){}await sleep(5000);await shot('12-radar-velocity-z9');
          try{await p.locator('#btn-velocity').click({timeout:5000})}catch(e){}await sleep(1500);}
        await sleep(t==='weather'?1500:0);
        await shot('10-'+t);
        if(t==='storms'){
          // stations again after the 45 s retry window (v8.01 station retry)
          step('stations after retry window: '+JSON.stringify(await p.evaluate(()=>({src:S.weather&&S.weather._source,obs:!!(S.weather&&S.weather._obsInfo),sfc:S._sfcObs?S._sfcObs.src:null})).catch(e=>({err:e.message}))));
          step('storms tab: '+JSON.stringify(await p.evaluate(()=>{const g=f=>{try{return f()}catch(e){return null}};return{
            pill:g(()=>(document.getElementById('header-storm-count')||{}).textContent),
            inboundMax:g(()=>Math.max(...S._inboundShown.map(x=>x.dbz))),inboundN:g(()=>S._inboundShown.length),
            directN:g(()=>S._stormTiers.direct.length),directMax:g(()=>Math.max(...S._stormTiers.direct.map(x=>x.dbz))),
            windows:g(()=>(S._rainClockData.windows||[]).map(w=>Math.round(w.startMin)+'-'+Math.round(w.endMin)+'m/'+w.peakDbz+'dBZ/'+((w.cells||[]).length)+'c').join(' ')),
            banner:g(()=>(document.querySelector('.forecast-banner,#storm-forecast,.storm-forecast')||{}).innerText)}}).catch(e=>({err:e.message}))));
        }
        if(t==='weather'){
          await p.evaluate(()=>window.scrollTo(0,0));
          for(const z of zooms){
            for(let i=0;i<20;i++){const cur=await p.evaluate(()=>_sonarZoomMi);if(cur===z)break;
              const btn=cur>z?'#sonar-zoom-in':'#sonar-zoom-out';const before=cur;
              await p.locator(btn).click({timeout:3000}).catch(()=>{});await sleep(250);
              if(await p.evaluate(()=>_sonarZoomMi)===before){step(`sonar can't reach ${z} (stuck at ${before})`);break}}
            await sleep(1500);await shot('20-sonar-'+(await p.evaluate(()=>_sonarZoomMi))+'mi','#mini-sonar-wrap');
          }
          // whole sonar card with Technical Analysis open, and its text, so the
          // wording can be checked against live data
          // fixed header / nav / ticker hidden while a (possibly tall) element is shot, so they do not paint over it
          // req.evalShots: [{name, js}] — run a snippet (e.g. switch a skin), wait, take a screenshot
          for(const x of (req.evalShots||[])){try{await p.evaluate(x.js);await sleep(x.wait||2500);await p.evaluate(()=>window.scrollTo(0,0));await shot(x.name)}catch(e){step('eval shot '+x.name+' failed: '+e.message)}}
          const _vp0=p.viewportSize();if((req.extraShots||[]).length){await p.setViewportSize({width:_vp0.width,height:4200});await sleep(1500)}
          for(const x of (req.extraShots||[])){try{await p.evaluate(sel=>{document.querySelectorAll('.app-header,.bottom-nav,#threat-ticker,.toast-container').forEach(n=>{n.dataset.pv=n.style.visibility;n.style.visibility='hidden'});const e=document.querySelector(sel);if(e)e.scrollIntoView({block:'start'})},x.sel);await sleep(800);await shot(x.name,x.sel);await p.evaluate(()=>document.querySelectorAll('[data-pv]').forEach(n=>{n.style.visibility=n.dataset.pv||'';delete n.dataset.pv}))}catch(e){step('extra shot '+x.name+' failed: '+e.message)}}
          if((req.extraShots||[]).length){await p.setViewportSize(_vp0);await sleep(500)}
          if(req.sonarCard){
            await p.evaluate(()=>{const d=document.querySelector('#mini-sonar-card details.sonar-technical');if(d)d.open=true}).catch(()=>{});
            await sleep(800);await shot('21-sonar-card','#mini-sonar-card');
            const txt=await p.evaluate(()=>(document.getElementById('mini-sonar-card')||{}).innerText||'').catch(e=>'error: '+e.message);
            fs.writeFileSync(path.join(OUT,tag+'-sonar-card.txt'),txt);step('sonar card text saved ('+txt.length+' chars)');
          }
        }
      }
      // v8.06 share image: build the picture for each option set and save it
      for(const [si,spec] of (req.share||[]).entries()){
        try{
          await p.evaluate(o=>{localStorage.setItem('st_shareOpts',JSON.stringify(o))},spec);
          const t0=Date.now();
          await p.evaluate(()=>{closeShareImage();openShareImage()});
          await p.waitForFunction(()=>{const e=document.getElementById('share-preview');return e&&(e.querySelector('img')||/Could not|Pick at least/.test(e.textContent))},null,{timeout:90000});
          const res=await p.evaluate(async()=>{const im=document.querySelector('#share-preview img');
            const secs=document.getElementById('share-secs').innerText.replace(/\n+/g,' | ');
            if(!im)return{secs,err:document.getElementById('share-preview').textContent};
            const bl=await (await fetch(im.src)).blob();const d=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(bl)});
            return{secs,data:d,w:im.naturalWidth,h:im.naturalHeight}});
          if(res.data)fs.writeFileSync(path.join(OUT,`${tag}-share-${si}.png`),Buffer.from(res.data.split(',')[1],'base64'));
          step(`share ${si} ${JSON.stringify({tabs:spec.tabs,loc:spec.loc})}: ${res.err?'ERROR '+res.err:res.w+'x'+res.h} in ${Date.now()-t0} ms · sections: ${res.secs.slice(0,600)}`);
          await shot('30-share-'+si);
          await p.evaluate(()=>closeShareImage());
        }catch(e){step('share '+si+' failed: '+e.message)}
      }
      await ctx.close();
    }
  }
  await b.close();if(srv)srv.close();
  report.finishedUtc=new Date().toISOString();
  fs.writeFileSync(path.join(OUT,'report.json'),JSON.stringify(report,null,2));
  let md=`# StormTracker play-test\n\n- target: **${target}** (${URL_})\n- started: ${report.startedUtc}\n- note: ${report.note}\n`;
  if(report.fetch.length)md+='\n## API checks\n\n'+report.fetch.map(f=>`- **${f.status||'ERR'}** \`${f.url}\`\n  → \`${f.body||f.error}\``).join('\n')+'\n';
  for(const r of report.runs){
    md+=`\n## ${r.place} · ${r.size}\n\n- state: \`${JSON.stringify(r.state)}\`\n- seconds to data: ${r.secondsToData}\n`;
    md+=r.steps.map(s=>`- ${s}`).join('\n')+'\n';
    md+=`\n**Console errors (${r.consoleErrors.length})**\n`+r.consoleErrors.slice(0,25).map(s=>`- \`${s}\``).join('\n')+'\n';
    md+=`\n**Failed requests (${r.failedRequests.length})**\n`+r.failedRequests.slice(0,60).map(s=>`- \`${s}\``).join('\n')+'\n';
    md+='\n'+r.shots.map(f=>`![${f}](${f})`).join('\n')+'\n';
  }
  fs.writeFileSync(path.join(OUT,'README.md'),md);
  // last pass: scrub every text output of a home run
  if(homeSecrets.length||homeNames.size)for(const f of fs.readdirSync(OUT)){
    if(!/\.(json|md|txt)$/i.test(f))continue;
    const fp=path.join(OUT,f),t=fs.readFileSync(fp,'utf8'),r=redactHome(t);
    if(r!==t)fs.writeFileSync(fp,r);
  }
})().catch(e=>{console.error('PLAYTEST FAILED',e);process.exit(1)});
