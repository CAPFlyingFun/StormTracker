// ==========================================
// RADAR MAP (RainViewer) — full zoom support
// ==========================================
const _RI='img/radar/';
function _ri(name){return`<img src="${_RI}${name}.svg" alt="">`}
function _ris(id,name){const el=document.getElementById(id);if(!el)return;const img=el.querySelector('img');if(img)img.src=_RI+name+'.svg';else el.innerHTML=_ri(name)}
function refreshRadarLegend(){const bar=document.querySelector('.legend-bar');if(!bar)return;bar.innerHTML=DBZ_SCALE.filter(e=>e.min>=5).map((e,i,a)=>{const nx=a[i+1];const rng=nx?`${e.min}-${nx.min-1}`:`${e.min}+`;return`<span style="background:${e.color}" title="${rng} ${e.label}"></span>`}).join('');}
function initRadar(){
  if(!S.lat)return;
  const el=document.getElementById('page-radar');
  el.innerHTML=`
    <div class="card-title"><span class="icon">📡</span> ${tsLayout?'Storm Tracker':tStr('Live Radar')}<span id="radar-title-refresh" style="margin-left:8px;font-size:0.62em;font-weight:600;color:var(--accent-cyan);font-family:var(--font-mono)"></span></div>
    ${tsLayout?`<p id="ts-radar-meta"></p>
    <div class="ts-map-actions">
      <button onclick="document.getElementById('radar-toggle-src').click();updateTsLocation()">Switch source</button>
      <button onclick="switchPage('3d')">3D view</button>
      <button onclick="document.getElementById('radar-anim-btn').click()">Animate</button>
      <button aria-expanded="false" onclick="this.setAttribute('aria-expanded',String(document.getElementById('page-radar').classList.toggle('ts-tools-open')))">Map tools</button>
    </div>`:''}
    <div class="map-container">
      <div id="radar-map"></div>
      <div class="radar-crosshair">
        <svg width="40" height="40" viewBox="0 0 40 40">
          <line x1="20" y1="0" x2="20" y2="16" stroke="#00e5ff" stroke-width="1.5" opacity="0.7"/>
          <line x1="20" y1="24" x2="20" y2="40" stroke="#00e5ff" stroke-width="1.5" opacity="0.7"/>
          <line x1="0" y1="20" x2="16" y2="20" stroke="#00e5ff" stroke-width="1.5" opacity="0.7"/>
          <line x1="24" y1="20" x2="40" y2="20" stroke="#00e5ff" stroke-width="1.5" opacity="0.7"/>
          <circle cx="20" cy="20" r="3" fill="none" stroke="#00e5ff" stroke-width="1" opacity="0.5"/>
        </svg>
      </div>
      <div class="radar-time-label" id="radar-time">Loading...</div>
      <div class="ltg-clear-chip" id="ltg-clear-chip" style="display:none"></div>
      <div class="map-controls map-controls-left">
        <div class="map-ctrl-btn" id="radar-scan" title="Home location">${_ri('scan-home')}</div>
        <div class="map-ctrl-btn" id="radar-scan-view" title="Scan map center">${_ri('scan-view')}</div>
        <div class="map-ctrl-btn" id="radar-scan-hires" title="HD Scan — 15 mi, fine detail">${_ri('scan-hires')}</div>
        <div class="map-ctrl-btn" id="radar-toggle-src" title="Toggle radar source">${_ri(S.radarSource!=='rainviewer'?'source-nex':'source-rv')}</div>
        <div class="map-ctrl-btn" id="btn-radar-smooth" title="Smooth NEXRAD picture on/off" onclick="toggleRadarSmooth()" style="display:none">${_ri('smooth')}</div>
        <div class="map-ctrl-btn" id="btn-radar-overlay" title="Radar overlay on/off" onclick="toggleRadarOverlay()" style="opacity:${S._radarOverlayVisible?1:0.4}">${_ri('radar-overlay')}</div>
        <div class="map-ctrl-btn" id="radar-toggle-units" title="Toggle mi/km">${_ri(S.radarMetric?'units-km':'units')}</div>
        <div class="map-ctrl-btn" id="radar-toggle-airports" title="Toggle airports">${_ri('airports')}</div>
        <div class="map-ctrl-btn" id="radar-anim-btn" title="Animate radar">${_ri('play')}</div>
        <div class="map-ctrl-btn" id="btn-lightning" title="Toggle lightning strikes" onclick="toggleLightning()" style="opacity:${(typeof _ltgShown==='function'&&!_ltgShown())?0.4:1};font-size:15px;display:flex;align-items:center;justify-content:center">⚡</div>
      </div>
      <div class="map-controls map-controls-right">
        <div class="map-ctrl-btn" id="btn-points" title="Storms / storm points" onclick="toggleStormPoints()" style="opacity:${S._pointsMode&&S._pointsMode!=='off'?1:0.4}">${_ri(S._pointsMode==='storms'?'storms':S._pointsMode==='inbound'?'points-12':'points')}</div>
        <div class="map-ctrl-btn" id="btn-tracks" title="Track cones" onclick="toggleStormTracks()" style="opacity:${S._tracksMode&&S._tracksMode!=='off'?1:0.4}">${_ri(S._tracksMode==='inbound'?'tracks-12':'tracks')}</div>
        <div class="map-ctrl-btn" id="btn-zones" title="Storm zones" onclick="toggleStormZones()" style="opacity:${S._showZones?1:0.4}">${_ri('zones')}</div>
        <div class="map-ctrl-btn" id="btn-path-arrows" title="Path arrows" onclick="togglePathArrows()" style="opacity:${S._showPathArrows?1:0.4}">${_ri('path-arrows')}</div>
        <div class="map-ctrl-btn" id="btn-relmotion" title="Motion vectors" onclick="toggleRelMotion()" style="font-weight:700;font-size:11px;line-height:1;display:flex;align-items:center;justify-content:center;opacity:${S._relMotionMode&&S._relMotionMode!=='off'?1:0.4}">${S._relMotionMode==='all'?'∡A':S._relMotionMode==='inbound'?'∡12':'∡'}</div>
        <div class="map-ctrl-btn" id="btn-mping" title="mPING reports" onclick="toggleMping()" style="opacity:${S._mpingVisible?1:0.4}">${_ri('mping')}</div>
        <div class="map-ctrl-btn" id="btn-alert-polys" title="NWS alert areas" onclick="toggleAlertPolygons()" style="opacity:0.4">${_ri('alert-polys')}</div>
        <div class="map-ctrl-btn" id="btn-iso-3d" title="3D Storm Terrain" onclick="show3DView()">${_ri('terrain-3d')}</div>
        <div class="map-ctrl-btn" id="btn-isobars" title="Pressure isobars (animated)" onclick="toggleMapIsobars()" style="opacity:${(()=>{try{return localStorage.getItem('st_mapIsobars')==='1'}catch(e){return false}})()?1:0.4}">${_ri('isobars')}</div>
        <div class="map-ctrl-btn" id="btn-velocity" title="Storm-relative velocity (NEXRAD)" onclick="toggleVelocity()" style="opacity:${(()=>{try{return localStorage.getItem('st_velocity')==='1'}catch(e){return false}})()?1:0.4}">${_ri('velocity')}</div>
        <div class="map-ctrl-btn" id="btn-nhc-tracks" title="Hurricane tracks on/off" onclick="toggleNHCTracks(!S._showNHCTracks)" style="opacity:${S._showNHCTracks?1:0.4};font-size:16px;display:flex;align-items:center;justify-content:center">🌀</div>
        <div class="map-ctrl-btn" id="radar-clear-cone" title="Clear track" style="display:none" onclick="clearStormCone()">${_ri('clear')}</div>
        <div class="map-ctrl-btn" id="clutter-toggle" title="Clutter hidden (tap to show)" style="display:none;align-items:center;justify-content:center;background:rgba(0,0,0,0.5);border-color:#555" onclick="toggleClutter()">${_ri('clutter')}</div>
      </div>
      <div class="radar-anim-bar" id="radar-anim-bar" style="display:none">
        <input type="range" id="radar-anim-slider" min="0" max="0" value="0" class="flex-1">
        <span id="radar-anim-time" style="font-size:0.65em;color:var(--text-secondary);min-width:50px;text-align:right"></span>
      </div>
      <div class="map-legend">
        <span>dBZ</span>
        <div class="legend-bar">
          ${DBZ_SCALE.filter(e=>e.min>=5).map((e,i,a)=>{const nx=a[i+1];const rng=nx?`${e.min}-${nx.min-1}`:`${e.min}+`;return`<span style="background:${e.color}" title="${rng} ${e.label}"></span>`}).join('')}
        </div>
        <span>5 → 65+ dBZ</span>
        <div style="display:flex;gap:6px;margin-left:6px;font-size:0.6em;opacity:0.7">
          <span style="color:#00cc44">🌧Rain</span>
          <span style="color:#66aaff">❄Snow</span>
          <span style="color:#ff77cc">🧊Mix</span>
        </div>
      </div>
      </div>
    </div>
    <div id="scan-status-bar" style="display:flex;align-items:center;justify-content:flex-start;gap:6px;flex-wrap:wrap;font-size:0.7em;color:var(--text-muted);padding:4px 84px 4px 12px;min-height:20px">
      <span id="scan-dot1" style="display:none"><span class="scan-dot" id="scan-dot1-c">⚫</span> <span id="scan-dot1-t">Winds</span></span>
      <span id="scan-dot2" style="display:none"><span class="scan-dot" id="scan-dot2-c">⚫</span> <span id="scan-dot2-t">Radar</span></span>
      <span id="scan-dot3" style="display:none"><span class="scan-dot" id="scan-dot3-c">⚫</span> <span id="scan-dot3-t">Storms</span></span>
      <span id="ltg-attrib-line" style="display:none"></span>
    </div>
    <div id="radar-source-label" style="font-size:0.7em;color:var(--text-muted);text-align:left;padding:0 84px 0 12px"></div>
    <div id="basemap-attrib" style="font-size:0.6em;color:var(--text-muted);text-align:left;padding:2px 84px 0 12px;opacity:0.75"></div>`;
  if(tsLayout){el.classList.remove("ts-tools-open");updateTsLocation()}
  setTimeout(async()=>{
    S._radarAnimPlaying=false;S._radarAnimPaused=false;
    clearInterval(S._radarAnimTimer);S._radarAnimFrames=[];
    if(S.map){S.map.remove();S.map=null}
    const map=L.map('radar-map',{zoomControl:false,attributionControl:false,maxZoom:11,maxBoundsViscosity:1.0,bounceAtZoomLimits:false,zoomSnap:0.5,zoomDelta:0.5}).setView([S.lat,S.lon],8);
    applyBasemap(map,{maxZoom:11});
    S._rangeCircle=L.circle([S.lat,S.lon],{radius:S.scanRadius*1609.34,color:'#3b82f6',fill:false,weight:1,dashArray:'6 4'}).addTo(map);
    S._userMarker=L.circleMarker([S.lat,S.lon],{radius:5,color:'#3b82f6',fillColor:'#3b82f6',fillOpacity:1}).addTo(map);
    S.map=map;
    if(typeof driveDraw==='function')driveDraw();
    if(typeof refreshMapIsobars==='function')setTimeout(()=>{try{refreshMapIsobars()}catch(e){}},0);
    if(typeof refreshVelocity==='function')setTimeout(()=>{try{refreshVelocity()}catch(e){}},600);
    // v6.25: floating AUTO-DISTANCE readout — live distance + direction from YOUR
    // location to the map center (the crosshair). Pan the map so the crosshair sits
    // over any rainband/cell and read exactly how far out it is (great for the far
    // field where a 200 mi ring runs off-screen). Hidden when centered on home.
    try{
      const _dr=document.createElement('div');
      _dr.id='radar-dist-readout';
      _dr.style.cssText='position:absolute;top:8px;left:50%;transform:translateX(-50%);z-index:650;background:rgba(10,15,25,0.72);color:#e6edf5;font:600 12px/1.2 system-ui;padding:5px 11px;border-radius:14px;border:1px solid rgba(59,130,246,0.45);pointer-events:none;white-space:nowrap;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);display:none';
      map.getContainer().appendChild(_dr);
      S._distReadout=_dr;
      S._updDistReadout=function(){
        try{
          if(S.lat==null||!S._distReadout){return}
          const c=map.getCenter();
          const mi=haversine(S.lat,S.lon,c.lat,c.lng);
          if(mi<2){S._distReadout.style.display='none';return}
          const brg=bearingDeg(S.lat,S.lon,c.lat,c.lng);
          const dTxt=S.radarMetric?(mi*1.60934).toFixed(0)+' km':mi.toFixed(0)+' mi';
          S._distReadout.textContent='📏 '+dTxt+' '+_dirWithDegrees(brg)+' of you';
          const q=S._distReadout.style;q.display='';
          // phones: smaller, and centred in the space right of the clock so neither covers the other
          const w=map.getContainer().clientWidth,t=document.getElementById('radar-time'),r=document.querySelector('.map-controls-right');
          if(w<560&&t&&r){q.fontSize='10px';q.padding='5px 7px';q.left=Math.round((t.offsetLeft+t.offsetWidth+r.offsetLeft)/2)+'px'}
          else{q.fontSize='12px';q.padding='5px 11px';q.left='50%'}
        }catch(e){}
      };
      map.on('move',S._updDistReadout);
    }catch(e){}
    // v5.94: the map's UI overlays (button rails, legend, time chip, anim bar,
    // layers panel) sit ABOVE the Leaflet canvas. Without this, a touch that
    // starts on one of them and drags still reached the map and panned it — so
    // trying to press a button or swipe the page over that strip moved the map
    // instead. disableClickPropagation stops the drag/press from reaching the
    // map; disableScrollPropagation stops wheel-scroll from zooming it. The
    // browser is then free to scroll the PAGE when you swipe those strips, which
    // also gives back an easy way to scroll past the full-height map.
    if(L.DomEvent){
      ['.map-controls-left','.map-controls-right','.map-legend','.radar-time-label','.ltg-clear-chip','.radar-anim-bar','#map-layers-panel'].forEach(sel=>{
        const ov=document.querySelector(sel);
        if(ov){L.DomEvent.disableClickPropagation(ov);L.DomEvent.disableScrollPropagation(ov);}
      });
    }
    let _zoomReplot=null,_lastZoom=map.getZoom();
    map.on('zoomend',()=>{
      const z=map.getZoom();
      if(z===_lastZoom||(!S.storms.length&&S._pointsMode!=='storms'))return;
      _lastZoom=z;
      clearTimeout(_zoomReplot);
      _zoomReplot=setTimeout(()=>plotStormMarkers(map),250);
    });
    map.on('movestart',()=>showCrosshair());
    map.on('moveend',()=>scheduleCrosshairHide());
    if(S._crosshairDelay==='on')hideCrosshair();
    else if(S._crosshairDelay!=='off')scheduleCrosshairHide();
    let _mpingMoveTimer=null,_ltgViewTimer=null;
    // v8.40: lightning follows the map when panned beyond the user's range
    map.on('moveend',()=>{clearTimeout(_ltgViewTimer);_ltgViewTimer=setTimeout(()=>{if(typeof refreshViewLightning==='function')refreshViewLightning()},1200)});
    map.on('moveend',()=>{
      if(!S._mpingVisible)return;
      clearTimeout(_mpingMoveTimer);
      _mpingMoveTimer=setTimeout(()=>{
        S._mpingCache=null;S._mpingCacheTime=0;
        refreshMpingIfVisible();
      },800);
    });
    if(S._mpingPendingRestore){
      S._mpingPendingRestore=false;
      setTimeout(()=>toggleMping(),1500);
    }
    try{
      // v6.57 (QW2): read through the 60-s catalog cache (seeded by the boot
      // speed test) instead of a fresh uncached download on every map open.
      const rvf=await _fetchRvScanFrames(false);
      if(rvf&&rvf.frames&&rvf.frames.length){
        S.radarFrames=rvf.frames;
        if(rvf.tilePath)S._rvTilePath=rvf.tilePath;
      }
    }catch(e){}
    showRadarLayer(map);
    // v6.25: kick the outer 80–200 mi awareness scan shortly after the radar opens
    // (gated to a tropical system in range + zones on; throttled internally).
    if(typeof maybeRunOuterScan==='function')setTimeout(()=>{try{maybeRunOuterScan()}catch(e){}},1600);
    document.getElementById('radar-scan').addEventListener('click',()=>{recenterMap()});
    document.getElementById('radar-scan-view').addEventListener('click',()=>{scanHere()});
    document.getElementById('radar-scan-hires').addEventListener('click',()=>{showHdScanDialog()});
    document.getElementById('radar-toggle-src').addEventListener('click',()=>{toggleRadarSource(map)});
    document.getElementById('radar-toggle-airports').addEventListener('click',()=>{toggleAirportMarkers(map)});
    document.getElementById('radar-toggle-units').addEventListener('click',()=>{
      S.radarMetric=!S.radarMetric;
      _ris('radar-toggle-units',S.radarMetric?'units-km':'units');
      let openIdx=-1;
      S.stormMarkers.forEach((m,i)=>{if(m.getPopup&&m.getPopup()&&m.isPopupOpen())openIdx=i});
      plotStormMarkers(map);
      if(openIdx>=0&&S.stormMarkers[openIdx]&&S.stormMarkers[openIdx].openPopup)S.stormMarkers[openIdx].openPopup();
      if(S.activePage==='storms')renderStorms();
    });
    document.getElementById('radar-anim-btn').addEventListener('click',()=>{toggleRadarAnim(map)});
    document.getElementById('radar-anim-slider').addEventListener('input',(e)=>{
      scrubRadarAnim(map,parseInt(e.target.value));
    });
    const zbtn=document.getElementById('btn-zones');if(zbtn)zbtn.style.opacity=S._showZones?'1':'0.4';
    const pbtn=document.getElementById('btn-points');
    if(pbtn){
      if(S._pointsMode==='storms'){pbtn.style.opacity='1';_ris('btn-points','storms');}
      else if(S._pointsMode==='inbound'){pbtn.style.opacity='1';_ris('btn-points','points-12');}
      else if(S._pointsMode==='all'){pbtn.style.opacity='1';_ris('btn-points','points');}
      else{pbtn.style.opacity='0.4';_ris('btn-points','points');}
    }
    const tkbtn=document.getElementById('btn-tracks');
    if(tkbtn){
      if(S._tracksMode==='inbound'){tkbtn.style.opacity='1';_ris('btn-tracks','tracks-12');}
      else if(S._tracksMode==='all'){tkbtn.style.opacity='1';_ris('btn-tracks','tracks');}
      else{tkbtn.style.opacity='0.4';_ris('btn-tracks','tracks');}
    }
    const rmbtn=document.getElementById('btn-relmotion');
    if(rmbtn){
      if(S._relMotionMode==='inbound'){rmbtn.style.opacity='1';rmbtn.textContent='∡12';}
      else if(S._relMotionMode==='all'){rmbtn.style.opacity='1';rmbtn.textContent='∡A';}
      else{rmbtn.style.opacity='0.4';rmbtn.textContent='∡';}
    }
    try{if(!map.getPane('storm-arrow-pane')){map.createPane('storm-arrow-pane');map.getPane('storm-arrow-pane').style.zIndex=410;}}catch(e){}
    try{if(!map.getPane('rel-motion-pane')){map.createPane('rel-motion-pane');map.getPane('rel-motion-pane').style.zIndex=445;}}catch(e){}
    const rbtn=document.getElementById('btn-radar-overlay');if(rbtn)rbtn.style.opacity=S._radarOverlayVisible?'1':'0.4';
    const pabtn=document.getElementById('btn-path-arrows');if(pabtn)pabtn.style.opacity=S._showPathArrows?'1':'0.4';
    const mpbtn=document.getElementById('btn-mping');if(mpbtn)mpbtn.style.opacity='0.4';
    if(S.storms.length){
      plotStormMarkers(map);
      buildStormZones(map,S._rawScanPts);
      if(S._rawScanPts.length&&S._pointsMode==='off'){
        S.stormMarkers.forEach(m=>{try{map.removeLayer(m)}catch(e){}});
      }
    }
    if(S._showPathArrows)buildPathArrows(map);
    if(S._nextRefreshAt)startScanRefreshTimer();
  },100);
}

// RADAR_SITES moved to radar-shared.js in v8.73: the alert scanner needs it too.
// v8.55: how high the nearest NEXRAD's lowest beam (0.5 degrees) passes over a place,
// in feet above the radar, by the standard 4/3-earth formula. Rain that forms below
// it is invisible to radar (lodge, Dec 23: moderate rain while the map showed none).
function radarBeamFt(lat,lon){
  if(!Number.isFinite(lat)||!Number.isFinite(lon))return null;
  let km=Infinity;const r=Math.PI/180;
  for(const s of RADAR_SITES){const x=(s.lon-lon)*r*Math.cos((s.lat+lat)/2*r),y=(s.lat-lat)*r;km=Math.min(km,6371*Math.hypot(x,y))}
  if(!(km<300))return null;
  return Math.round((km*Math.sin(0.5*r)+km*km/(2*6371*4/3))*3280.84);
}
function findNearestRadar(lat,lon){
  const sites=RADAR_SITES;
  let best=sites[0],bestD=Infinity;
  for(const s of sites){const d=Math.hypot(lat-s.lat,lon-s.lon);if(d<bestD){bestD=d;best=s}}
  return best.id;
}
async function buildNexradFrames(lat,lon){
  const useLat=lat||S.lat,useLon=lon||S.lon;
  const site=findNearestRadar(useLat,useLon);
  const end=new Date();
  const start=new Date(end.getTime()-2*60*60*1000);
  const pad2=n=>String(n).padStart(2,'0');
  const fmtDt=d=>d.getUTCFullYear()+'-'+pad2(d.getUTCMonth()+1)+'-'+pad2(d.getUTCDate())+'T'+pad2(d.getUTCHours())+':'+pad2(d.getUTCMinutes())+':'+pad2(d.getUTCSeconds())+'Z';
  const products=['N0B','N0Q','N0R'];
  for(const prod of products){
    try{
      const apiUrl=`https://iem.weather.im/json/radar.py?operation=list&radar=${site}&product=${prod}&start=${fmtDt(start)}&end=${fmtDt(end)}`;
      console.log('[NEXRAD-ANIM] site='+site+' prod='+prod+' api='+apiUrl);
      const resp=await fetch(apiUrl);
      const data=await resp.json();
      console.log('[NEXRAD-ANIM] '+prod+' response:',JSON.stringify(data).slice(0,500));
      const scans=data.scans||[];
      if(!scans.length)continue;
      const recent=scans.slice(-25);
      toast(`📡 K${site} — ${recent.length} ${prod} frames loaded`);
      return recent.map(scan=>{
        const dt=new Date(scan.ts);
        const time=Math.floor(dt.getTime()/1000);
        if(isNaN(time))return null;
        const tileTs=dt.getUTCFullYear()+pad2(dt.getUTCMonth()+1)+pad2(dt.getUTCDate())+pad2(dt.getUTCHours())+pad2(dt.getUTCMinutes());
        const tileUrl=`https://iem.weather.im/cache/tile.py/1.0.0/ridge::${site}-${prod}-${tileTs}/{z}/{x}/{y}.png`;
        return{time,type:'past',site,url:tileUrl};
      }).filter(Boolean);
    }catch(e){console.warn('[NEXRAD-ANIM] '+prod+' failed:',e)}
  }
  toast(`No NEXRAD scans found for K${site}`);
  return[];
}
async function toggleRadarAnim(map){
  if(S._radarAnimPlaying) return stopRadarAnim(map);
  const btn=document.getElementById('radar-anim-btn');
  _ris('radar-anim-btn','anim-loading');
  let animFrames=[];
  // v7.24: our NOAA WMS request carries no TIME dimension, so the fallback is a
  // current-conditions layer only. Say so instead of silently playing a
  // RainViewer loop over a NOAA still.
  if(S.radarSource==='noaa'){
    toast('Radar loop is not available on the NOAA fallback \u2014 showing current returns');
    _ris('radar-anim-btn','play');
    return;
  }
  if(S.radarSource==='nexrad'){
    // v8.29: loop the same national NEXRAD mosaic the still layer shows (2 h,
    // 10-min steps), so the whole map animates, not one site's ~140-mi circle.
    // The nearest single site stays the fallback if IEM's frame list fails.
    let mosaic=null;
    try{mosaic=typeof _fmNexradFrames==='function'?await _fmNexradFrames(120,10):null}catch(e){console.warn('[NEXRAD-ANIM] mosaic list failed:',e&&e.message)}
    if(mosaic&&mosaic.length>=2){
      animFrames=mosaic.map(f=>({time:f.time,type:'past',site:'',url:`https://iem.weather.im/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-${f.path.slice(4)}/{z}/{x}/{y}.png`}));
      S._radarAnimSrc='nexrad';S._radarAnimSite='';
      toast(`📡 NWS radar mosaic — ${animFrames.length} frames`);
    }else{
      const center=map.getCenter();
      const aLat=center.lat,aLon=center.lng;
      const nearSite=findNearestRadar(aLat,aLon);
      toast(`📡 Nearest radar: K${nearSite} — fetching scans...`);
      animFrames=await buildNexradFrames(aLat,aLon);
      S._radarAnimSrc='nexrad';
      S._radarAnimSite=nearSite;
    }
  }else{
    if(!S.radarFrames.length){toast('No radar frames available');_ris('radar-anim-btn','play');return}
    const pastCount=(S.radarFrames||[]).filter(f=>!f.path||!f.path.includes('/nowcast/')).length;
    animFrames=S.radarFrames.map((f,i)=>({
      time:f.time, type:i<pastCount?'past':'forecast',
      url:`https://tilecache.rainviewer.com${f.path}/256/{z}/{x}/{y}/2/1_1.png`
    }));
    S._radarAnimSrc='rainviewer';
  }
  if(!animFrames.length){toast('No radar frames available');_ris('radar-anim-btn','play');return}
  S._radarAnimFrames=animFrames;
  S._radarAnimPlaying=true;
  S._radarAnimPaused=true;
  _ris('radar-anim-btn','stop');btn.classList.add('active');
  const bar=document.getElementById('radar-anim-bar');
  bar.style.display='flex';
  const slider=document.getElementById('radar-anim-slider');
  slider.min=0;slider.max=animFrames.length-1;
  S._radarAnimIdx=0;
  slider.value=0;
  showRadarAnimFrame(map,0);
  startRadarAnimLoop(map);
}
function startRadarAnimLoop(map){
  clearInterval(S._radarAnimTimer);
  S._radarAnimTimer=setInterval(()=>{
    S._radarAnimIdx++;
    if(S._radarAnimIdx>=S._radarAnimFrames.length) S._radarAnimIdx=0;
    document.getElementById('radar-anim-slider').value=S._radarAnimIdx;
    showRadarAnimFrame(map,S._radarAnimIdx);
  },700);
}
function stopRadarAnim(map){
  S._radarAnimPlaying=false;
  S._radarAnimPaused=false;
  clearInterval(S._radarAnimTimer);
  S._radarAnimFrames=[];
  const btn=document.getElementById('radar-anim-btn');
  if(btn){_ris('radar-anim-btn','play');btn.classList.remove('active')}
  const bar=document.getElementById('radar-anim-bar');
  if(bar)bar.style.display='none';
  if(!map)return;
  if(S.radarLayer){map.removeLayer(S.radarLayer);S.radarLayer=null}
  if(S.radarSource==='rainviewer'){
    fetch('https://api.rainviewer.com/public/weather-maps.json').then(r=>{
      if(!r.ok)throw new Error('HTTP '+r.status);
      return r.json();
    }).then(rv=>{
      const past=rv.radar?.past||[];const nowcast=rv.radar?.nowcast||[];
      S.radarFrames=past.concat(nowcast);
      showRadarLayer(map);
    }).catch(e=>{
      // v7.38: this used to swallow the reason and call showRadarLayer with no
      // frames — which paints an EMPTY radar that looks exactly like clear
      // skies. Say why in the console; the layer call is kept so the rest of
      // the UI still comes up.
      console.warn('RainViewer frame index unavailable — radar may render empty:',e&&e.message||e);
      showRadarLayer(map);
    });
  }else{
    showRadarLayer(map);
  }
}
// v7.40: how deep each source is fetched BEFORE Leaflet starts magnifying.
// Measured at the 932x430 design canvas, map zoom 11:
//   nz8  -> z8 tiles drawn at 2048 css px = 8x magnification, 611 m per source px
//   nz10 -> z10 tiles drawn at 512 css px = 2x magnification, 153 m per source px
// The old nz8 was the whole reason NEXRAD looked blocky — one source pixel was
// painted as an 8x8 screen block. It is not a smoothing problem: the app was
// discarding detail it ALREADY fetched successfully, since runRadarScan has
// always pulled this same cache at z9/z10/z11 for detection.
// Stopping at 10 is deliberate — n0q's real resolution is ~250 m, so z10 already
// oversamples the radar; z11 would double the tile count to draw the same
// information. RainViewer stays lower: z8 is the deepest the scan path proves.
// v7.49: back to z8, the value that ran for years before v7.40.
//
// The device finally showed what was happening: tiles reading "Zoom Level Not
// Supported", rendered as IMAGES across the map. That is the Iowa State cache
// answering HTTP 200 with a picture of an error rather than failing the
// request — so Leaflet fires tileLOAD, the depth guard added in v7.44 never
// runs, and the map fills with error text while the app believes every tile
// arrived fine.
//
// v7.40 raised this from 8 to 10 and v7.46 took RainViewer with it, both on my
// inference that the cache served those zooms. It does not, and I had no way
// to check: every tile host is egress-blocked from the sandbox, so "the scan
// path requests z9-z11" was the only evidence I had, and a scan requesting a
// zoom is not the same as a cache serving it. The screenshots are the first
// real measurement any of this has had.
//
// 8 is the only depth with years of evidence behind it. Going deeper needs the
// app to probe on-device, not another inference from here.
// v7.50: RainViewer back to z7, exactly as it ran before v7.40 — the owner's
// call. It is one level coarser than NEXRAD on paper, but RainViewer renders
// with smooth=1 server-side, so its z7 still reads smoother than NEXRAD's z8.
// (This deliberately relaxes the v7.46 "all sources at one depth" rule: the
// numbers differ, the look doesn't.)
const RADAR_MAX_NATIVE={nexrad:8,noaa:8,rainviewer:7};
// The FLOOR each source is known-good at. Depth above this is an optimistic
// ask: providers publish zoom limits, change them, and differ by product, and
// none of that is knowable from here. So rather than hardcode a number we
// cannot verify, ask deep and BACK OFF one level whenever tiles are refused —
// then remember the answer. v7.44, after Esri started refusing a zoom the
// basemap had been requesting happily ("zoom level unsupported").
// Floors: one step below the asked depth, so a provider that refuses over HTTP
// can still be walked down by attachDepthGuard.
const RADAR_MIN_NATIVE={nexrad:7,noaa:7,rainviewer:6};
// Learned per-source depth caps, kept for a week so a provider that raises its
// limit back is picked up again rather than permanently written off.
const _DEPTH_CAP_KEY='st_depthCap',_DEPTH_CAP_TTL=7*86400000;
function _depthCaps(){
  try{const m=JSON.parse(localStorage.getItem(_DEPTH_CAP_KEY)||'{}')||{};
      let dirty=false;const now=Date.now();
      for(const k in m){if(!m[k]||m[k].at+_DEPTH_CAP_TTL<now){delete m[k];dirty=true}}
      if(dirty)try{localStorage.setItem(_DEPTH_CAP_KEY,JSON.stringify(m))}catch(e){}
      return m;
  }catch(e){return{}}
}
function depthCapGet(key){const c=_depthCaps()[key];return c?c.z:null}
function depthCapSet(key,z){
  try{const m=_depthCaps();m[key]={z,at:Date.now()};
      localStorage.setItem(_DEPTH_CAP_KEY,JSON.stringify(m));}catch(e){}
}
function radarMaxNative(src){
  const want=RADAR_MAX_NATIVE[src]||8;
  const learned=depthCapGet('radar:'+src);
  return (learned!=null&&learned<want)?learned:want;
}
function radarMinNative(src){return RADAR_MIN_NATIVE[src]||8}
// Shared handler: a tile refusal while we are asking ABOVE the known-good floor
// is a depth problem, not an outage. Step down one level, remember it, redraw,
// and report that we handled it so the caller does not bench the whole source.
function depthBackoff(layer,key,floor){
  if(!layer||!layer.options)return false;
  const cur=layer.options.maxNativeZoom;
  if(cur==null||cur<=floor)return false;
  const next=cur-1;
  layer.options.maxNativeZoom=next;
  depthCapSet(key,next);
  console.warn('['+key+'] tiles refused at z'+cur+' — backing off to z'+next+' (floor z'+floor+')');
  try{layer.redraw()}catch(e){}
  return true;
}
// Watch a tile layer and decide, once the dust settles, whether a burst of tile
// errors means "too deep" or "this source is down".
//
// Counting errors does not work: at shallow depth the viewport holds only ~2
// tiles, so a threshold of 3 can NEVER be reached — the layer would sit there
// blank, never stepping down and never failing over. (Caught by the headless
// back-off test, which is why it exists.) Instead: after the first error, wait
// a beat; if ANY tile rendered in that window this is partial coverage, not an
// outage, and we leave it alone. If nothing rendered, step down a zoom — and
// only when already at the floor call it an outage.
function attachDepthGuard(layer,key,floor,onExhausted){
  let errs=0,oks=0,timer=null;
  const settle=()=>{
    timer=null;
    const hadErr=errs>0,hadOk=oks>0;
    errs=0;oks=0;
    if(!hadErr||hadOk)return;                 // nothing wrong, or tiles are coming through
    if(depthBackoff(layer,key,floor))return;  // asking too deep → shallower, try again
    if(typeof onExhausted==='function')onExhausted();
  };
  layer.on('tileload',()=>{oks++});
  layer.on('tileerror',()=>{errs++;if(!timer)timer=setTimeout(settle,1500)});
}
if(typeof window!=='undefined'){window.depthBackoff=depthBackoff;window.depthCapGet=depthCapGet;window.depthCapSet=depthCapSet;window.attachDepthGuard=attachDepthGuard;}
function scrubRadarAnim(map,idx){
  clearInterval(S._radarAnimTimer);
  S._radarAnimIdx=idx;
  showRadarAnimFrame(map,idx);
  startRadarAnimLoop(map);
}
function showRadarAnimFrame(map,idx){
  const frames=S._radarAnimFrames;
  if(!frames||!frames[idx])return;
  const frame=frames[idx];
  if(S.radarLayer){map.removeLayer(S.radarLayer);S.radarLayer=null}
  const _animSrc=(S._radarAnimSrc==='nexrad')?'nexrad':'rainviewer';
  const maxNZ=radarMaxNative(_animSrc);
  S.radarLayer=(_animSrc==='nexrad'?nexradTileLayer(frame.url,{opacity:0.7,maxZoom:11,maxNativeZoom:maxNZ},true):L.tileLayer(frame.url,{opacity:0.7,maxZoom:11,maxNativeZoom:maxNZ})).addTo(map);
  // v7.46: the loop builds a fresh layer per frame, so it needs the guard too —
  // otherwise scrubbing would re-ask a depth the still view had already learned
  // was too deep. The learned cap is shared by key, so one lesson covers both.
  attachDepthGuard(S.radarLayer,'radar:'+_animSrc,radarMinNative(_animSrc),()=>{});
  if(S._showZones&&S._rawScanPts&&S._rawScanPts.length>0&&!S._radarOverlayVisible&&S._zoneOverlays&&S._zoneOverlays.length>0&&_shouldAutoHideRadar()&&map.hasLayer(S.radarLayer)){try{map.removeLayer(S.radarLayer)}catch(e){}}
  const t=new Date(frame.time*1000);
  const timeStr=fmtClock(t);
  const isFuture=frame.type==='forecast';
  const siteTag=frame.site||S._radarAnimSite||'';
  const srcTag=S._radarAnimSrc==='nexrad'?(siteTag?'K'+siteTag:'NWS'):'RV';
  const label=isFuture?'▸ '+timeStr+' (forecast)':'◂ '+timeStr;
  document.getElementById('radar-time').textContent=srcTag+' '+timeStr;
  document.getElementById('radar-anim-time').textContent=label;
  const slider=document.getElementById('radar-anim-slider');
  const pct=frames.length>1?idx/(frames.length-1):0;
  slider.style.setProperty('--pct',pct);
}

function showRadarLayer(map){
  setTimeout(syncSmoothBtn,0);
  if(S.radarLayer){map.removeLayer(S.radarLayer);S.radarLayer=null}
  if(S.nexradLayer){map.removeLayer(S.nexradLayer);S.nexradLayer=null}
  const lbl=document.getElementById('radar-source-label');
  const btn=document.getElementById('radar-toggle-src');
  // v7.22: the overlay follows the same bench as the scan, so a NEXRAD outage
  // never leaves the map blank under the lightning strikes.
  // v7.24: with NEXRAD benched the overlay takes the same rung the scan takes —
  // NOAA if its probe passed, RainViewer otherwise.
  if(S.radarSource==='nexrad'&&nexradBenched()&&noaaReady())S.radarSource='noaa';
  if(S.radarSource==='nexrad'&&nexradBenched()){
    if(!S.radarFrames||!S.radarFrames.length){
      fetch('https://api.rainviewer.com/public/weather-maps.json').then(r=>{
        if(!r.ok)throw new Error('HTTP '+r.status);
        return r.json();
      }).then(rv=>{
        const past=rv.radar?.past||[],now=rv.radar?.nowcast||[];
        S.radarFrames=past.concat(now);
        _showRvLayer(map,lbl,btn,true);
      }).catch(e=>{
        // v7.38: NEXRAD is benched and RainViewer is the last source left, so
        // record why before declaring radar unavailable.
        console.warn('RainViewer frame index unavailable (NEXRAD benched):',e&&e.message||e);
        radarUnavailable();
      });
      return;
    }
    _showRvLayer(map,lbl,btn,true);
    return;
  }
  if(S.radarSource==='noaa'){
    const ep=noaaEndpoint();
    // The probe passed, but Leaflet still has to be able to draw a WMS layer.
    // If either is missing, degrade to RainViewer rather than show nothing.
    if(!ep||typeof L==='undefined'||!L.tileLayer||!L.tileLayer.wms){
      _markNoaaBad('no WMS layer support in this build');
      S.radarSource='rainviewer';
      _showRvLayer(map,lbl,btn,true);
    }else{
      S.radarLayer=L.tileLayer.wms(ep.base,{layers:ep.layer,format:'image/png',transparent:true,version:'1.1.1',opacity:0.7,maxZoom:11,maxNativeZoom:radarMaxNative('noaa')}).addTo(map);
      S.radarLayer.on('load',()=>_radarSourceProved('noaa'));
      // v7.46: was a fixed counter of 4, which the headless test showed can
      // never be reached once the layer is shallow enough to draw ~2 tiles.
      attachDepthGuard(S.radarLayer,'radar:noaa',radarMinNative('noaa'),()=>{
        if(S.radarSource!=='noaa')return;
        _markNoaaBad('overlay tiles failing');
        S.radarSource='rainviewer';
        showRadarLayer(map);
      });
      if(btn){_ris('radar-toggle-src','source-nex');btn.style.background='var(--accent-blue)'}
      if(lbl)lbl.textContent='NOAA MRMS (US) \u00B7 NEXRAD unreachable \u00B7 \uD83D\uDCCD Home \u00B7 \uD83D\uDD0D Scan here \u00B7 \uD83D\uDD26 HD Scan';
      const el=document.getElementById('radar-time');
      if(el)el.textContent=fmtClock(new Date());
    }
  }else if(S.radarSource==='nexrad'){
    const request=_radarRequestContext(S.lat,S.lon);
    _startRadarWatchdog(S.lat,S.lon);
    S.radarLayer=nexradTileLayer(`https://iem.weather.im/cache/tile.py/1.0.0/nexrad-n0q-900913/{z}/{x}/{y}.png?t=${Date.now()}`,{opacity:0.7,maxZoom:11,maxNativeZoom:radarMaxNative('nexrad')}).addTo(map);
    S.radarLayer.on('tileload',()=>_radarSourceProved('nexrad',request));
    // v7.44: try a zoom step shallower before writing NEXRAD off. v7.40 raised
    // this layer from z8 to z10 on reasoning I could not verify from here — if
    // the cache refuses z10 for n0q, the old handler read that as "NEXRAD is
    // down" and dropped the whole US to RainViewer, a far bigger downgrade than
    // drawing one zoom shallower.
    attachDepthGuard(S.radarLayer,'radar:nexrad',radarMinNative('nexrad'),()=>{
      if(S.radarSource!=='nexrad'||nexradBenched())return;
      _markNexradBad();
      if(typeof toast==='function'&&(!S._srcFallbackToastAt||Date.now()-S._srcFallbackToastAt>600000)){
        S._srcFallbackToastAt=Date.now();
        toast('📡 NEXRAD unreachable — switched to '+radarSrcLabel(noaaReady()?'noaa':'rainviewer'));
      }
      showRadarLayer(map);
    });
    if(btn){_ris('radar-toggle-src','source-nex');btn.style.background='var(--accent-blue)'}
    if(lbl)lbl.textContent='NEXRAD (US)'+(radarSmoothOn()?' \u00B7 Smooth':'')+' \u00B7 📍 Home \u00B7 🔍 Scan here \u00B7 🔦 HD Scan';
    const t=new Date();
    const el=document.getElementById('radar-time');
    if(el)el.textContent=fmtClock(t);
  }else{
    _showRvLayer(map,lbl,btn,false);
  }
  if(S._showZones&&S._rawScanPts&&S._rawScanPts.length>0&&!S._radarOverlayVisible&&S._zoneOverlays&&S._zoneOverlays.length>0&&_shouldAutoHideRadar()&&S.radarLayer&&map.hasLayer(S.radarLayer)){try{map.removeLayer(S.radarLayer)}catch(e){}}
}

// v7.22: the RainViewer overlay, shared by the normal path and the NEXRAD-down
// fallback so both render and label identically.
function _showRvLayer(map,lbl,btn,isFallback){
  if(isFallback&&(!S.radarFrames||!S.radarFrames.length)){radarUnavailable();return}
  if(S.radarFrames&&S.radarFrames.length){
    S.radarIdx=S.radarFrames.length-1;
    const frame=S.radarFrames[S.radarIdx];
    if(S.radarLayer){try{map.removeLayer(S.radarLayer)}catch(e){}S.radarLayer=null}
    S.radarLayer=L.tileLayer(`https://tilecache.rainviewer.com${frame.path}/256/{z}/{x}/{y}/2/1_1.png`,{opacity:0.7,maxZoom:11,maxNativeZoom:radarMaxNative('rainviewer')}).addTo(map);
    // v7.46: RainViewer had no depth guard — v7.44 only wired NEXRAD. Without
    // it, asking deeper would have been a one-way bet. There is no source left
    // to fail over to here, so an exhausted guard just reports.
    attachDepthGuard(S.radarLayer,'radar:rainviewer',radarMinNative('rainviewer'),()=>{
      if(S.radarSource!=='rainviewer')return;
      console.warn('[radar] RainViewer tiles failing at its floor zoom');
      if(typeof radarUnavailable==='function')radarUnavailable();
    });
    const t=new Date(frame.time*1000);
    const el=document.getElementById('radar-time');
    if(el)el.textContent=fmtClock(t);
  }
  if(btn){_ris('radar-toggle-src','source-rv');btn.style.background=''}
  if(lbl)lbl.textContent=(isFallback?'RainViewer \u00B7 NEXRAD unreachable, retrying':'RainViewer')+' \u00B7 📍 Home \u00B7 🔍 Scan here \u00B7 🔦 HD Scan';
}

// v8.79: every scan notes this number when it starts. A scan begun before you switched radars is
// thrown away, or it would put the old radar's echoes back under the new radar's name.
// v8.80: from the switch until the new radar's scan lands there is no picture at all. 'checking', then
// 'failed' if it never came; '' otherwise. Nothing may read an empty map as "all clear" meanwhile.
function radarNoPicture(){const n=S._radarNoPic;return n&&n.lat===S.lat&&n.lon===S.lon?n.state:''}
function _setRadarNoPicture(state){
  S._radarNoPic=state?{state,lat:S.lat,lon:S.lon}:null;
  if(typeof refreshRainClock==='function')refreshRainClock(true);
  if(typeof updateThreatTicker==='function')updateThreatTicker();
}
function radarSwitchMark(){const n=S._radarSwitchN||0;return()=>n!==(S._radarSwitchN||0)}
function toggleRadarSource(map){
  S._radarSwitchN=(S._radarSwitchN||0)+1;
  if(S.radarSource!=='rainviewer'){        // v7.24: 'nexrad' or the auto-picked 'noaa'
    S.radarSource='rainviewer';
    _clearRadarWatchdog();
    toast('Switched to RainViewer (global)');
  }else{
    if(!isUSLocation(S.lat,S.lon)){toast('NEXRAD only available for US locations');return}
    clearRadarSourceBench();   // v7.22: an explicit pick overrides the outage bench
    _clearRadarWatchdog();     // v7.23: ...and an explicit pick is not second-guessed 10 s later
    S.radarSource='nexrad';
    toast('Switched to NEXRAD (US)');
  }
  if(typeof armRadarWatchdog==='function')armRadarWatchdog(S.lat,S.lon);
  clearStormCone();
  clearStormZones();
  if(typeof clearStormArrivals==='function')clearStormArrivals();S.storms=[];if(typeof bumpStormScanId==='function')bumpStormScanId();S._topStorms=[];S._topStormAnalysis={inbound:[],overhead:[],nearby:[],allWithEta:[]};S._rawScanPts=[];S._scanAll=[];S._falseEcho=null;S._sonarClusteredPts=[];S._approachData=null;S._arrowCells=[];
  S.stormMarkers.forEach(m=>map.removeLayer(m));
  S.stormMarkers=[];
  if(typeof hexFarForget==='function')hexFarForget();   // the area past 150 mi is its own scan
  S._lastRadarCoverage=null;S._rcHold=null;_setRadarNoPicture('checking');
  renderStorms();updateStormBadges();
  showRadarLayer(map);
  // the main scan asks for the outer one when it ends; ask again in case it failed
  const _switched=radarSwitchMark();
  scanRadarForStorms().finally(()=>{
    if(_switched())return;
    if(radarNoPicture()){_setRadarNoPicture('failed');renderStorms()}   // a scan that landed cleared it
    if(typeof maybeRunOuterScan==='function')maybeRunOuterScan();
  });
}

function showScanOverlay(skipIfNoMap){
  if(skipIfNoMap&&!S.map)return;
  S._scanOverlayReqId=S._locReqId;
  for(let i=1;i<=3;i++){
    const d=document.getElementById('scan-dot'+i);if(d)d.style.display='inline';
    const c=document.getElementById('scan-dot'+i+'-c');if(c)c.textContent='🔴';
  }
  const t1=document.getElementById('scan-dot1-t');if(t1)t1.textContent='Winds';
  const t2=document.getElementById('scan-dot2-t');if(t2)t2.textContent='Radar';
  const t3=document.getElementById('scan-dot3-t');if(t3)t3.textContent='Storms';
  const dc=document.getElementById('scan-dot1-c');if(dc)dc.textContent='🟡';
}
function scanStep(step,text){
  const prev=document.getElementById('scan-dot'+(step-1)+'-c');
  if(prev)prev.textContent='🟢';
  const cur=document.getElementById('scan-dot'+step+'-c');
  if(cur)cur.textContent='🟡';
  const txt=document.getElementById('scan-dot'+step+'-t');
  if(txt&&text)txt.textContent=text;
}
function hideScanOverlay(outcome,requestId){
  if(requestId==null)requestId=S._scanOverlayReqId;
  if(requestId!=null&&requestId!==S._scanOverlayReqId)return;
  if(requestId!=null&&requestId!==S._locReqId)outcome='cancelled';
  const labels=['Winds','Radar','Storms'];
  for(let i=1;i<=3;i++){
    const c=document.getElementById('scan-dot'+i+'-c');
    const t=document.getElementById('scan-dot'+i+'-t');
    if(t)t.textContent=labels[i-1];
    if(c)c.textContent=outcome==='failed'&&(i===2||i===3)?'🔴':outcome==='cancelled'?'⚫':'🟢';
  }
  if(outcome==='failed'){
    const radar=document.getElementById('scan-dot2-t');if(radar)radar.textContent='Radar scan failed';
    const storms=document.getElementById('scan-dot3-t');if(storms)storms.textContent='Not plotted';
  }
  S._scanOverlayReqId=null;
  // v8.55: a scan must not restart the weather timer. It did, so with a scan every
  // 10-15 min the 60-min weather refresh never came round while the app stayed open.
  if(!S.travelMode&&!S._autoRefreshTimer)scheduleAutoRefresh();
}
function startScanRefreshTimer(){
  if(S._scanRefreshTimer)clearInterval(S._scanRefreshTimer);
  S._lastScanTime=Date.now();
  let nextRefreshMs;
  if(S.travelMode){
    nextRefreshMs=(S.gpsInterval||300)*1000;
  }else{
    const mins=getAutoRefreshMin();
    nextRefreshMs=mins>0?mins*60*1000:0;
  }
  S._nextRefreshAt=nextRefreshMs>0?S._lastScanTime+nextRefreshMs:0;
  // v6.70: the countdown lives in the page header next to "📡 Live Radar"
  // (was a bare "🔄 14:44" in the status bar, easy to misread without units).
  const el=document.getElementById('radar-title-refresh');if(!el)return;
  if(!S._nextRefreshAt){el.textContent='— '+tStr('auto-refresh off');return;}
  function tick(){
    const remain=Math.max(0,Math.round((S._nextRefreshAt-Date.now())/1000));
    let t;
    if(remain>=3600){
      const h=Math.floor(remain/3600),m=Math.floor((remain%3600)/60);
      t=h+'h:'+String(m).padStart(2,'0')+'m';
    }else if(remain>=60){
      const m=Math.floor(remain/60),s=remain%60;
      t=m+'m:'+String(s).padStart(2,'0')+'s';
    }else{
      t=remain+'s';
    }
    el.textContent='- '+tStr('Refreshes in')+' '+t;
    if(remain<=0){el.textContent='- '+tStr('Refreshing now…');clearInterval(S._scanRefreshTimer);}
  }
  tick();
  S._scanRefreshTimer=setInterval(tick,1000);
}

S._airportMarkers=[];
S._airportsVisible=false;
S._airportDataCache=null;
S._airportPlotId=0;

async function toggleAirportMarkers(map){
  const btn=document.getElementById('radar-toggle-airports');
  if(S._airportsVisible){
    clearAirportMarkers(map);
    btn.style.background='';
    btn.style.borderColor='';
    return;
  }
  btn.style.background='rgba(0,229,255,0.2)';
  btn.style.borderColor='var(--accent-cyan)';
  S._airportsVisible=true;
  if(S._airportDataCache&&S._airportDataCache.length){
    plotAirportMarkers(map,S._airportDataCache);
    return;
  }
  toast('Loading airports...');
  try{
    let stations=[];
    let nwsOk=false;
    try{
      if(!isNWSCoverage(S.lat,S.lon)){console.log('[non-US] Skipped: NWS airport lookup — using AWC/global');throw new Error('non-US')}
      const pt={properties:await getNwsPointProps(5000).catch(()=>null)};   // v6.57 (QW1): memoized /points
      if(pt.properties){
        const stUrl=pt.properties?.observationStations;
        if(stUrl){
          const sr=await fetch(stUrl,{...NWS_HDR,signal:netTimeout(5000)});
          if(sr.ok){
            const sd=await sr.json();
            const features=sd.features||[];
            if(features.length){
              stations=features.slice(0,15).map(f=>({icao:f.properties.stationIdentifier,name:f.properties.name||'',lat:f.geometry.coordinates[1],lon:f.geometry.coordinates[0],dist:haversine(S.lat,S.lon,f.geometry.coordinates[1],f.geometry.coordinates[0])}));
              nwsOk=true;
              console.log('Map airports: NWS found',stations.length);
            }
          }
        }
      }
    }catch(e){console.log('Map airports: NWS error:',e.message)}
    if(!stations.length){
      const radii=[1.5,3.0,5.0];
      for(const deg of radii){
        try{
          const r2=await fetch(`https://aviationweather.gov/api/data/stationinfo?bbox=${(S.lat-deg).toFixed(2)},${(S.lon-deg).toFixed(2)},${(S.lat+deg).toFixed(2)},${(S.lon+deg).toFixed(2)}&format=json`,{signal:netTimeout(8000)});
          if(r2.ok){
            const body=await r2.json();
            if(Array.isArray(body)){
              const mc=body.filter(s=>s.siteType&&(Array.isArray(s.siteType)?s.siteType.includes('METAR'):String(s.siteType).includes('METAR')));
              if(mc.length){
                stations=mc.map(s=>({icao:s.icaoId,name:s.site||s.icaoId,lat:s.lat,lon:s.lon,dist:haversine(S.lat,S.lon,s.lat,s.lon)})).sort((a,b)=>a.dist-b.dist).slice(0,15);
                console.log('Map airports: AWC stationinfo found',stations.length,'in ±'+deg+'°');
                break;
              }
            }
          }
        }catch(e){console.log('Map airports: AWC error ±'+deg+'°:',e.message)}
      }
    }
    if(!stations.length){
      const airports=await _loadGlobalAirports();
      stations=_nearestAirports(S.lat,S.lon,airports,200,15);
      if(stations.length)console.log('Map airports: global DB found',stations.length);
    }
    if(stations.length){
      S._airportDataCache=stations;
      plotAirportMarkers(map,stations,nwsOk);
    }else{
      toast('No airports found nearby');
      S._airportsVisible=false;
      btn.style.background='';btn.style.borderColor='';
    }
  }catch(e){
    console.error('Airport fetch:',e);
    toast('Could not load airports');
    S._airportsVisible=false;
    btn.style.background='';btn.style.borderColor='';
  }
}

async function plotAirportMarkers(map,stations,useNWS){
  clearAirportMarkers(map);
  S._airportsVisible=true;
  const plotId=++S._airportPlotId;
  toast('✈️ Loading airports...');
  let results;
  if(useNWS){
    results=await Promise.allSettled(stations.map(async st=>{
      const or=await fetch(`https://api.weather.gov/stations/${st.icao}/observations/latest`,NWS_HDR);
      if(!or.ok)return null;
      const od=await or.json();const p=od.properties||{};
      return{st,tc:p.temperature?.value,wKmh:p.windSpeed?.value,wDir:p.windDirection?.value,
        visMi:p.visibility?.value!=null?(p.visibility.value/1609.34):null,
        clouds:(p.cloudLayers||[]).map(l=>({amount:l.amount,base:l.base}))};
    }));
  }else{
    const ids=stations.map(s=>s.icao).join(',');
    let metars=[];
    try{
      const mr=await (typeof awcFetch==='function'?awcFetch('metar',`ids=${ids}&format=json&hours=3`,10000):fetch(`https://aviationweather.gov/api/data/metar?ids=${ids}&format=json&hours=3`,{signal:netTimeout(10000)}));
      if(mr.ok)metars=await mr.json();
    }catch(e){console.log('Map airports AWC metar batch error:',e.message)}
    const metarMap=new Map();
    if(Array.isArray(metars))metars.forEach(m=>{if(m.icaoId&&!metarMap.has(m.icaoId))metarMap.set(m.icaoId,m)});
    results=stations.map(st=>{
      const m=metarMap.get(st.icao);
      if(m){
        const wKts=m.wspd!=null?m.wspd:null;
        const wKmh=wKts!=null?wKts*1.852:null;
        const gKts=m.wgst!=null?m.wgst:null;
        const visMi=m.visib!=null?m.visib:null;
        const clouds=(m.clouds||[]).map(c=>({amount:c.cover,base:c.base!=null?{value:c.base/0.3048}:null}));
        return{status:'fulfilled',value:{st,tc:m.temp!=null?m.temp:null,wKmh,wDir:m.wdir,visMi,clouds}};
      }
      return{status:'fulfilled',value:{st,tc:null,wKmh:null,wDir:null,visMi:null,clouds:[]}};
    });
  }
  if(S._airportPlotId!==plotId)return;
  const valid=results.filter(r=>r.status==='fulfilled'&&r.value).map(r=>r.value);
  for(const d of valid){
    const{st,tc,wKmh,wDir,visMi,clouds}=d;
    const fltCat=getFltCat(visMi,{clouds:clouds||[]});
    const fltColor=fltCat==='VFR'?'#22c55e':fltCat==='MVFR'?'#3b82f6':fltCat==='IFR'?'#ef4444':'#d946ef';
    const icon=L.divIcon({
      className:'',
      html:`<div style="display:flex;flex-direction:column;align-items:center;pointer-events:auto">
        <div style="background:${fltColor};color:#fff;font-size:11px;font-weight:700;padding:2px 6px;border-radius:4px;white-space:nowrap;text-shadow:0 1px 2px rgba(0,0,0,0.6)">${st.icao}</div>
        <div style="width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:5px solid ${fltColor}"></div>
      </div>`,
      iconSize:[50,26],iconAnchor:[25,26]
    });
    const tempStr=tc!=null?fmtTemp(tc):'--';
    const windStr=wKmh!=null?(fmtWind(wKmh)+' '+(wDir!=null?degToDir(wDir):'VRB')):'Calm';
    const visStr=visMi!=null?fmtVis(visMi):'--';
    const skyStr=formatClouds({clouds:clouds||[]});
    const popup=L.popup({className:'storm-popup',maxWidth:220,closeButton:true}).setContent(`
      <div style="font-size:0.8em;line-height:1.5">
        <div style="font-weight:700;color:${fltColor};margin-bottom:4px">✈️ ${st.icao} — ${st.name}</div>
        <div style="display:inline-block;background:${fltColor};color:#fff;padding:0 6px;border-radius:3px;font-size:0.85em;font-weight:600;margin-bottom:4px">${fltCat}</div>
        <span style="color:var(--text-muted);font-size:0.85em;margin-left:4px">${st.dist.toFixed(1)} mi</span>
        <div>🌡️ ${tempStr}</div>
        <div>💨 ${windStr}</div>
        <div>👁️ Vis: ${visStr}</div>
        <div>☁️ ${skyStr}</div>
      </div>
    `);
    const marker=L.marker([st.lat,st.lon],{icon,zIndexOffset:500}).addTo(map).bindPopup(popup);
    S._airportMarkers.push(marker);
  }
  toast(`✈️ ${valid.length} airports loaded`);
}

function clearAirportMarkers(map){
  const m=map||S.map;
  S._airportPlotId++;
  S._airportMarkers.forEach(mk=>{try{if(m)m.removeLayer(mk)}catch(e){}});
  S._airportMarkers=[];
  S._airportsVisible=false;
}

function clearViewScanCircle(){
  if(S._viewScanCircle&&S.map){S.map.removeLayer(S._viewScanCircle);S._viewScanCircle=null}
  if(S._viewScanCenter&&S.map){S.map.removeLayer(S._viewScanCenter);S._viewScanCenter=null}
  if(S._viewScanLabel){S._viewScanLabel.remove();S._viewScanLabel=null}
}
function showViewScanCircle(map,lat,lng,radiusMi,count){
  clearViewScanCircle();
  S._viewScanCircle=L.circle([lat,lng],{radius:radiusMi*1609.34,color:'#00e5ff',fill:false,weight:1.5,dashArray:'8 4'}).addTo(map);
  S._viewScanCenter=L.circleMarker([lat,lng],{radius:4,color:'#00e5ff',fillColor:'#00e5ff',fillOpacity:0.9,weight:1}).addTo(map);
  let label=document.getElementById('view-scan-label');
  if(!label){
    label=document.createElement('div');
    label.id='view-scan-label';
    label.style.cssText='position:absolute;bottom:12px;left:10px;z-index:500;background:rgba(17,24,39,0.92);backdrop-filter:blur(10px);border-radius:6px;padding:4px 10px;font-size:0.65em;color:var(--accent-cyan);border:1px solid rgba(0,229,255,0.2)';
    document.querySelector('.map-container')?.appendChild(label);
  }
  const rLabel=radiusMi>=10?Math.round(radiusMi):radiusMi.toFixed(1);
  label.textContent=`⭕ ${rLabel} mi radius · ${count.toLocaleString()} points`;
  S._viewScanLabel=label;
}

// ==========================================
// UNIFIED RADAR SCAN ENGINE (Phase 2 consolidation)
// One engine for all four scan paths (scanRadarForStorms, scanRadarForView,
// scanRadarHiRes, pollOverheadRain). Center coords are ALWAYS explicit, so the
// old S.lat/S.lon overwrite hack (a known race in view/HiRes) is gone. Owns
// weather-maps.json fetching behind a 60s TTL cache. Returns raw points plus
// scan metadata; each caller's post-pipeline (spacingFilter, hook echoes,
// badges, zones, rain clock, scan snapshot, radar-age bookkeeping) stays in its
// own thin wrapper so per-caller behavior is preserved byte-for-byte.
//   runRadarScan({lat, lon, radiusMi, zoom, step, minDbz, source,
//                 forceRVRefresh, keepStaleTilePath, cacheBustNexrad})
//     -> { points, frames, tilePath, radarAgeMs, zoom } | null
//   Returns null when RainViewer is selected but no usable tile path exists
//   (caller runs its own "no radar data" fallback).
// ==========================================
// v7.22: NEXRAD outage bench. The Iowa State composite is the US default, and
// when it goes down the app used to render nothing but lightning — the scan
// reported failed tiles, kept the last good picture and stopped there. Now a
// dead NEXRAD benches itself for 10 minutes and everything falls through to
// RainViewer, which is global and independent. The bench expires on its own so
// NEXRAD comes straight back; picking a source by hand clears it immediately.
// v8.34: the 10-minute NEXRAD bench survives a reload. During the Dec 21 IEM
// outage every fresh load waited ~20 s on dead NEXRAD tiles (showing "radar
// data unavailable") before falling back to RainViewer.
const _NEXRAD_BAD_KEY='st_nexradBadUntil';
let _nexradBadUntil=(()=>{try{const v=+localStorage.getItem(_NEXRAD_BAD_KEY)||0;return v>Date.now()&&v<Date.now()+10*60000+5000?v:0}catch(e){return 0}})();
function _markNexradBad(){_nexradBadUntil=Date.now()+10*60000;try{localStorage.setItem(_NEXRAD_BAD_KEY,String(_nexradBadUntil))}catch(e){}}
function nexradBenched(){return Date.now()<_nexradBadUntil}
function clearRadarSourceBench(){_nexradBadUntil=0;S._nexradProvenAt=0;try{localStorage.removeItem(_NEXRAD_BAD_KEY)}catch(e){}}

// ==========================================================================
// Give NEXRAD 30 seconds from the FIRST actual radar request, not the location
// fix: weather loading must not consume its budget. A single usable tile is
// proof of life, even if a large-area scan is still waiting on other tiles.
const RADAR_WATCHDOG_MS=30000;
// Probe NOAA in parallel after 6 seconds; never block fallback on the probe.
const RADAR_PROBE_AT_MS=6000;
let _radarWatchdogTimer=null,_radarProbeTimer=null;
let _radarWatchdogEpoch=0,_radarWatchdogTarget=null;
function _radarRequestContext(lat,lon){return{lat,lon,epoch:_radarWatchdogEpoch}}
function _radarRequestCurrent(request){
  return !request||(request.epoch===_radarWatchdogEpoch
    &&Math.abs(request.lat-S.lat)<0.00001&&Math.abs(request.lon-S.lon)<0.00001);
}
function _clearRadarWatchdog(){
  if(_radarWatchdogTimer){clearTimeout(_radarWatchdogTimer);_radarWatchdogTimer=null}
  if(_radarProbeTimer){clearTimeout(_radarProbeTimer);_radarProbeTimer=null}
}
function radarWatchdogPending(){return !!_radarWatchdogTimer}
function _radarSourceProved(src,request){
  if(!_radarRequestCurrent(request))return;
  // v7.25: imagery loading is not proof of life while live lightning says the
  // field it drew is wrong. Without this the map overlay's own 'load' event
  // disarms the watchdog even when the complete field is contradicted.
  if(S._radarContradictedSrc===src&&Date.now()-(S._radarContradictedAt||0)<LTG_CONTRADICT_HOLD_MS)return;
  if(src==='nexrad'){S._nexradProvenAt=Date.now();_clearRadarWatchdog()}
  else if(src==='noaa'){S._noaaProvenAt=Date.now();_clearRadarWatchdog()}
  else S._rvProvenAt=Date.now();
  if(S._radarUnavailable){S._radarUnavailable=false;if(S.map&&typeof showRadarLayer==='function')showRadarLayer(S.map)}
}
// The honest end state: neither source is reachable. Say so instead of leaving
// an empty basemap that reads as "no rain".
function radarUnavailable(){
  S._radarUnavailable=true;
  const lbl=document.getElementById('radar-source-label');
  if(lbl)lbl.textContent='\u26A0\uFE0F Radar is currently unavailable \u00B7 \uD83D\uDCCD Home \u00B7 \uD83D\uDD0D Scan here \u00B7 \uD83D\uDD26 HD Scan';
  const el=document.getElementById('radar-time');if(el)el.textContent='no radar';
  if(typeof toast==='function'&&(!S._radarDownToastAt||Date.now()-S._radarDownToastAt>600000)){
    S._radarDownToastAt=Date.now();
    toast('\uD83D\uDCE1 Radar is currently unavailable \u2014 lightning only');
  }
}
function armRadarWatchdog(lat,lon){
  _clearRadarWatchdog();
  _radarWatchdogEpoch++;
  _radarWatchdogTarget=null;
  S._nexradProvenAt=0;
  S._radarLocAt=Date.now();
  S._radarRequestAt=0;
  // Outside CONUS the app is already on RainViewer, which has no second source
  // to fail over to — the unavailable state below covers that case instead.
  if(typeof isUSLocation==='function'&&!isUSLocation(lat,lon))return;
  if(S.radarSource!=='nexrad')return;
  _radarWatchdogTarget={lat,lon};
}
function _startRadarWatchdog(lat,lon){
  if(!_radarWatchdogTarget||S.radarSource!=='nexrad'||S._nexradProvenAt||S._radarRequestAt)return;
  if(Math.abs(lat-_radarWatchdogTarget.lat)>0.00001||Math.abs(lon-_radarWatchdogTarget.lon)>0.00001)return;
  const request=_radarRequestContext(lat,lon);
  if(!_radarRequestCurrent(request))return;
  S._radarRequestAt=Date.now();
  // v8.76: the clock runs from the speed test's answer, at the speed it measured
  if(netIsReady())_armRadarClocks(request);
  else netReady().then(()=>{if(_radarRequestCurrent(request)&&!S._nexradProvenAt)_armRadarClocks(request)});
}
function _armRadarClocks(request){
  _radarWatchdogTimer=setTimeout(()=>{
    if(_radarRequestCurrent(request))_radarWatchdogFire(request);
  },netWaitMs(RADAR_WATCHDOG_MS));
  _radarProbeTimer=setTimeout(()=>{
    _radarProbeTimer=null;
    if(!_radarRequestCurrent(request)||S.radarSource!=='nexrad'||S._nexradProvenAt)return;
    if(typeof probeNoaaRadar==='function')probeNoaaRadar().catch(()=>{});
  },netWaitMs(RADAR_PROBE_AT_MS));
}
function _radarWatchdogFire(request){
  _radarWatchdogTimer=null;
  if(request&&!_radarRequestCurrent(request))return;
  if(S.radarSource!=='nexrad'||S._nexradProvenAt)return;
  _markNexradBad();
  // Ignore completions from the timed-out attempt; a late old tile must not
  // prove NEXRAD after RainViewer has already taken over.
  _radarWatchdogEpoch++;
  _radarWatchdogTarget=null;
  S._radarRequestAt=0;
  // v7.24: NOAA only gets picked here if its probe actually passed; otherwise
  // this is exactly the v7.23 behaviour and RainViewer takes over.
  const next=(typeof noaaReady==='function'&&noaaReady())?'noaa':'rainviewer';
  console.warn('[RADAR] no usable NEXRAD imagery '+(RADAR_WATCHDOG_MS/1000)+' s after radar requests began \u2014 forcing '+radarSrcLabel(next));
  S.radarSource=next;S._radarSrcSwitchedAt=Date.now();
  if(typeof toast==='function')toast('\uD83D\uDCE1 NEXRAD not responding \u2014 switched to '+radarSrcLabel(next));
  if(S.map&&typeof showRadarLayer==='function')showRadarLayer(S.map);
  _rescanWhenIdle(0);
}
// A NEXRAD scan may still be finishing when the watchdog fires. Let it finish
// rather than racing it, then rescan on RV.
function _rescanWhenIdle(tries){
  if(S._fullScanActive&&tries<40){setTimeout(()=>_rescanWhenIdle(tries+1),500);return}
  if(typeof scanRadarForStorms==='function')scanRadarForStorms();
}
if(typeof window!=='undefined'){window.armRadarWatchdog=armRadarWatchdog;window.radarUnavailable=radarUnavailable;window.radarWatchdogPending=radarWatchdogPending;}

// ==========================================================================
// v7.24: NOAA as a THIRD radar leg, and it has to earn its place at runtime.
//
// NOAA's own GeoServer serves the quality-controlled CONUS base-reflectivity
// mosaic with no API key, which makes it a genuine third US source: NEXRAD →
// NOAA → RainViewer. What it is NOT is verified — the exact service path has
// moved before (nowCOAST was retired and folded into opengeo), the layer name
// could change again, the response may or may not carry CORS headers, and the
// default GeoServer style may or may not be the same reflectivity ramp our
// nexradToDbz() converter is built around. Guessing wrong on any one of those
// silently produces a blank radar or, worse, fictional storm cells.
//
// So nothing routes to NOAA until a probe proves the whole path end to end:
//   1. a candidate endpoint actually returns a decodable image
//   2. the canvas is readable (no CORS taint) so we can extract points at all
//   3. the pixels it returns are recognised by the NEXRAD colour ramp
// The probe insists on seeing REAL ECHOES before it passes — an empty frame
// proves nothing (an unknown layer returns a transparent tile too), so it is
// treated as a failure and retried later rather than accepted on faith. If no
// candidate clears all three bars, NOAA is skipped entirely and the chain is
// exactly the NEXRAD → RainViewer of v7.23. A wrong guess costs a single
// 256 px request and nothing else.
const NOAA_WMS_CANDIDATES=[
  {base:'https://opengeo.ncep.noaa.gov/geoserver/conus/conus_bref_qcd/ows',layer:'conus_bref_qcd'},
  {base:'https://opengeo.ncep.noaa.gov/geoserver/conus/ows',layer:'conus_bref_qcd'},
  {base:'https://opengeo.ncep.noaa.gov/geoserver/ows',layer:'conus:conus_bref_qcd'}
];
const _WM_R=20037508.342789244;      // Web Mercator half-extent, metres
// WMS 1.1.1 + SRS=EPSG:3857 so the bbox is always minx,miny,maxx,maxy — 1.3.0
// flips axis order per-CRS and is a needless way to get a mirrored tile.
function _noaaWmsUrl(ep,z,x,y){
  const span=2*_WM_R/Math.pow(2,z);
  const minx=-_WM_R+x*span,maxx=minx+span,maxy=_WM_R-y*span,miny=maxy-span;
  return ep.base+'?service=WMS&version=1.1.1&request=GetMap&layers='+encodeURIComponent(ep.layer)
    +'&styles=&format=image%2Fpng&transparent=true&srs=EPSG%3A3857&width=256&height=256'
    +'&bbox='+minx.toFixed(3)+','+miny.toFixed(3)+','+maxx.toFixed(3)+','+maxy.toFixed(3);
}
// z4/x3/y5 covers most of the central + eastern US in one 256 px tile, so the
// odds of it holding some precipitation on any given day are very high.
const NOAA_PROBE_TILE={z:4,x:3,y:5};
const _NOAA_PROBE_OK_MS=30*60000,_NOAA_PROBE_BAD_MS=10*60000;
let _noaaProbe={ts:0,ok:false,ep:null,why:'not probed yet'};
let _noaaProbeInFlight=null;
function noaaReady(){return !!(_noaaProbe.ok&&_noaaProbe.ep&&Date.now()-_noaaProbe.ts<_NOAA_PROBE_OK_MS)}
function noaaEndpoint(){return noaaReady()?_noaaProbe.ep:null}
function _markNoaaBad(why){_noaaProbe={ts:Date.now(),ok:false,ep:null,why:why||'scan failed'}}
function noaaProbeState(){return{ok:noaaReady(),why:_noaaProbe.why,base:_noaaProbe.ep?_noaaProbe.ep.base:null,ts:_noaaProbe.ts}}
async function _probeOneNoaa(ep){
  if(typeof loadTileImage!=='function'||typeof document==='undefined')return{ok:false,why:'no tile loader in this context'};
  const img=await loadTileImage(_noaaWmsUrl(ep,NOAA_PROBE_TILE.z,NOAA_PROBE_TILE.x,NOAA_PROBE_TILE.y));
  if(!img)return{ok:false,why:'no decodable image returned'};
  let data;
  try{
    const c=document.createElement('canvas');c.width=256;c.height=256;
    const cx=c.getContext('2d',{willReadFrequently:true});
    cx.drawImage(img,0,0);
    data=cx.getImageData(0,0,256,256).data;
  }catch(e){return{ok:false,why:'canvas tainted — no CORS header, pixels unreadable'}}
  let colored=0,known=0;
  for(let i=0;i<data.length;i+=16){          // every 4th pixel — 16k samples
    if(data[i+3]<30)continue;
    colored++;
    if(nexradToDbz(data[i],data[i+1],data[i+2],data[i+3])>0)known++;
  }
  // An empty frame is indistinguishable from a wrong layer name answering with
  // a transparent tile, so it is NOT a pass. Retry on the next outage instead.
  if(colored<150)return{ok:false,why:'probe frame had no echoes — palette unverifiable'};
  const pct=Math.round(known/colored*100);
  if(pct<70)return{ok:false,why:'palette is not the NEXRAD ramp ('+pct+'% of pixels recognised)'};
  return{ok:true,why:'palette matches ('+pct+'% of pixels recognised)'};
}
async function probeNoaaRadar(force){
  const fresh=_noaaProbe.ts&&(Date.now()-_noaaProbe.ts)<(_noaaProbe.ok?_NOAA_PROBE_OK_MS:_NOAA_PROBE_BAD_MS);
  if(!force&&fresh)return noaaReady();
  if(_noaaProbeInFlight)return _noaaProbeInFlight;
  _noaaProbeInFlight=(async()=>{
    try{
      for(const ep of NOAA_WMS_CANDIDATES){
        const v=await _probeOneNoaa(ep);
        if(v.ok){
          _noaaProbe={ts:Date.now(),ok:true,ep:ep,why:v.why};
          console.log('[RADAR] NOAA probe PASSED \u2014 '+ep.base+' ('+v.why+')');
          return true;
        }
        console.warn('[RADAR] NOAA probe rejected '+ep.base+': '+v.why);
      }
      _noaaProbe={ts:Date.now(),ok:false,ep:null,why:'no candidate endpoint passed the probe'};
      return false;
    }finally{_noaaProbeInFlight=null}
  })();
  return _noaaProbeInFlight;
}
// ==========================================================================
// v7.25: OBSERVED LIGHTNING AS AN INDEPENDENT WITNESS.
//
// Every outage test up to v7.24 asked the radar about itself: did its tiles
// fail, did they decode, did they time out. A source that answers 200 with
// valid but empty imagery passes all of those and reports clear skies, and the
// watchdog counts a decoded tile as proof of life and disarms. That is the case
// that kept showing a blank map with lightning all over it.
//
// Real lightning is the check that does not come from the radar. A cloud-to-
// ground strike cannot happen without a convective core, so observed strikes
// inside the scan radius while the reflectivity field came back COMPLETELY
// empty is a contradiction, and the radar is the one that is wrong. Radar-
// derived lightning estimates are excluded by ltgLive() — those are computed
// FROM reflectivity, so they could never disagree with it.
//
// Three strikes minimum, so one stray geolocated flash can never flip sources.
const LTG_CONTRADICT_MIN=3;        // total blank: 3 strikes in range is enough
const LTG_CONTRADICT_STRONG=5;     // partial blank: needs a clearer signal
const LTG_SAMPLE_MAX=40;           // strikes examined, so this stays cheap on mobile
const LTG_ECHO_NEAR_MI=15;         // an echo this close to a strike vindicates the radar
const LTG_CONTRADICT_HOLD_MS=5*60000;
// Only these two feeds are OBSERVED strikes. The third lightning source is a
// radar-derived estimate (cells >=48 dBZ) — it is computed FROM reflectivity,
// so letting it near this check would make the radar its own witness and the
// contradiction could never fire. ltgLive() is already false for it today; this
// guard makes that a rule rather than a coincidence a later edit could undo.
const LTG_OBSERVED_SRC={warpulse:1,glm:1};
function lightningContradictsRadar(points,lat,lon,radiusMi){
  if(typeof ltgLive!=='function'||!ltgLive())return 0;
  if(!S._ltgStrikes||!LTG_OBSERVED_SRC[S._ltgStrikes.src])return 0;
  const fl=S._ltgStrikes.flashes||[];
  if(fl.length<LTG_CONTRADICT_MIN)return 0;
  const atHome=(lat===S.lat&&lon===S.lon);
  const inRange=[];
  for(const f of fl){
    const d=(atHome&&f.distMi!=null)?f.distMi:haversine(lat,lon,f.lat,f.lon);
    if(d<=radiusMi){inRange.push(f);if(inRange.length>=LTG_SAMPLE_MAX)break}
  }
  if(inRange.length<LTG_CONTRADICT_MIN)return 0;
  if(!points||!points.length)return inRange.length;   // the observed case: a wholly empty field
  // Partial breakage: echoes exist somewhere, but not one of them is anywhere
  // near a strike. Held to a higher bar because a decaying cell can outlive its
  // core briefly. A degree box costs a fraction of a haversine, and the loop
  // exits on the first strike that HAS an echo beside it — the normal case.
  if(inRange.length<LTG_CONTRADICT_STRONG)return 0;
  const dLat=LTG_ECHO_NEAR_MI/69;
  for(const f of inRange){
    const dLon=LTG_ECHO_NEAR_MI/(69*Math.max(0.2,Math.cos(f.lat*Math.PI/180)));
    for(const p of points){
      if(Math.abs(p.lat-f.lat)<=dLat&&Math.abs(p.lng-f.lon)<=dLon)return 0;
    }
  }
  return inRange.length;
}
// Called when observed strikes ARRIVE. The boot scan usually finishes before the
// first lightning fetch lands, so the scan's own check can't see a contradiction
// that only becomes visible seconds later — this is what re-opens the question.
function maybeRadarContradicted(){
  if(S.lat==null||!S.scanTime||S._fullScanActive)return false;
  // Judge a source only on a scan it actually produced. Without this, the first
  // strikes to arrive after a switch would convict the incoming source for the
  // empty field the outgoing one left behind — and on the last rung that reads
  // as "radar unreliable" a second after we just moved to it.
  if(S._radarSrcSwitchedAt&&S.scanTime<=S._radarSrcSwitchedAt)return false;
  const src=S.radarSource;
  if(S._radarContradictedSrc===src&&Date.now()-(S._radarContradictedAt||0)<LTG_CONTRADICT_HOLD_MS)return false;
  const n=lightningContradictsRadar(S._rawScanPts||[],S.lat,S.lon,S.scanRadius);
  if(!n)return false;
  S._radarContradictedSrc=src;S._radarContradictedAt=Date.now();
  console.warn('[RADAR] '+radarSrcLabel(src)+' shows no echoes near '+n+' observed strikes inside '+S.scanRadius+' mi');
  if(src==='rainviewer'){
    // Last rung — there is nowhere left to go, so say the honest thing rather
    // than let the map read as clear skies.
    if(typeof toast==='function'&&(!S._ltgContradictToastAt||Date.now()-S._ltgContradictToastAt>600000)){
      S._ltgContradictToastAt=Date.now();
      toast('\u26A1 Lightning detected but the radar shows no echoes \u2014 radar data looks unreliable right now');
    }
    return false;
  }
  if(src==='noaa')_markNoaaBad('empty field contradicted by observed lightning');else _markNexradBad();
  const next=(src==='nexrad'&&noaaReady())?'noaa':'rainviewer';
  S.radarSource=next;S._radarSrcSwitchedAt=Date.now();
  if(typeof toast==='function')toast('\u26A1 Radar showed nothing while lightning is striking \u2014 switched to '+radarSrcLabel(next));
  if(S.map&&typeof showRadarLayer==='function')showRadarLayer(S.map);
  _rescanWhenIdle(0);
  return true;
}
function radarSrcLabel(src){
  src=src||S.radarSource;
  return src==='nexrad'?'NEXRAD':src==='noaa'?'NOAA MRMS':'RainViewer';
}
if(typeof window!=='undefined'){window.probeNoaaRadar=probeNoaaRadar;window.noaaProbeState=noaaProbeState;window.radarSrcLabel=radarSrcLabel;window.lightningContradictsRadar=lightningContradictsRadar;window.maybeRadarContradicted=maybeRadarContradicted;}
let _rvScanFramesCache={ts:0,frames:null,tilePath:null};
const _RV_SCAN_FRAMES_TTL_MS=60000;
async function _fetchRvScanFrames(forceRefresh){
  // Returns {frames, tilePath} on a successful fetch (tilePath null if the API
  // returned no frames), or null if the fetch itself threw. A 60s TTL cache
  // stops the four scan paths each hammering weather-maps.json; the overhead
  // poll passes forceRefresh to always pull a fresh no-store copy.
  if(!forceRefresh&&_rvScanFramesCache.tilePath&&(Date.now()-_rvScanFramesCache.ts)<_RV_SCAN_FRAMES_TTL_MS){
    return{frames:_rvScanFramesCache.frames,tilePath:_rvScanFramesCache.tilePath};
  }
  try{
    const opts={signal:netTimeout(6000),...(forceRefresh?{cache:'no-store'}:{})};
    const rv=await fetch('https://api.rainviewer.com/public/weather-maps.json',opts).then(r=>r.json());
    const past=rv.radar?.past||[];
    const nowcast=rv.radar?.nowcast||[];
    const frames=past.concat(nowcast);
    const tilePath=frames.length?frames[frames.length-1].path:null;
    if(tilePath)_rvScanFramesCache={ts:Date.now(),frames,tilePath};
    return{frames,tilePath};
  }catch(e){return null}
}
// v8.78: holes in a NOAA picture (Dec 30 2026: Iowa State's server refused 10-21 of ~40
// images per scan for an hour, and the card could only say "coverage partial").
// 1) each image that failed is asked for once more; 2) what is still missing is read from
// RainViewer, only inside the missing squares, so the sharper NOAA images stay.
const RADAR_RETRY_MS=1200,RADAR_RETRY_MAX_MS=12000;
async function _retryFailedTiles(tiles,results,startedAt,scanOne){
  const bad=results.reduce((a,r,i)=>{if(r===null)a.push(i);return a},[]);
  // none loaded: the source is down, so go straight to the next one. Slow failures were
  // timeouts: asking again would only double the wait.
  if(!bad.length||bad.length===results.length||Date.now()-startedAt>netWaitMs(RADAR_RETRY_MAX_MS))return 0;
  await new Promise(r=>setTimeout(r,RADAR_RETRY_MS));
  S._corruptTiles=0;   // every garbled image is among the ones asked again
  const again=await Promise.all(bad.map(i=>scanOne(tiles[i],true)));
  again.forEach((r,k)=>{results[bad[k]]=r});
  return again.filter(r=>r!==null).length;
}
// tiles: the missing squares at `zoom`. Returns the points inside them and the squares
// RainViewer could not give either.
async function _fillRadarHoles(tiles,zoom,o){
  const none={points:[],missing:tiles};
  const rv=await _fetchRvScanFrames(false);
  if(!rv||!rv.tilePath)return none;
  const z=Math.min(zoom,radarMaxNative('rainviewer')),d=zoom-z,key=(x,y)=>x+'/'+y;
  const parents=new Map();
  for(const t of tiles){const x=t.tx>>d,y=t.ty>>d,k=key(x,y);if(!parents.has(k))parents.set(k,{x,y})}
  const garbled=S._corruptTiles;
  const got=new Map(await Promise.all([...parents].map(async([k,p])=>[k,
    await scanTileForPoints(`https://tilecache.rainviewer.com${rv.tilePath}/256/${z}/${p.x}/${p.y}/2/1_1.png`,p.x,p.y,z,rvToDbz,o.minDbz,o.radiusMi,o.step,o.lat,o.lon)])));
  S._corruptTiles=garbled;
  const want=new Set(),missing=[];
  for(const t of tiles){if(got.get(key(t.tx>>d,t.ty>>d))===null)missing.push(t);else want.add(key(t.tx,t.ty))}
  const points=[];
  for(const pts of got.values())for(const p of pts||[])if(want.has(key(lonToTileX(p.lng,zoom),latToTileY(p.lat,zoom))))points.push(p);
  return{points,missing};
}
async function runRadarScan(opts){
  // v6.87: tell the net monitor our tile burst is in flight so its speed
  // probe doesn't measure OUR traffic and cry "🐢 slow". Refreshed to a
  // short grace window when the scan finishes (below).
  S._netBusyUntil=Date.now()+120000;
  const lat=opts.lat,lon=opts.lon;
  const request=_radarRequestContext(lat,lon);
  const radiusMi=opts.radiusMi!=null?opts.radiusMi:80;
  const source=opts.source||'nexrad';
  const useNexrad=source==='nexrad'&&!nexradBenched();   // v7.22: a benched NEXRAD routes onward
  const useNoaa=source==='noaa'&&noaaReady();            // v7.24: only ever true once the probe passed
  // Both US mosaics are read through the same NEXRAD reflectivity ramp and the
  // same zoom ladder; RainViewer has its own palette and coarser native tiles.
  const useHiPal=useNexrad||useNoaa;
  const minDbz=opts.minDbz!=null?opts.minDbz:15;
  const step=opts.step; // undefined => scanTileForPoints falls back to S._scanStep
  const forceRVRefresh=!!opts.forceRVRefresh;
  const keepStaleTilePath=!!opts.keepStaleTilePath;
  // The IEM N0Q tile URL can be served stale by an intermediary cache when
  // reused. Bust by default for each scan; callers may explicitly opt out.
  const cacheBustNexrad=useNexrad&&opts.cacheBustNexrad!==false;
  // Zoom: explicit (fixed) when provided; otherwise auto from radius, then the
  // >48-tile guard walks it down — the guard only runs in the auto path so it
  // matches storms/view exactly while hi-res/overhead keep their fixed zoom.
  const autoZoom=(opts.zoom==null);
  let zoom=autoZoom?(useHiPal?(radiusMi<=15?11:radiusMi<=30?10:radiusMi<=50?9:8):(radiusMi<=30?8:7)):opts.zoom;
  // v8.34: RainViewer serves no tiles past its native depth (RADAR_MAX_NATIVE,
  // z7) — the 3-mi overhead check and every <=30-mi scan asked z8 and every
  // tile failed (Dec 21 logs: "2/2 tiles failed"), so "raining here" never
  // worked on RainViewer. Never ask deeper than the map itself does.
  if(!useHiPal){const rvMax=(typeof radarMaxNative==='function')?radarMaxNative('rainviewer'):7;if(zoom>rvMax)zoom=rvMax}
  const radiusDeg=radiusMi/69.0;
  const northLat=lat+radiusDeg,southLat=lat-radiusDeg;
  const eastLon=lon+radiusDeg/Math.cos(lat*Math.PI/180);
  const westLon=lon-radiusDeg/Math.cos(lat*Math.PI/180);
  let minTX=lonToTileX(westLon,zoom),maxTX=lonToTileX(eastLon,zoom);
  let minTY=latToTileY(northLat,zoom),maxTY=latToTileY(southLat,zoom);
  if(autoZoom){
    while((maxTX-minTX+1)*(maxTY-minTY+1)>48&&zoom>(useHiPal?8:7)){
      zoom--;minTX=lonToTileX(westLon,zoom);maxTX=lonToTileX(eastLon,zoom);
      minTY=latToTileY(northLat,zoom);maxTY=latToTileY(southLat,zoom);
    }
  }
  let frames=S.radarFrames,tilePath=S._rvTilePath;
  if(!useHiPal){
    const rvRes=await _fetchRvScanFrames(forceRVRefresh);
    if(rvRes&&rvRes.tilePath){
      frames=rvRes.frames;tilePath=rvRes.tilePath;S._rvTilePath=tilePath;
    }else if(keepStaleTilePath&&S._rvTilePath){
      // overhead poll: fetch failed or returned no frames — reuse the last
      // known tile path instead of aborting the quick rain check.
      tilePath=S._rvTilePath;if(rvRes&&rvRes.frames)frames=rvRes.frames;
    }else{
      if(!keepStaleTilePath)S._rvTilePath=null;
      if(!S._rvTilePath)return null;
    }
  }
  const colorFn=useHiPal?nexradToDbz:rvToDbz;
  const _noaaEp=useNoaa?noaaEndpoint():null;
  const ts=cacheBustNexrad
    ?Math.max(Date.now(),(S._lastNexradScanCacheBust||0)+1)
    :Date.now();
  if(cacheBustNexrad)S._lastNexradScanCacheBust=ts;
  S._corruptTiles=0;   // v6.83: scanTileForPoints bumps this per garbled tile
  const tilePromises=[],tiles=[],_startedAt=Date.now();
  const scanOne=(t,again)=>scanTileForPoints(again&&useNexrad?t.url+(t.url.includes('?')?'&':'?')+'r=1':t.url,t.tx,t.ty,zoom,colorFn,minDbz,radiusMi,step,lat,lon);
  if(useNexrad)_startRadarWatchdog(lat,lon);
  for(let tx=minTX;tx<=maxTX;tx++){
    for(let ty=minTY;ty<=maxTY;ty++){
      const url=useNoaa
        ?_noaaWmsUrl(_noaaEp,zoom,tx,ty)
        :useNexrad
        ?`https://iem.weather.im/cache/tile.py/1.0.0/nexrad-n0q-900913/${zoom}/${tx}/${ty}.png${cacheBustNexrad?`?t=${ts}`:''}`
        :`https://tilecache.rainviewer.com${tilePath}/256/${zoom}/${tx}/${ty}/2/1_1.png`;
      tiles.push({tx,ty,url});
      tilePromises.push(scanOne(tiles[tiles.length-1]).then(points=>{
        // Do not wait for Promise.all: one decoded (possibly dry) tile proves
        // reachability while the rest of a 200-mile scan is still loading.
        if(useNexrad&&points!==null)_radarSourceProved('nexrad',request);
        return points;
      }));
    }
  }
  const tileResults=await Promise.all(tilePromises);
  const _again=await _retryFailedTiles(tiles,tileResults,_startedAt,scanOne);
  if(_again)console.log('[SCAN] '+_again+' radar image(s) loaded on the second try');
  // v6.72: scanTileForPoints returns NULL for a tile that failed at the
  // network level (timeout/error) vs [] for a genuinely dry tile. Count the
  // failures so commitScanResults can tell a broken refresh from clear skies.
  let failedTiles=0,filledTiles=0;
  const points=[];
  for(const r of tileResults){
    if(r===null){failedTiles++;continue}
    for(const p of r)points.push(p);
  }
  if(useHiPal&&failedTiles&&failedTiles<tileResults.length){
    const fill=await _fillRadarHoles(tiles.filter((t,i)=>tileResults[i]===null),zoom,{minDbz,radiusMi,step,lat,lon});
    filledTiles=failedTiles-fill.missing.length;failedTiles=fill.missing.length;
    for(const p of fill.points)points.push(p);
    if(filledTiles)console.log('[SCAN] RainViewer filled '+filledTiles+' of '+tileResults.length+' squares ('+fill.points.length+' points)');
  }
  if(failedTiles)console.warn('[SCAN] '+failedTiles+'/'+tileResults.length+' tiles failed to load');
  // v7.23: a single decoded tile proves the source is alive — that is what
  // disarms the watchdog. Deliberately NOT gated on finding echoes: a clear
  // sky is a working radar, not an outage.
  const _srcNow=useNoaa?'noaa':useNexrad?'nexrad':'rainviewer';
  const _ltgSays=lightningContradictsRadar(points,lat,lon,radiusMi);
  if(_ltgSays){
    S._radarContradictedSrc=_srcNow;S._radarContradictedAt=Date.now();
    console.warn('[SCAN] '+radarSrcLabel(_srcNow)+' returned an empty field while '+_ltgSays+' observed strikes are inside '+radiusMi+' mi — treating the radar as wrong');
  }else if(S._radarContradictedSrc===_srcNow&&points.length){S._radarContradictedSrc=null}
  if(tileResults.length&&failedTiles<tileResults.length&&!_ltgSays)_radarSourceProved(_srcNow,request);
  else if(!useHiPal&&tileResults.length&&failedTiles>=tileResults.length&&(nexradBenched()||opts._srcLevel||(typeof isUSLocation==='function'&&!isUSLocation(lat,lon))))radarUnavailable();
  // v7.22: NEXRAD produced nothing usable — every tile failed (each waits up to
  // 15 s), or they resolved with no data at all. Bench it and run the SAME scan
  // against RainViewer rather than handing the caller an empty picture.
  // v7.24: the ladder is NEXRAD → NOAA → RainViewer, and NOAA is only a rung on
  // it when its probe passed. _srcLevel bounds the recursion at two hops.
  const _lvl=opts._srcLevel||0;
  if(useHiPal&&_lvl<2&&tileResults.length&&(failedTiles>=tileResults.length||(failedTiles>0&&!points.length)||_ltgSays)){
    const _srcName=useNoaa?'NOAA':'NEXRAD';
    const _why=_ltgSays?('an empty field with '+_ltgSays+' observed strikes in range'):(failedTiles+'/'+tileResults.length+' tiles');
    if(useNoaa)_markNoaaBad(_ltgSays?'empty field contradicted by observed lightning':'every tile failed during a scan');else _markNexradBad();
    const _next=(useNexrad&&_lvl===0&&noaaReady())?'noaa':'rainviewer';
    console.warn('[SCAN] '+_srcName+' unusable ('+_why+') — falling back to '+radarSrcLabel(_next));
    const _alt=await runRadarScan(Object.assign({},opts,{source:_next,zoom:undefined,_srcLevel:_lvl+1}));
    if(_alt&&_alt.points){
      S.radarFrames=_alt.frames||S.radarFrames;   // callers skip this when they think they are on NEXRAD
      // A two-hop fall (NEXRAD → NOAA → RainViewer) resolves innermost first,
      // so the rung that actually served the data must not be overwritten on
      // the way back out — and only the outermost frame speaks, so the toast
      // names the source the user really ended up on.
      if(!_alt.fellBackTo)_alt.fellBackTo=_next;
      if(_lvl===0&&typeof toast==='function'&&(!S._srcFallbackToastAt||Date.now()-S._srcFallbackToastAt>600000)){
        S._srcFallbackToastAt=Date.now();
        toast('📡 '+_srcName+' unreachable — switched to '+radarSrcLabel(_alt.fellBackTo));
      }
      return _alt;
    }
  }
  // v6.83: corrupted tiles are counted inside failedTiles (they return null),
  // but get their own message — this is a data-provider problem, not network,
  // and the user staring at a garbled sector deserves to know the app saw it
  // too and refused to alert on it. Throttled to one toast per 10 minutes.
  if(S._corruptTiles){
    console.warn('[SCAN] '+S._corruptTiles+' tile(s) rejected as corrupted (wall of uniform extreme dBZ)');
    const nowMs=Date.now();
    if(typeof toast==='function'&&(!S._corruptToastAt||nowMs-S._corruptToastAt>600000)){
      S._corruptToastAt=nowMs;
      toast('📡 '+S._corruptTiles+' garbled radar tile'+(S._corruptTiles>1?'s':'')+' ignored — '+radarSrcLabel(source)+' is sending bad data in part of the area');
    }
  }
  const radarAgeMs=(typeof computeRadarAgeMs==='function')?computeRadarAgeMs(useHiPal,frames):RADAR_LATENCY_MS;
  S._netBusyUntil=Date.now()+8000; // v6.87: short grace so a queued probe still waits out the tail
  return{points,frames,tilePath,radarAgeMs,zoom,failedTiles,filledTiles,totalTiles:tileResults.length};
}

// ---------------------------------------------------------------------------
// v5.46: unified post-scan commit pipeline (Phase 3 of the scan consolidation).
// ONE place that commits engine results into app state and notifies every
// consumer (storm cards, badges, mini-sonar, hero zone, rain clock, ISO grid,
// map markers/zones, threat ticker) so the four scan paths can't drift apart.
// Caller-specific UI (toasts, overlays, SPC/NWS polygons, view circles,
// setView, path arrows, tiered hi-res, cell alerts, winds retry) stays in the
// callers, after this returns.
//
// opts:
//   useNexrad       fallback radar-age bookkeeping when radarAgeMs is absent
//   radarAgeMs      engine-computed age from runRadarScan (preferred)
//   hiRes           hi-res spacingFilter flag + sets S._lastScanWasHiRes
//   sonarZoomReset  hi-res: force sonar zoom to 15 mi before re-clustering
//   fullDetect      full home scan only: hook echoes + NWS-warning rotation
//   plotLabel       n => label for scanStep(3, ...); omitted = no scanStep
//   abortCheck      called after the 300ms plot pause; return false to abort
//                   (commit returns false; caller hides overlay and bails)
//   map             Leaflet map for markers/zones (defaults to S.map)
//   spliceRadiusMi + center {lat,lon}: overhead-poll mode — splice-merge the
//                   new points into S._rawScanPts inside the radius and
//                   refresh hero card + rain clock ONLY (no storm rebuild).
// Returns true when committed (false only when abortCheck failed).
// v8.66: weak scattered echoes under a clear, calm sky are the ground, not rain
// (falseEchoSky / falseEchoField, radar-shared.js; the alert scanner uses the same
// two). S._scanAll keeps every echo, so a later report or stronger echoes bring them
// straight back; S._rawScanPts is what the cards, arrivals and zones read.
function _falseEchoSkyNow(){
  const o=S._skyObs;if(!o||S.lat==null||haversine(o.lat,o.lon,S.lat,S.lon)>5)return false;
  const held=(Date.now()-o.at)/60000,list=o.list.map(s=>({...s,ageMin:s.ageMin==null?null:s.ageMin+held}));
  const h=S._hourlyData;let dry=null;
  if(h&&Array.isArray(h.time)){
    const i=h.time.findIndex(t=>new Date(t).getTime()>Date.now()-3600000);
    if(i>=0){let n=0;dry=true;for(let j=i;j<i+4&&j<h.time.length;j++,n++){
      const r=h.precipitation&&h.precipitation[j],pr=h.precipitation_probability&&h.precipitation_probability[j];
      if(r==null||r>0||pr==null||pr>20)dry=false}
      if(n<3)dry=null}
  }
  const c=S.weather||{};if(c.precipitation>0)dry=false;
  const ltg=!!(S._ltgStrikes&&(S._ltgStrikes.flashes||[]).some(f=>haversine(S.lat,S.lon,f.lat,f.lon)<=FE_RADIUS_MI));
  return falseEchoSky(list,dry,ltg);
}
function _screenFalseEchoes(all){
  S._scanAll=all;S._falseEcho=null;S._falseEchoShown=false;
  if(S.lat==null||!all.length||!_falseEchoSkyNow())return all;
  const reach=falseEchoReach(all,S.lat,S.lon);if(!reach)return all;
  const kept=all.filter(p=>haversine(S.lat,S.lon,p.lat,p.lng)>reach),n=all.length-kept.length;
  if(!n)return all;
  if(S.showClutter){S._falseEchoShown=true;return all}
  const st=S._skyObs.list.find(s=>s.cloudPct!=null&&s.dist<=30);
  S._falseEcho={n,reach,dot:all.some(p=>p.dbz>=40&&haversine(S.lat,S.lon,p.lat,p.lng)<=reach),all:!kept.length,line:falseEchoField(kept,S.lat,S.lon,Infinity,Infinity),station:st?st.src:'',fewClouds:!!(st&&st.cloudPct>10),breeze:S._skyObs.list.some(s=>s.dist<=30&&s.windKmh>8)};
  console.log('[FalseEcho] '+n+' echoes'+(kept.length?' within '+reach+' mi':'')+' under a clear, calm sky'+(st?' ('+st.src+')':'')+': hidden');
  return kept;
}
function falseEchoNote(){
  const f=S._falseEcho;if(!f)return'';
  return (f.dot?'Small':'Weak')+' radar specks'+(f.all?'':' within '+(S.radarMetric?Math.round(f.reach*1.609)+' km':f.reach+' mi'))+' are likely false echoes: '+(f.station?f.station+' reports':'stations report')+(f.fewClouds?' mostly clear':' clear')+(f.breeze?' skies and light wind.':', calm weather.');
}
// v8.79: a weak cell 6+ h off on a dry forecast (radar-shared.js): shown, but no arrival, badge or alert
function stormFarWeak(s){return !!(s&&s._eta&&farWeakArrival(s.dbz,s._eta.eta,S._hourlyData,Date.now()))}
// Weather often lands after the scan: judge the last scan again with it.
function recheckFalseEchoes(){
  if(!S._scanAll||!S._scanAll.length||!S._lastCommitOpts||S._fullScanActive||S.lat==null)return;
  const o=S._lastCommitOpts;if(o.lat!==S.lat||o.lon!==S.lon)return;
  const was=S._falseEcho?S._falseEcho.n:0,shown=S._falseEchoShown,all=S._scanAll;
  _screenFalseEchoes(all);
  if((S._falseEcho?S._falseEcho.n:0)===was&&S._falseEchoShown===shown)return;
  commitScanResults(all,{...o.opts,rescreen:true,radarAgeMs:(S._radarAgeMs||0)+Math.max(0,Date.now()-(S.scanTime||Date.now()))}).catch(e=>console.warn('[FalseEcho]',e.message));
}
async function commitScanResults(rawPoints,opts){
  opts=opts||{};
  // v6.72: KEEP-LAST-GOOD. When a large share of tiles failed at the NETWORK
  // level (very slow / dropping connection) and the field came back near-empty
  // while the previous scan had real echoes, this is a FAILED REFRESH — not
  // clear skies. Committing it wiped every storm and showed "All Clear" while
  // it was raining (the "very slow net erased my storms mid-scan" bug). Keep
  // the previous picture instead; scanTime is NOT updated, so the existing
  // staleness surfaces (Rain Clock "radar stale", scan-age readouts) stay
  // honest about the data being old. A clean scan that truly finds nothing
  // (few/no failed tiles) still clears storms exactly as before.
  if(opts.failedTiles&&opts.totalTiles){
    const failFrac=opts.failedTiles/opts.totalTiles;
    if(failFrac>=1){
      console.warn('[SCAN] every tile failed; refusing to commit empty radar');
      return false;
    }
    const prevPts=(S._rawScanPts&&S._rawScanPts.length)||0;
    const nearEmpty=rawPoints.length<Math.max(20,prevPts*0.2);
    if(failFrac>=0.4&&prevPts>0&&nearEmpty){
      console.warn('[SCAN] keep-last-good: '+opts.failedTiles+'/'+opts.totalTiles+' tiles failed, '+rawPoints.length+' pts vs '+prevPts+' before — refusing to commit a failed refresh');
      if(opts.spliceRadiusMi==null&&typeof toast==='function')toast('📶 Radar refresh failed ('+opts.failedTiles+'/'+opts.totalTiles+' tiles) — keeping last scan');
      return false;
    }
  }
  // --- overhead-poll splice mode ---
  if(opts.spliceRadiusMi!=null){
    const c=opts.center;
    const kept=(S._scanAll||S._rawScanPts||[]).filter(p=>haversine(c.lat,c.lon,p.lat,p.lng)>opts.spliceRadiusMi);
    S._rawScanPts=_screenFalseEchoes(kept.concat(rawPoints));
    if(typeof refreshHeroFromZone==='function')refreshHeroFromZone();
    if(typeof refreshRainClock==='function')refreshRainClock(true);
    return true;
  }
  // --- full commit ---
  S._radarNoPic=null;
  if(!opts.rescreen){const {abortCheck,plotLabel,sonarZoomReset,map,failedTiles,filledTiles,totalTiles,...keep}=opts;S._lastCommitOpts={lat:S.lat,lon:S.lon,opts:keep}}
  const _was=opts.rescreen?{t:S.scanTime,ms:S.lastScanMs,cov:S._lastRadarCoverage}:null;   // judged again, not scanned again
  rawPoints=_screenFalseEchoes(rawPoints);
  S._rawScanPts=rawPoints;
  if(opts.sonarZoomReset){_sonarZoomMi=15;localStorage.setItem('st_sonarZoom',15);S._sonarTotalSwept=0;S._sonarSweepAngle=0;_syncSonarZoomBtns();}
  // NOTE: _clusterSonarPoints fires refreshRainClock(true) internally
  // (gauges.js), so the rain clock briefly redraws with fresh raw points and
  // the PRIOR storm list; the explicit refresh after the 300ms pause below
  // converges it — same transient storms/view scans always had in v5.45.
  _clusterSonarPoints();
  // v8.25: a snow scan reads from 15 dBZ; storm cells (cards, ETAs, inbound
  // count, cones) still form only from echoes at the storm floor and up
  const _cellPts=opts.stormMinDbz!=null?rawPoints.filter(p=>p.dbz>=opts.stormMinDbz):rawPoints;
  S.storms=spacingFilter(_cellPts,!!opts.hiRes).sort((a,b)=>a.distance-b.distance);
  if(typeof clearStormArrivals==='function')clearStormArrivals();
  if(typeof bumpStormScanId==='function')bumpStormScanId();
  if(opts.fullDetect){
    console.log('[SCAN] after spacingFilter: '+S.storms.length+' storms');
    detectHookEchoes(rawPoints,S.storms);
    detectWarningRotation(S.storms); // v4.82: rotation gated on active NWS Tornado Warning
  }
  S.scanTime=Date.now();S.lastScanMs=Date.now();S._lastScanWasHiRes=!!opts.hiRes;
  if(typeof fetchWarningMotions==='function')fetchWarningMotions().catch(()=>{});   // v7.97: NWS line motion for LINE
  S._lastRadarCoverage={lat:S.lat,lon:S.lon,at:S.scanTime,failed:Number(opts.failedTiles)||0,filled:Number(opts.filledTiles)||0,total:Number(opts.totalTiles)||0};
  if(_was){S.scanTime=_was.t;S.lastScanMs=_was.ms;S._lastRadarCoverage=_was.cov}
  S._radarAgeMs=(opts.radarAgeMs!=null)?opts.radarAgeMs:((typeof computeRadarAgeMs==='function')?computeRadarAgeMs(!!opts.useNexrad):RADAR_LATENCY_MS);
  const actualSource=String(opts.actualSource||(opts.useNexrad?S.radarSource:'rainviewer')||'unknown').toLowerCase();
  // squares read from the other radar must not look like growth, decay or motion
  const failed=(Number(opts.failedTiles)||0)+(Number(opts.filledTiles)||0),total=Number(opts.totalTiles)||0;
  const lifecycleAge=Math.max(0,S._radarAgeMs||0);
  S._lastLifecycleScanMeta={
    validAt:Date.now()-lifecycleAge,
    recordedAt:Date.now(),
    radarAgeMs:lifecycleAge,
    source:actualSource,
    qualityOk:total>0&&failed/total<=0.05,
    configKey:[actualSource,opts.radiusMi||S.scanRadius||0,!!opts.hiRes,opts.step||S._scanStep||2,opts.zoom||'default'].join('|')
  };
  // v7.55: feed the measured LINE motion (linemotion.js), dated by radar valid time
  if(!_was&&!(total>0&&(Number(opts.filledTiles)||0)/total>0.05)&&typeof lineMotionOnScan==='function'&&S.lat!=null){try{lineMotionOnScan(rawPoints,{vt:Date.now()-(S._radarAgeMs||0),
    src:actualSource,hiRes:!!opts.hiRes,refLat:S.lat,refLon:S.lon})}catch(e){console.warn('[LineMotion]',e.message)}}
  if(typeof maybeLineMotionFromFrames==='function')try{maybeLineMotionFromFrames()}catch(e){}
  computeTopStorms();
  if(!_was)recordScanSnapshot();
  if(opts.plotLabel)scanStep(3,opts.plotLabel(S.storms.length));
  await new Promise(r=>setTimeout(r,300));
  if(opts.abortCheck&&!opts.abortCheck())return false;
  renderStorms();updateStormBadges();drawMiniSonar();
  if(typeof checkStormLifecycleAlerts==='function')checkStormLifecycleAlerts();
  if(typeof refreshHeroFromZone==='function')refreshHeroFromZone();
  if(typeof refreshRainClock==='function')refreshRainClock(true);
  if(typeof ISO!=='undefined'&&ISO.open){ISO._grid=buildTerrainGrid();ISO._dirty=true;}
  const map=opts.map||S.map;
  if(map){
    plotStormMarkers(map);
    if(S._rawScanPts.length>0){autoActivateZones()}
    else{clearStormZones();if(S.radarLayer&&!map.hasLayer(S.radarLayer))try{S.radarLayer.addTo(map)}catch(e){}}
    // v5.72: plot live-lightning LAST (after zones) so the dots sit on top, and
    // self-clear stale dots when ltgLive() has gone false (key removed / expired).
    if(typeof plotLightningStrikes==='function')plotLightningStrikes(map);
  }
  updateThreatTicker();
  if(typeof maybeRegionalRadarHistory==='function')setTimeout(()=>{maybeRegionalRadarHistory().catch(e=>console.warn('[Regional history]',e.message))},0);
  // v5.69: live lightning rides the scan pipeline (non-blocking — internally
  // throttled; v6.64: WarPulse key → GOES GLM satellite → radar estimate, per
  // Settings → Lightning source). Re-plots map/sonar on arrival.
  if(typeof refreshLightningStrikes==='function')refreshLightningStrikes();
  return true;
}

// The far scan (maybeRunOuterScan / renderOuterScan) lives in hexfar.js since v8.43.

// v5.69: real WarPulse strikes on the radar map, coloured by age (lightning.js);
// capped for mobile perf. Cleared and
// redrawn on every scan commit + every successful strike fetch. When live data
// is fresh, the radar-derived ⚡ estimates on storm cells are suppressed.
// v5.73: lightning layer toggle (⚡ button, left radar controls). Default ON.
function _ltgShown(){try{return localStorage.getItem('st_showLtg')!=='0'}catch(e){return true}}
function toggleLightning(){
  const on=!_ltgShown();
  try{localStorage.setItem('st_showLtg',on?'1':'0')}catch(e){}
  const btn=document.getElementById('btn-lightning');if(btn)btn.style.opacity=on?1:0.4;
  if(S.map&&typeof plotLightningStrikes==='function')plotLightningStrikes(S.map);
  if(typeof plotStormMarkers==='function'&&S.map)plotStormMarkers(S.map);
  if(typeof drawMiniSonar==='function')drawMiniSonar();
  if(typeof toast==='function')toast(on?'⚡ Lightning shown':'⚡ Lightning hidden');
}
if(typeof window!=='undefined'){window.toggleLightning=toggleLightning;window._ltgShown=_ltgShown;}
// v6.66: data-source credit shown while observed strikes are on the map —
// WarPulse's EULA (Section 6) requires visible attribution wherever their
// strikes display. The GLM source gets the equivalent NOAA credit.
// v6.70: moved from a floating in-map badge to the status bar under the map
// (where the refresh countdown used to sit — the countdown moved up into the
// page title), so it no longer overlaps the dBZ legend.
function _ltgMapAttrib(map,show){
  try{
    // Remove any legacy floating badge from pre-v6.70 renders.
    const old=map&&map.getContainer&&map.getContainer().querySelector('.ltg-attrib');
    if(old)old.remove();
    const el=document.getElementById('ltg-attrib-line');
    if(!el)return;
    if(!show){el.style.display='none';el.innerHTML='';return}
    el.style.display='inline';
    el.innerHTML=(S._ltgStrikes&&S._ltgStrikes.src==='glm')
      ?'⚡ Lightning data: NOAA GOES GLM satellite'
      :'⚡ Lightning data: <a href="https://lightningapi.dev/" target="_blank" rel="noopener" style="color:#facc15;text-decoration:none">WarPulse Lightning API</a>';
    el.innerHTML+='<br>'+ltgAgeKey(ltgWindowMin());
  }catch(e){}
}
function plotLightningStrikes(map){
  if(!S.ltgMarkers)S.ltgMarkers=[];
  S.ltgMarkers.forEach(m=>{try{map.removeLayer(m)}catch(e){}});
  S.ltgMarkers=[];
  if(typeof drawLtgRing==='function')drawLtgRing(map);
  if(typeof ltgClearTick==='function')ltgClearTick();
  if(typeof _ltgShown==='function'&&!_ltgShown()){_ltgMapAttrib(map,false);return}
  // v8.40: the user's own strikes plus, when the map is panned beyond range,
  // the strikes fetched for the area on screen
  const _own=ltgMapStrikes(Date.now());
  const _vw=(S._ltgViewStrikes&&Date.now()-S._ltgViewStrikes.ts<10*60000)?S._ltgViewStrikes.flashes:[];
  if(!_own.length&&!_vw.length){_ltgMapAttrib(map,false);return}
  _ltgMapAttrib(map,true);
  // v5.70: draw on a dedicated top pane (z above the hex/zone overlay so strikes
  // are never buried), and make the dots bigger with a dark halo so they read
  // against bright radar returns — the old 2.5 px stroke-less dots vanished.
  try{if(!map.getPane('ltgPane')){map.createPane('ltgPane');const p=map.getPane('ltgPane');if(p){p.style.zIndex=620;p.style.pointerEvents='none';}}}catch(e){}
  const havePane=(()=>{try{return !!map.getPane('ltgPane')}catch(e){return false}})();
  const now=Date.now();
  // v5.74: show strikes as ⚡ bolts (not plain dots that blend into the radar).
  // Cluster into ~0.03° (~2 mi) cells so it's one bolt per cell with a count,
  // like the sonar — keeps it readable and the marker count low on mobile.
  const cells=new Map();
  for(const f of _own.concat(_vw)){
    if(typeof f.lat!=='number'||typeof f.lon!=='number')continue;
    const qk=Math.round(f.lat/0.03)+'_'+Math.round(f.lon/0.03);
    const ageMin=f.t?(now-f.t)/60000:15;
    let c=cells.get(qk);
    if(!c){c={latSum:0,lonSum:0,n:0,minAge:ageMin,list:[]};cells.set(qk,c);}
    c.latSum+=f.lat;c.lonSum+=f.lon;c.n++;c.list.push(f);if(ageMin<c.minAge)c.minAge=ageMin;
  }
  const arr=[...cells.values()].sort((a,b)=>a.minAge-b.minAge).slice(0,220);
  for(const c of arr){
    const lat=c.latSum/c.n,lon=c.lonSum/c.n,ageMin=c.minAge;
    // real strikes PULSE (fresh <5 min) so they read as live vs the solid estimate.
    const cls=ageMin<5?'ltg-strike-real':'';
    const cnt=c.n>1?`<span style="font-size:8px;font-weight:800;color:#fff;text-shadow:0 0 2px #000,0 0 2px #000;margin-left:-1px;vertical-align:super">${c.n>99?'99+':c.n}</span>`:'';
    const html=`<div class="${cls}" style="line-height:1;white-space:nowrap">${ltgBoltSvg(ltgAgeColor(ageMin),17)}${cnt}</div>`;
    try{
      const m=L.marker([lat,lon],{icon:L.divIcon({className:'ltg-bolt',html,iconSize:[22,18],iconAnchor:[8,9]}),interactive:true,keyboard:false,bubblingMouseEvents:false,pane:havePane?'ltgPane':'markerPane'});
      m.on('click',ev=>openStrikePopup(map,lat,lon,c.list,ev.originalEvent));
      m.addTo(map);S.ltgMarkers.push(m);
    }catch(e){}
  }
}

// v8.70: tap a strike for its time, age, place and the nearest radar rain.
const LTG_RAIN_DBZ=20,LTG_RAIN_MI=25,LTG_COV_MS=20*60000;
// Miles from a strike to the nearest radar rain: {mi} when some is within
// LTG_RAIN_MI, {none:true} when the scans covered that whole area and saw none,
// null when they did not cover it (never call a strike rain-free on a guess).
function ltgRainNear(lat,lon,now=Date.now()){
  let mi=Infinity,covered=false;
  const see=(la,lo,dbz)=>{if(!(dbz>=LTG_RAIN_DBZ))return;const d=haversine(lat,lon,la,lo);if(d<mi)mi=d};
  const c=S._lastRadarCoverage,near=c&&now-c.at<LTG_COV_MS;
  if(near){
    for(const p of S._rawScanPts||[])see(p.lat,p.lng!=null?p.lng:p.lon,p.dbz);
    if(!c.failed&&haversine(c.lat,c.lon,lat,lon)+LTG_RAIN_MI<=(S.scanRadius||0))covered=true;
  }
  const f=S._hexFar;
  if(f&&now-f.at<LTG_COV_MS){
    for(const x of f.cells.values())see(x.lat,x.lon,x.dbz);
    if(near&&!c.failed&&!f.partial&&haversine(f.lat,f.lon,lat,lon)+LTG_RAIN_MI<=f.range)covered=true;
  }
  return mi<=LTG_RAIN_MI?{mi}:covered?{none:true}:null;
}
function _ltgAgo(ms){
  const m=Math.max(0,Math.floor(ms/60000)),s=Math.max(0,Math.floor(ms/1000));
  return s<60?s+' sec ago':m<60?m+' min ago':Math.floor(m/60)+' h '+(m%60)+' min ago';
}
// The feed's type is often blank ("null"), so it is shown only when it says something.
function ltgDetailRows(f,row){
  const t=String(f.type||'').toLowerCase().trim();
  const k=/^(cg|g|cloud[-_ ]?to[-_ ]?ground)/.test(t)?'cloud to ground':/^(ic|cc|c|cloud|intra|in[-_ ]?cloud)/.test(t)?'inside the cloud':'';
  return k?row('Type',k):'';
}
function strikePopupHtml(lat,lon,list,under,now=Date.now()){
  const L0=[...list].sort((a,b)=>(b.t||0)-(a.t||0)),f=L0[0]||{},n=L0.length;
  const row=(k,v)=>'<div style="display:flex;justify-content:space-between;gap:10px;padding:2px 0;font-size:.78em"><span style="color:#8899aa">'+k+'</span><span style="color:#e0e0e0;text-align:right">'+v+'</span></div>';
  const dist=mi=>S.radarMetric?Math.round(mi*1.60934)+' km':Math.round(mi)+' mi';
  let h='<div style="font-family:system-ui;min-width:180px"><div style="text-align:center;font-size:1.05em;font-weight:700;color:#facc15">⚡ '+(n>1?n+' strikes here':'Lightning strike')+'</div>';
  if(f.t){
    h+=row(n>1?'Latest':'Time',fmtClock(new Date(f.t),true))+row('Age',_ltgAgo(now-f.t));
    const old=L0[n-1];if(n>1&&old.t)h+=row('Earliest',fmtClock(new Date(old.t),true));
  }else h+=row('Time','not reported');
  if(S.lat!=null)h+=row('Location',dist(haversine(S.lat,S.lon,lat,lon))+' '+_dirWithDegrees(bearingDeg(S.lat,S.lon,lat,lon)));
  h+=ltgDetailRows(f,row);
  const r=ltgRainNear(lat,lon,now);
  if(r)h+=row('Nearest rain',r.none?'none within '+dist(LTG_RAIN_MI):r.mi<3?'at the strike':dist(r.mi)+' away');
  if(r&&r.none)h+='<div style="font-size:.72em;color:#fbbf24;margin-top:4px;line-height:1.35">No rain on radar near this strike. It may be a detection error or a strike placed in the wrong spot.</div>';
  if(under)h+='<div style="text-align:center;margin-top:6px"><button class="ltg-under small-btn" style="font-size:.75em;padding:6px 10px">Show what\'s underneath</button></div>';
  const src=S._ltgStrikes&&S._ltgStrikes.src==='glm'&&!f.view?'NOAA GOES GLM satellite':'<a href="https://lightningapi.dev/" target="_blank" rel="noopener" style="color:#facc15;text-decoration:none">WarPulse Lightning API</a>';
  return h+'<div style="font-size:.62em;color:#7f8c9b;margin-top:5px;text-align:center">Lightning data: '+src+'</div></div>';
}
// what a tap at this screen point would have hit with no lightning drawn on top
function _ltgUnder(map,e){
  const p=map.getPane('ltgPane');if(!p||!e||e.clientX==null)return null;
  const was=p.style.visibility;p.style.visibility='hidden';
  const el=document.elementFromPoint(e.clientX,e.clientY);p.style.visibility=was;
  const u=el&&el.closest?el.closest('.leaflet-interactive'):null;
  return u&&!(S._userMarker&&S._userMarker._path===u)?u:null;
}
function openStrikePopup(map,lat,lon,list,e){
  const under=_ltgUnder(map,e),x=e&&e.clientX,y=e&&e.clientY;
  const box=document.createElement('div');box.innerHTML=strikePopupHtml(lat,lon,list,!!under);
  const pop=L.popup({closeButton:true,className:'storm-popup',maxWidth:215,autoPan:!under,autoPanPaddingTopLeft:[58,72],autoPanPaddingBottomRight:[58,12]}).setLatLng([lat,lon]).setContent(box);
  const b=box.querySelector('.ltg-under');
  if(b)b.onclick=()=>{map.closePopup(pop);under.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y,view:window}))};
  pop.openOn(map);
}

async function scanRadarForView(){
  if(S._radarAnimPlaying)stopRadarAnim(S.map);
  if(!S.map)return;
  const center=S.map.getCenter();
  const cLat=center.lat,cLng=center.lng;
  const useNexrad=S.radarSource!=='rainviewer';   // v7.24: 'nexrad' or the probed 'noaa'
  const radius=S.scanRadius;
  showScanOverlay();
  // v4.76: gate on winds aloft before scanning/rendering points.
  const _vReqId=S._locReqId,_switched=radarSwitchMark();
  // v7.09: bounded — the boot gate may still be running; points must not wait on it
  const _waOk=await _waitWindsBounded(ensureWindsAloft(cLat,cLng,_vReqId),_waFirstPaintGrace());
  if(_vReqId!==S._locReqId){hideScanOverlay('cancelled',_vReqId);return}
  if(_switched())return;
  if(_waOk==='pending')toast('⏳ Winds aloft still loading — storm motion & ETAs will fill in');
  else if(!_waOk)toast('⚠️ Winds aloft unavailable — storm motion & ETAs may be limited');
  scanStep(2,'Scanning radar tiles...');
  try{
    // v5.44: thin wrapper over the unified runRadarScan engine — center coords
    // are passed explicitly so the old S.lat/S.lon overwrite hack is gone.
    const result=await runRadarScan({
      lat:cLat,lon:cLng,
      radiusMi:radius,
      minDbz:15,
      source:useNexrad?S.radarSource:'rainviewer'
    });
    if(_switched())return;
    if(!result){hideScanOverlay('failed',_vReqId);toast('No radar data');return}
    if(!useNexrad)S.radarFrames=result.frames;
    const rawPoints=result.points;

    // v5.46: unified commit pipeline — view-scan extras (scan circle, toast)
    // remain below. No abortCheck: view scans never had a post-plot recheck.
    await commitScanResults(rawPoints,{
      useNexrad,
      radarAgeMs:result.radarAgeMs,
      actualSource:result.fellBackTo||S.radarSource,
      radiusMi:radius,
      zoom:result.zoom,
      step:S._scanStep||2,
      failedTiles:result.failedTiles,filledTiles:result.filledTiles,
      totalTiles:result.totalTiles,
      abortCheck:()=>!_switched(),
      plotLabel:n=>`Plotting ${n.toLocaleString()} storm points...`
    });
    if(_switched())return;
    const srcLabel=radarSrcLabel(result.fellBackTo||S.radarSource);
    if(S.map)showViewScanCircle(S.map,cLat,cLng,radius,S.storms.length);
    if(typeof maybeRunOuterScan==='function')maybeRunOuterScan(); // v6.24: outer awareness on radar-tab scans too
    hideScanOverlay('done',_vReqId);
    toast(`${S.storms.length.toLocaleString()} cells in ${radius} mi radius (${srcLabel})`);
    scheduleAutoScan();
    setTimeout(()=>{checkStormCellAlerts()},600);
    if(!S._windCache||(Date.now()-S._windCache.ts)>32*60000){
      console.log('[WindsAloft] Timed out — scheduling auto-retry in 4s...');
      setTimeout(async()=>{
        await fetchWindsAloft(cLat,cLng);
        if(S._windCache&&(Date.now()-S._windCache.ts)<6000&&S.storms.length){
          if(typeof refreshStormViewsForWinds==='function')refreshStormViewsForWinds();
          console.log('[WindsAloft] All storm surfaces refreshed with fresh winds');
        }
      },4000);
    }
  }catch(e){if(_switched())return;hideScanOverlay('failed',_vReqId);toast('View scan failed: '+e.message);console.error('ViewScan error:',e)}
}

async function scanRadarHiRes(map,fromHome){
  if(S._radarAnimPlaying){stopRadarAnim(map);}
  if(!map)return;
  if(!S._etaRescanInProgress)S._stormETAs={};
  const center=fromHome?{lat:S.lat,lng:S.lon}:map.getCenter();
  const cLat=center.lat,cLng=center.lng;
  const useNexrad=S.radarSource!=='rainviewer';   // v7.24: 'nexrad' or the probed 'noaa'
  const HIRES_RADIUS=15;
  const hiZoom=useNexrad?10:7;
  showScanOverlay();
  // v4.76: gate on winds aloft before scanning/rendering points.
  const _hReqId=S._locReqId,_switched=radarSwitchMark();
  // v7.09: bounded — same rule as the storms scan
  const _waOk=await _waitWindsBounded(ensureWindsAloft(cLat,cLng,_hReqId),_waFirstPaintGrace());
  if(_hReqId!==S._locReqId){hideScanOverlay('cancelled',_hReqId);return}
  if(_switched())return;
  if(_waOk==='pending')toast('⏳ Winds aloft still loading — storm motion & ETAs will fill in');
  else if(!_waOk)toast('⚠️ Winds aloft unavailable — storm motion & ETAs may be limited');
  scanStep(2,'Hi-Res scanning (step=1)...');
  try{
    // v5.44: thin wrapper over the unified runRadarScan engine — fixed hi-res
    // zoom + step=1 + 15 mi radius, explicit center (no S.lat/S.lon hack).
    const result=await runRadarScan({
      lat:cLat,lon:cLng,
      radiusMi:HIRES_RADIUS,
      zoom:hiZoom,
      step:1,
      minDbz:10,
      source:useNexrad?S.radarSource:'rainviewer'
    });
    if(_switched())return;
    if(!result){hideScanOverlay('failed',_hReqId);toast('No radar data');return}
    if(!useNexrad)S.radarFrames=result.frames;
    const rawPoints=result.points;

    // v5.46: unified commit pipeline — hiRes flag drives the spacingFilter
    // hi-res mode + S._lastScanWasHiRes; sonarZoomReset snaps sonar to 15 mi
    // before re-clustering (every hi-res call site passes map===S.map).
    await commitScanResults(rawPoints,{
      useNexrad,
      radarAgeMs:result.radarAgeMs,
      actualSource:result.fellBackTo||S.radarSource,
      radiusMi:HIRES_RADIUS,
      zoom:result.zoom||hiZoom,
      step:1,
      failedTiles:result.failedTiles,filledTiles:result.filledTiles,
      totalTiles:result.totalTiles,
      hiRes:true,
      sonarZoomReset:true,
      map,
      abortCheck:()=>!_switched(),
      plotLabel:n=>`Hi-Res: ${n.toLocaleString()} points in ${HIRES_RADIUS} mi`
    });
    if(_switched())return;
    const srcLabel=radarSrcLabel(result.fellBackTo||S.radarSource);
    showViewScanCircle(map,cLat,cLng,HIRES_RADIUS,S.storms.length);
    if(S.map&&S._showPathArrows)setTimeout(()=>buildPathArrows(S.map),150);
    if(!S._quietScan)map.setView([cLat,cLng],11,{animate:true,duration:0.5});
    hideScanOverlay('done',_hReqId);
    if(!S._quietScan)toast(`Hi-Res: ${S.storms.length.toLocaleString()} cells in ${HIRES_RADIUS} mi (${srcLabel})`);
    scheduleAutoScan();
    setTimeout(()=>{checkStormCellAlerts()},600);
    if(!S._windCache||(Date.now()-S._windCache.ts)>32*60000){
      console.log('[WindsAloft] Timed out — scheduling auto-retry in 4s...');
      setTimeout(async()=>{
        await fetchWindsAloft(cLat,cLng);
        if(S._windCache&&(Date.now()-S._windCache.ts)<6000&&S.storms.length){
          if(typeof refreshStormViewsForWinds==='function')refreshStormViewsForWinds();
          console.log('[WindsAloft] All storm surfaces refreshed with fresh winds');
        }
      },4000);
    }
  }catch(e){if(_switched())return;hideScanOverlay('failed',_hReqId);toast('Hi-Res scan failed: '+e.message);console.error('HiRes error:',e)}
}

function stormArrowSvg(deg,color,size){
  return`<svg width="${size}" height="${size}" viewBox="0 0 40 40" style="transform:rotate(${deg}deg)">
    <polygon points="20,4 30,30 20,24 10,30" fill="${color}" fill-opacity="0.85" stroke="${color}" stroke-width="1.5"/>
  </svg>`;
}

function destPoint(lat,lon,bearing,distMi){
  const R=3958.8;const d=distMi/R;
  const br=bearing*Math.PI/180;
  const lat1=lat*Math.PI/180,lon1=lon*Math.PI/180;
  const lat2=Math.asin(Math.sin(lat1)*Math.cos(d)+Math.cos(lat1)*Math.sin(d)*Math.cos(br));
  const lon2=lon1+Math.atan2(Math.sin(br)*Math.sin(d)*Math.cos(lat1),Math.cos(d)-Math.sin(lat1)*Math.sin(lat2));
  return[lat2*180/Math.PI,lon2*180/Math.PI];
}
function showStormCone(map,storm){
  const sk=stormKey(storm);
  if(S._activeConeKey===sk){clearStormCone();return}
  clearStormCone();
  const mv=(typeof getHybridMovement==='function'?getHybridMovement(storm):null)||S.stormMovement;
  if(!mv||mv.speed<2)return;
  const range=Math.min(60,Math.max(storm.distance*1.5,20));
  const color=dbzHex(storm.dbz);
  const baseWidthMi=Math.max(0,Math.min(3,(storm.dbz-20)/15));
  const dir=mv.direction;
  const perpL=(dir-90+360)%360;
  const perpR=(dir+90)%360;
  let pts;
  if(baseWidthMi>0.1){
    const bL=destPoint(storm.lat,storm.lng,perpL,baseWidthMi);
    const bR=destPoint(storm.lat,storm.lng,perpR,baseWidthMi);
    const fL=destPoint(bL[0],bL[1],dir-15,range);
    const fC=destPoint(storm.lat,storm.lng,dir,range);
    const fR=destPoint(bR[0],bR[1],dir+15,range);
    pts=[bL,fL,fC,fR,bR];
  }else{
    const fL=destPoint(storm.lat,storm.lng,dir-15,range);
    const fC=destPoint(storm.lat,storm.lng,dir,range);
    const fR=destPoint(storm.lat,storm.lng,dir+15,range);
    pts=[[storm.lat,storm.lng],fL,fC,fR,[storm.lat,storm.lng]];
  }
  S._activeCone=L.polygon(pts,{color,fillColor:color,fillOpacity:0.1,weight:1.5,dashArray:'6,4',interactive:false}).addTo(map);
  S._activeConeKey=sk;
  if(mv.source&&mv.source!=='aloft'){
    const _cpct=Math.round((mv.confidence||0)*100);
    const _clbl=mv.source==='observed'?'📡 Observed':'📡 Hybrid';
    const _ccol=mv.source==='observed'?'#22d3ee':'#a3e635';
    S._activeConeLabel=L.marker([storm.lat,storm.lng],{interactive:false,icon:L.divIcon({className:'',html:`<div style="font-size:10px;font-weight:700;color:${_ccol};background:rgba(0,0,0,0.7);padding:1px 5px;border-radius:4px;white-space:nowrap;transform:translate(8px,-50%)">${_clbl} ${_cpct}%</div>`,iconSize:[1,1],iconAnchor:[0,0]})}).addTo(map);
  }
  S.stormMarkers.forEach(m=>{
    if(m._stormTrackKey&&m._stormTrackKey!==sk){
      if(m._map||m._container)try{map.removeLayer(m)}catch(e){}
      m._trackHidden=true;
    }
  });
  const btn=document.getElementById('radar-clear-cone');
  if(btn)btn.style.display='flex';
}
function clearStormCone(){
  if(S._activeCone&&S.map){S.map.removeLayer(S._activeCone);S._activeCone=null}
  if(S._activeConeLabel&&S.map){try{S.map.removeLayer(S._activeConeLabel)}catch(e){}S._activeConeLabel=null}
  S._activeConeKey=null;
  if(S.map){
    S.stormMarkers.forEach(m=>{
      if(m._stormTrackKey&&m._trackHidden){
        try{m.addTo(S.map)}catch(e){}
        m._trackHidden=false;
      }
    });
  }
  const btn=document.getElementById('radar-clear-cone');
  if(btn)btn.style.display='none';
}
function flyToStormAlert(lat,lng){
  if(lat==null||lng==null)return;
  const dist=haversine(S.lat,S.lon,lat,lng);
  if(dist>100){toast('Storm alert location is too far from current position');return;}
  switchPage('radar');
  setTimeout(()=>{
    if(!S.map)return;
    S.map.flyTo([lat,lng],11,{duration:0.8});
    if(S._alertHighlight){S.map.removeLayer(S._alertHighlight);S._alertHighlight=null}
    const ring=L.circleMarker([lat,lng],{radius:22,color:'#00eeff',weight:3,fillColor:'#00eeff',fillOpacity:0.1,interactive:false,className:'alert-highlight-ring'});
    ring.addTo(S.map);
    S._alertHighlight=ring;
    let pulseCount=0;
    const pulseTimer=setInterval(()=>{
      pulseCount++;
      const op=pulseCount%2===0?0.12:0.25;
      try{ring.setStyle({fillOpacity:op,weight:pulseCount%2===0?2:3.5})}catch(e){}
      if(pulseCount>=10){clearInterval(pulseTimer);try{S.map.removeLayer(ring)}catch(e){};S._alertHighlight=null}
    },500);
  },300);
}
function flyToStorm(lat,lng){
  if(lat==null||lng==null)return;
  switchPage('radar');
  setTimeout(()=>{
    if(!S.map)return;
    S.map.flyTo([lat,lng],11,{duration:0.8});
    const storm=(S.storms||[]).find(s=>Math.abs(s.lat-lat)<0.01&&Math.abs(s.lng-lng)<0.01);
    if(storm)setTimeout(()=>showStormCone(S.map,storm),900);
    else{
      if(S._alertHighlight){S.map.removeLayer(S._alertHighlight);S._alertHighlight=null}
      const ring=L.circleMarker([lat,lng],{radius:22,color:'#00eeff',weight:3,fillColor:'#00eeff',fillOpacity:0.1,interactive:false});
      ring.addTo(S.map);S._alertHighlight=ring;
      setTimeout(()=>{try{S.map.removeLayer(ring)}catch(e){};S._alertHighlight=null},5000);
    }
  },300);
}
// v6.56: the 3-branch clutter predicate moved to radar-shared.js
// (isClutterCells) so the scanner applies the IDENTICAL screen — it had none,
// which is how a clutter scan became a false "rain now" push.
function isClutterOnly(){
  return (typeof isClutterCells==='function')&&isClutterCells(S.storms);
}
function getVisibleStormList(){
  if(!S.storms||!S.storms.length)return[];
  if(isClutterOnly()&&!S.showClutter)return[];
  return S.storms;
}
function toggleClutter(){
  S.showClutter=!S.showClutter;
  if(S._falseEcho||S._falseEchoShown)recheckFalseEchoes();   // v8.66: bring them back, or hide them again
  const btn=document.getElementById('clutter-toggle');
  if(btn){
    btn.style.background=S.showClutter?'rgba(250,204,21,0.3)':'rgba(0,0,0,0.5)';
    btn.style.borderColor=S.showClutter?'#facc15':'#555';
    btn.title=S.showClutter?'Showing clutter (tap to hide)':'Clutter hidden (tap to show)';
  }
  if(S.map){
    S.stormMarkers.forEach(m=>S.map.removeLayer(m));S.stormMarkers=[];
  }
  if(S.map)plotStormMarkers(S.map);   // v8.66: this called a function that no longer exists, so the button failed
  if(S.activePage==='storms')renderStorms();
  updateStormBadges();
  drawMiniSonar();
  if(typeof ISO!=='undefined'&&ISO.open){ISO._grid=buildTerrainGrid();ISO._dirty=true;}
}
function updateClutterButton(){
  const btn=document.getElementById('clutter-toggle');
  if(!btn)return;
  const clutter=isClutterOnly()||!!S._falseEcho||!!S._falseEchoShown;
  btn.style.display=clutter?'flex':'none';
  if(clutter){
    btn.style.background=S.showClutter?'rgba(250,204,21,0.3)':'rgba(0,0,0,0.5)';
    btn.style.borderColor=S.showClutter?'#facc15':'#555';
    btn.title=S.showClutter?'Showing clutter (tap to hide)':'Clutter hidden (tap to show)';
  }
}
function zoomScale(map){
  const z=map.getZoom();
  return z>=10?1.4:z>=9?1.2:z>=8?1.0:z>=7?0.7:z>=6?0.45:z>=5?0.3:0.2;
}

function plotStormMarkers(map){
  S.stormMarkers.forEach(m=>map.removeLayer(m));S.stormMarkers=[];
  clearStormCone();
  clearStormTracks();
  updateClutterButton();
  let stormList=getVisibleStormList();
  if(S._pointsMode==='storms'){   // v8.45: one marker per storm, near and far
    plotStormGroups(map);
    // v8.46: the paths and motion arrows were cleared above, so draw them again
    requestAnimationFrame(()=>{if(S._pointsMode!=='storms')return;if(S._tracksMode!=='off')plotStormTracks(map);if(S._relMotionMode!=='off')buildRelMotionLayers(map)});
    return;
  }
  if(!stormList.length)return;
  // v6.28: bound how many cell markers we DRAW so a wide scan (up to 200 mi) can't
  // flood the map / choke mobile. Full scan is unchanged — only the on-map draw is
  // capped, keeping the cells most likely to reach you (smallest projected miss), so
  // wide passers (>6 mi off-track) are dropped FIRST when over the cap.
  const _MAX_DRAWN_CELLS=600;
  if(stormList.length>_MAX_DRAWN_CELLS){
    const _missMi=s=>{try{const m=(typeof stormMaster==='function')?stormMaster(s):null;return (m&&m.perpMissMi!=null&&isFinite(m.perpMissMi))?m.perpMissMi:(s.distance!=null?s.distance:9999);}catch(e){return s.distance!=null?s.distance:9999}};
    stormList=stormList.map(s=>[s,_missMi(s)]).sort((a,b)=>a[1]-b[1]).slice(0,_MAX_DRAWN_CELLS).map(x=>x[0]);
  }
  const mv=(typeof getSteeringMv==='function')?getSteeringMv():(S.stormMovement&&S.stormMovement.speed>=2?S.stormMovement:null);
  const sc=zoomScale(map);
  const pending=[];
  let visibleStorms=stormList;
  if(S._pointsMode==='inbound'){
    if(S._topStorms&&S._topStorms.length){
      visibleStorms=S._topStorms;
    }else{
      const inbound=[];
      for(const st of stormList){
        const eta=calcStormETA(st);
        if(!(eta&&eta.approaching&&eta.eta))continue;
        const k=(st._brief&&st._brief.classification)||(typeof calcStormETAForBriefing==='function'?(calcStormETAForBriefing(st)||{}).classification:null);
        if(k==='direct'||k==='near_direct'||k==='near_miss')inbound.push({storm:st,eta});
      }
      inbound.sort((a,b)=>a.storm.dbz===b.storm.dbz?(a.eta.eta-b.eta.eta):(b.storm.dbz-a.storm.dbz));
      visibleStorms=inbound.slice(0,12).map(i=>i.storm);
    }
  }
  const visibleSet=new Set(visibleStorms);
  stormList.forEach(storm=>{
    const cat=stormCat(storm.dbz);
    const _stormTier=storm._rotation?'hook':storm.dbz>=65?'extreme':storm.dbz>=60?'severe':storm.dbz>=52?'strong':'';
    const color=_stormTier==='hook'?'#ff1744':_stormTier==='extreme'?'#ff00ff':_stormTier==='severe'?'#ff1744':_stormTier==='strong'?'#c2410c':dbzHex(storm.dbz);
    const _tierBoost=_stormTier==='extreme'?1.35:_stormTier==='severe'?1.2:_stormTier==='strong'?1.1:1.0;
    const r=Math.max(4,Math.round(Math.max(10,storm.dbz/4)*sc*_tierBoost));
    const eta=calcStormETA(storm);
    const _smv=(typeof getHybridMovement==='function'?getHybridMovement(storm):null)||mv;
    const popupId='pop_'+Math.random().toString(36).slice(2,8);
    let mvHtml='';
    if(_smv&&_smv.speed>=2){
      const spdStr=S.radarMetric?Math.round(_smv.speed*1.60934)+' km/h':_smv.speed+' mph';
      const imp=impactLabel(eta?eta.impact:0);
      const _srcB=(typeof _movSourceBadge==='function')?_movSourceBadge(_smv):'';
      mvHtml=`<div style="font-size:0.75em;color:#8cf;margin-top:6px;padding-top:6px;border-top:1px solid #333">→ ${degToDir(_smv.direction)} (${Math.round(_smv.direction)}°) ${tStr('at')} ${spdStr}${_srcB}</div>`;
      if(eta&&eta.proximity){
        mvHtml+=`<div style="font-size:0.75em;color:#f97316;margin-top:2px;font-weight:700">⚠️ ${tStr('Overhead · Moving away')}</div>`;
        mvHtml+=`<div style="font-size:0.85em;font-weight:700;color:${imp.color};margin-top:2px">${eta.impact}% ${tStr(imp.text)}</div>`;
      }else if(eta&&eta.approaching&&eta.impact>0){
        const sk=stormKey(storm);
        let targetMs;
        if(S._stormETAs[sk]&&S._stormETAs[sk]>Date.now()){
          targetMs=S._stormETAs[sk];
        }else{
          const elapsedMin=S.scanTime?(Date.now()-S.scanTime)/60000:0;
          const remainMin=Math.max(0,eta.eta-elapsedMin-radarAgeMin());
          targetMs=Date.now()+remainMin*60000;
          S._stormETAs[sk]=targetMs;
        }
        const remainSec=Math.max(0,Math.round((targetMs-Date.now())/1000));
        const remainMin=(targetMs-Date.now())/60000;
        const arrTime=fmtArrivalTime(remainMin);
        mvHtml+=`<div style="margin-top:4px;padding:4px 8px;background:rgba(0,0,0,0.3);border-radius:6px;border:1px solid ${imp.color}44">
          <div style="font-size:0.7em;color:#aaa">⏱ ${tStr('Countdown')}</div>
          <div style="font-size:1.1em;font-weight:700;color:${imp.color};font-family:monospace" class="popup-countdown" data-target="${Math.round(targetMs)}">${fmtCountdown(remainSec)}</div>
          <div style="font-size:0.7em;color:#bbb;margin-top:2px">${tStr('Arrives')} ~${arrTime}</div>
        </div>`;
        mvHtml+=`<div style="font-size:0.85em;font-weight:700;color:${imp.color};margin-top:4px">${eta.impact}% ${tStr(imp.text)}</div>`;
      }else{
        mvHtml+=`<div style="font-size:0.7em;color:#6b7;margin-top:2px">${tStr('Nearby · Not approaching')}</div>`;
      }
    }
    const hookInfo=storm._rotation?`<div style="font-size:0.8em;font-weight:700;color:#ff1744;margin-top:4px;padding:3px 8px;background:rgba(255,23,68,0.15);border:1px solid rgba(255,23,68,0.3);border-radius:6px;animation:tornado-pulse 1.8s ease-in-out infinite">🌪️ Tornado Warning — Rotation</div>`:'';
    const popupHtml=`<div style="text-align:center;font-family:system-ui;min-width:155px">
      <div style="font-size:1.3em;font-weight:700;color:${color}">${storm.dbz} dBZ</div>
      <div style="font-size:0.8em;margin:2px 0">${tStr(cat.label)}</div>
      <div style="font-size:0.7em;color:#aaa">${cat.rain||''}</div>
      ${hookInfo}
      <div style="font-size:0.8em;color:#ccc;margin-top:4px">${fmtStormDist(storm.distance)} ${degToDir(storm.bearing)}</div>
      ${mvHtml}
      <div style="font-size:0.65em;color:#777;margin-top:6px">${storm.lat.toFixed(3)}°, ${Math.abs(storm.lng).toFixed(3)}° · ${storm.pixels} returns</div>
    </div>`;
    const popupOpts={closeButton:true,className:'storm-popup'};
    const stormRef=storm;
    if(_smv&&_smv.speed>=2){
      const dbzScale=Math.max(0.4,Math.min(1.0,(storm.dbz-20)/45+0.4));
      const baseSz=Math.max(24,storm.dbz/2)*sc;
      const sz=Math.max(10,Math.round(baseSz*dbzScale));
      const svgHtml=stormArrowSvg(_smv.direction,color,sz);
      pending.push({type:'arrow',lat:storm.lat,lng:storm.lng,sz,svgHtml,popupHtml,popupOpts,stormRef,_dbz:storm.dbz});
    }else{
      pending.push({type:'circle',lat:storm.lat,lng:storm.lng,r,color,popupHtml,popupOpts,stormRef,_dbz:storm.dbz});
    }
    if(eta&&eta.approaching&&visibleSet.has(storm)){
      const ringRadiusM=Math.max(800,Math.min(5000,(storm.dbz-15)*80));
      pending.push({type:'ring',lat:storm.lat,lng:storm.lng,ringRadiusM,color,dbz:storm.dbz,stormRef,_dbz:storm.dbz});
    }
    if(storm.dbz>=40&&(typeof _ltgShown!=='function'||_ltgShown())&&!(typeof ltgLive==='function'&&ltgLive())){
      // radar-derived ⚡ estimate — suppressed while real WarPulse strikes are fresh
      pending.push({type:'lightning',lat:storm.lat,lng:storm.lng,stormRef,_dbz:storm.dbz});
    }
    if(S._stormAlertHistory&&S._stormAlertHistory.length){
      const hasAlert=S._stormAlertHistory.some(h=>{
        if(h.lat==null)return false;
        const dlat=Math.abs(h.lat-storm.lat),dlng=Math.abs(h.lng-storm.lng);
        return dlat<0.05&&dlng<0.05&&(Date.now()-h.ts<600000);
      });
      if(hasAlert)pending.push({type:'alertBadge',lat:storm.lat,lng:storm.lng,stormRef:storm});
    }
    if(storm._rotation){
      pending.push({type:'tornado',lat:storm.lat,lng:storm.lng,stormRef:storm});
    }
    
  });
  const offscreen=document.createElement('div');
  offscreen.style.cssText='position:absolute;left:-9999px;top:-9999px;visibility:hidden';
  document.body.appendChild(offscreen);
  const arrowItems=pending.filter(p=>p.type==='arrow');
  arrowItems.forEach(p=>{
    const el=document.createElement('div');
    el.innerHTML=p.svgHtml;
    offscreen.appendChild(el);
  });
  requestAnimationFrame(()=>{requestAnimationFrame(()=>{
    document.body.removeChild(offscreen);
    const _typeOrder={ring:0,circle:1,arrow:2,lightning:3,alertBadge:4,tornado:5};
    pending.sort((a,b)=>{const da=(a._dbz||0),db=(b._dbz||0);return da!==db?da-db:(_typeOrder[a.type]||0)-(_typeOrder[b.type]||0)});
    const mode=S._pointsMode;
    pending.forEach(p=>{
      const isVisible=(mode==='all')||(mode==='inbound'&&visibleSet.has(p.stormRef));
      if(p.type==='arrow'){
        const arrow=L.marker([p.lat,p.lng],{pane:map.getPane('storm-arrow-pane')?'storm-arrow-pane':undefined,icon:L.divIcon({className:'storm-arrow-icon',html:p.svgHtml,iconSize:[p.sz,p.sz],iconAnchor:[p.sz/2,p.sz/2]})});
        if(isVisible)arrow.addTo(map);
        arrow.bindPopup(p.popupHtml,p.popupOpts);
        arrow.on('click',()=>showStormCone(map,p.stormRef));
        arrow._stormRef=p.stormRef;
        S.stormMarkers.push(arrow);
      }else if(p.type==='circle'){
        const marker=L.circleMarker([p.lat,p.lng],{radius:p.r,color:p.color,fillColor:p.color,fillOpacity:0.6,weight:2});
        if(isVisible)marker.addTo(map);
        marker.bindPopup(p.popupHtml,p.popupOpts);
        marker.on('click',()=>showStormCone(map,p.stormRef));
        marker._stormRef=p.stormRef;
        S.stormMarkers.push(marker);
      }else if(p.type==='ring'){
        const _dbz=p.dbz||30;
        const _isHook=p.stormRef&&p.stormRef._rotation;
        const _tier=_isHook?'hook':_dbz>=65?'extreme':_dbz>=60?'severe':_dbz>=52?'strong':'';
        const _baseDur=4.5-(_dbz/20);
        const _sinVal=Math.sin(p.lat*1000+p.lng*7777);
        const _jitter=(_sinVal+1)/2*0.6-0.3;
        let _dur;
        if(_tier==='hook')_dur='1.40';
        else if(_tier==='extreme')_dur='1.00';
        else if(_tier==='severe')_dur='1.60';
        else if(_tier==='strong')_dur='2.40';
        else _dur=Math.max(1.0,Math.min(4.0,_baseDur+_jitter)).toFixed(2);
        const _cls=_tier?('tier-'+_tier):(_dbz>55?'ring-shrink':_dbz>=41?'ring-pulse':'ring-grow');
        const _tierColor=_tier==='hook'?'#ff1744':_tier==='extreme'?'#ff00ff':_tier==='severe'?'#ff1744':_tier==='strong'?'#c2410c':p.color;
        const _border=_tier==='extreme'?5:(_tier==='severe'||_tier==='hook')?4:3;
        const _glow=_tier==='extreme'?`0 0 14px ${_tierColor},0 0 28px ${_tierColor}`:_tier==='severe'?`0 0 10px ${_tierColor},0 0 20px ${_tierColor}`:_tier==='hook'?`0 0 10px ${_tierColor},0 0 18px ${_tierColor}`:_tier==='strong'?`0 0 8px ${_tierColor}`:`0 0 8px ${_tierColor}`;
        function _ringPx(lat,radiusM,mp){const pt=mp.latLngToLayerPoint([lat,0]);const pt2=mp.latLngToLayerPoint([lat+radiusM/111320,0]);return Math.max(20,Math.abs(pt.y-pt2.y)*2);}
        const sz0=_ringPx(p.lat,p.ringRadiusM,map);
        const ring=L.marker([p.lat,p.lng],{interactive:false,icon:L.divIcon({className:'',html:`<div class="storm-ring ${_cls}" style="width:${sz0}px;height:${sz0}px;border:${_border}px solid ${_tierColor};box-shadow:${_glow};animation-duration:${_dur}s"></div>`,iconSize:[sz0,sz0],iconAnchor:[sz0/2,sz0/2]})});
        ring._ringData={lat:p.lat,radiusM:p.ringRadiusM,color:_tierColor,cls:_cls,dur:_dur,border:_border,glow:_glow};
        if(isVisible)ring.addTo(map);
        ring._stormRef=p.stormRef;
        S.stormMarkers.push(ring);
      }else if(p.type==='lightning'){
        const lightning=L.marker([p.lat,p.lng],{interactive:false,icon:L.divIcon({className:'storm-lightning-icon',html:`<div style="font-size:18px;text-shadow:0 0 6px #fff">⚡</div>`,iconSize:[20,20],iconAnchor:[10,10]})});
        if(isVisible)lightning.addTo(map);
        lightning._stormRef=p.stormRef;
        S.stormMarkers.push(lightning);
      }else if(p.type==='alertBadge'){
        const badge=L.marker([p.lat,p.lng],{interactive:false,icon:L.divIcon({className:'',html:`<div style="font-size:10px;font-weight:700;color:#fff;background:#e53935;border-radius:50%;width:16px;height:16px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 4px #e53935;pointer-events:none">⚠</div>`,iconSize:[16,16],iconAnchor:[-4,-4]})});
        if(isVisible)badge.addTo(map);
        badge._stormRef=p.stormRef;
        S.stormMarkers.push(badge);
      }else if(p.type==='tornado'){
        const torIcon=L.marker([p.lat,p.lng],{interactive:false,icon:L.divIcon({className:'',html:`<div style="font-size:22px;text-shadow:0 0 10px #ff1744,0 0 20px #ff1744;animation:tornado-pulse 1.8s ease-in-out infinite;pointer-events:none">🌪️</div>`,iconSize:[26,26],iconAnchor:[13,-8]})});
        if(isVisible)torIcon.addTo(map);
        torIcon._stormRef=p.stormRef;
        S.stormMarkers.push(torIcon);
      }
    });
    if(S._tracksMode!=='off')plotStormTracks(map);
    if(S._relMotionMode!=='off')buildRelMotionLayers(map);
  })});
}

S._stormZoneLayers=[];
S._rawScanPts=[];
S._sonarClusteredPts=[];
S._showZones=true;
S._showPathArrows=true;
S._pathArrowStyle='chevron';
S._pathArrowLayers=[];
S._pathArrowAnimInterval=null;
S._pathArrowsDirty=false;
const DBZ_BINS=DBZ_SCALE.filter(e=>e.min>=15);
S._radarGridLayers=[];
function clearRadarGrid(){
  S._radarGridLayers.forEach(l=>{try{S.map.removeLayer(l)}catch(e){}});
  S._radarGridLayers=[];
}
function gridNeonColor(){
  return'#00F8FF';
}
function hexToRgba(hex,a){
  const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
  return`rgba(${r},${g},${b},${a})`;
}
function _hexRingCoords(ring){
  const dirs=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];
  if(ring===0)return[[0,0]];
  const coords=[];
  let q=-ring,r=ring;
  for(let d=0;d<6;d++){
    for(let s=0;s<ring;s++){
      coords.push([q,r]);
      q+=dirs[d][0];r+=dirs[d][1];
    }
  }
  return coords;
}
function drawRadarGrid(map,maxRadiusMi,zones,bricks){
  clearRadarGrid();
  if(!map||!S._showZones)return;
  const gridPane='radar-grid-pane';
  if(!map.getPane(gridPane)){
    map.createPane(gridPane);
    map.getPane(gridPane).style.zIndex=340;
    map.getPane(gridPane).style.pointerEvents='none';
  }
  const gc=gridNeonColor();
  const allLines=bricks?bkLines(bricks,maxRadiusMi,S.lat,S.lon):[];
  if(!bricks)for(const o of zones||hfNearZones(maxRadiusMi,null)){
    const sz=o.flat/Math.sqrt(3);
    for(let ring=0;ring<=Math.ceil(o.to/o.flat/0.866)+1;ring++)for(const[q,r] of _hexRingCoords(ring)){
      const[cx,cy]=hfHexCenter(q,r,o.flat),d=Math.hypot(cx,cy);
      if(d<=o.from||d>o.to+(o.to===maxRadiusMi?sz:0))continue;
      const verts=[];
      for(let i=0;i<=6;i++){const ang=Math.PI/3*(i%6);verts.push(_xyToLL(cx+sz*Math.cos(ang),cy+sz*Math.sin(ang),S.lat,S.lon))}
      allLines.push(verts);
    }
  }
  if(allLines.length){
    const hexGrid=L.polyline(allLines,{
      color:hexToRgba(gc,0.12),weight:0.3,
      pane:gridPane,interactive:false
    }).addTo(map);
    S._radarGridLayers.push(hexGrid);
  }
  const outerCircle=L.circle([S.lat,S.lon],{
    radius:maxRadiusMi*1609.34,
    color:gc,fillOpacity:0,fill:false,
    weight:1.5,dashArray:'8 4',
    pane:gridPane,interactive:false
  }).addTo(map);
  S._radarGridLayers.push(outerCircle);
  const cardinals=[{a:0,l:'N'},{a:90,l:'E'},{a:180,l:'S'},{a:270,l:'W'}];
  for(const c of cardinals){
    const pt=destPt(S.lat,S.lon,maxRadiusMi+3,c.a);
    const marker=L.marker(pt,{
      icon:L.divIcon({
        className:'',
        html:`<div style="color:${hexToRgba(gc,0.5)};font-size:10px;font-weight:700;text-align:center;text-shadow:0 0 3px #000">${c.l}</div>`,
        iconSize:[16,16],iconAnchor:[8,8]
      }),
      pane:gridPane,interactive:false
    }).addTo(map);
    S._radarGridLayers.push(marker);
  }
}
function clearStormZones(){
  if(S._gridEtaInterval){clearInterval(S._gridEtaInterval);S._gridEtaInterval=null;}
  if(S._approachArrowInterval){clearInterval(S._approachArrowInterval);S._approachArrowInterval=null;}
  S._gridEtaTimers=[];
  S._stormZoneLayers.forEach(l=>{try{S.map.removeLayer(l)}catch(e){}});
  S._stormZoneLayers=[];
  clearRadarGrid();
}
const HEX_SIZE_MI=3/Math.sqrt(3); // center-to-vertex ~1.732 mi
const HEX_FLAT_MI=3; // flat-to-flat width = 3 mi
function destPt(lat1,lng1,distMi,bearDeg){
  const R=3958.8;
  const d=distMi/R;
  const b=bearDeg*Math.PI/180;
  const la=lat1*Math.PI/180,lo=lng1*Math.PI/180;
  const la2=Math.asin(Math.sin(la)*Math.cos(d)+Math.cos(la)*Math.sin(d)*Math.cos(b));
  const lo2=lo+Math.atan2(Math.sin(b)*Math.sin(d)*Math.cos(la),Math.cos(d)-Math.sin(la)*Math.sin(la2));
  return[la2*180/Math.PI,lo2*180/Math.PI];
}
function _llToXY(lat,lon,cLat,cLon){
  const dy=(lat-cLat)*69.172;
  const dx=(lon-cLon)*69.172*Math.cos(cLat*Math.PI/180);
  return[dx,dy];
}
function _xyToLL(x,y,cLat,cLon){
  return[cLat+y/69.172,cLon+x/(69.172*Math.cos(cLat*Math.PI/180))];
}
function _pxToHex(x,y){
  const s=HEX_SIZE_MI;
  const fq=(2/3*x)/s;
  const fr=(-1/3*x+Math.sqrt(3)/3*y)/s;
  const fs=-fq-fr;
  let rq=Math.round(fq),rr=Math.round(fr),rs=Math.round(fs);
  const dq=Math.abs(rq-fq),dr=Math.abs(rr-fr),ds=Math.abs(rs-fs);
  if(dq>dr&&dq>ds)rq=-rr-rs;
  else if(dr>ds)rr=-rq-rs;
  return[rq,rr];
}
function _hexCenter(q,r){
  const s=HEX_SIZE_MI;
  return[s*3/2*q,s*Math.sqrt(3)*(r+q/2)];
}
function hexPoly(cLat,cLng,q,r){
  const[cx,cy]=_hexCenter(q,r);
  const s=HEX_SIZE_MI;
  const verts=[];
  for(let i=0;i<6;i++){
    const ang=Math.PI/3*i;
    verts.push(_xyToLL(cx+s*Math.cos(ang),cy+s*Math.sin(ang),cLat,cLng));
  }
  verts.push(verts[0]);
  return verts;
}
function hexGridBin(rawPts,cLat,cLng,maxRadiusMi){
  const cells=new Map();
  for(const p of rawPts){
    const[x,y]=_llToXY(p.lat,p.lng,cLat,cLng);
    const dist=Math.sqrt(x*x+y*y);
    if(dist>maxRadiusMi)continue;
    const[q,r]=_pxToHex(x,y);
    const key=q+','+r;
    if(cells.has(key)){
      const c=cells.get(key);
      if(p.dbz>c.maxDbz)c.maxDbz=p.dbz;
      c.sumDbz+=p.dbz;
      c.count++;
    }else{
      const[hx,hy]=_hexCenter(q,r);
      const hDist=Math.sqrt(hx*hx+hy*hy);
      const hBear=(Math.atan2(hx,hy)*180/Math.PI+360)%360;
      cells.set(key,{q,r,maxDbz:p.dbz,sumDbz:p.dbz,count:1,dist:hDist,bearing:hBear});
    }
  }
  return cells;
}
function dbzColor(dbz){return _dbzEntry(dbz)}
function gridArrowSvg(deg,color,size){
  return`<svg width="${size}" height="${size}" viewBox="0 0 40 40" style="transform:rotate(${deg}deg)">
    <polygon points="20,6 28,28 20,22 12,28" fill="${color}" fill-opacity="0.9" stroke="rgba(0,0,0,0.4)" stroke-width="1"/>
  </svg>`;
}
function _scanMaxDbz(){return(S._rawScanPts||[]).reduce((mx,p)=>Math.max(mx,p.dbz||0),0)}
function _shouldAutoHideRadar(){return _scanMaxDbz()>=40}
function buildStormZones(map,rawPts){
  clearStormZones();
  S._arrowCells=[];
  const maxR=S._lastScanWasHiRes?15:(typeof hexNearLimit==='function'?hexNearLimit():S.scanRadius||80);
  if(!map||!rawPts||!rawPts.length||!S._showZones){
    if(map&&S.radarLayer&&!map.hasLayer(S.radarLayer)){S.radarLayer.addTo(map)}
    return;
  }
  const fine=hexFinePoints();
  const bricks=gridBricks();
  drawRadarGrid(map,maxR,hfNearZones(maxR,fine),bricks?(fine?'b':'c'):null);
  if(!S._radarOverlayVisible&&S.radarLayer&&map.hasLayer(S.radarLayer)&&_shouldAutoHideRadar()){try{map.removeLayer(S.radarLayer)}catch(e){}}
  const t0=performance.now();
  const cells=(bricks?bkNearBin:hfNearBin)(rawPts,fine,S.lat,S.lon,maxR);   // v8.44: brick rings, or 1 / 2 / 3-mi hexes
  const paneName='zone-pane';
  if(!map.getPane(paneName)){
    map.createPane(paneName);
    map.getPane(paneName).style.zIndex=355;
  }
  const arrowPane='zone-arrow-pane';
  if(!map.getPane(arrowPane)){
    map.createPane(arrowPane);
    map.getPane(arrowPane).style.zIndex=360;
  }
  const mvHome=(typeof getSteeringMv==='function')?getSteeringMv():S.stormMovement;
  let approachCount=0;
  let approachSumLat=0,approachSumLon=0,approachSumDbz=0,approachMaxDbz=0,approachMinDbz=999;
  const approachBearings=[];
  let approachMaxDist=0;
  if(S._gridEtaInterval){clearInterval(S._gridEtaInterval);S._gridEtaInterval=null;}
  if(S._approachArrowInterval){clearInterval(S._approachArrowInterval);S._approachArrowInterval=null;}
  S._gridEtaTimers=[];
  const sortedCells=[...cells.values()].sort((a,b)=>b.z-a.z||a.maxDbz-b.maxDbz);
  const rowS='display:flex;justify-content:space-between;align-items:center;padding:2px 0;font-size:0.78em;';
  const lblS='color:#8899aa;white-space:nowrap;margin-right:6px;';
  const valS='color:#e0e0e0;font-weight:500;text-align:right;';
  for(const cell of sortedCells){
    const bin=dbzColor(cell.maxDbz);
    const verts=hfVerts(cell,S.lat,S.lon);
    const avgDbz=Math.round(cell.sumDbz/cell.count);
    const maxDbz=Math.round(cell.maxDbz);
    const cat=stormCat(maxDbz);
    const midDist=cell.dist;
    const midBear=cell.bearing;
    const mv=mvHome;
    // v8.43: past 75 mi the direction shown eases into the winds over that area;
    // path and ETA keep the app's own motion
    const mvShow=(typeof hexMotionAt==='function')?hexMotionAt(midDist,midBear,mvHome):mvHome;
    const isCenter=midDist<1.5;   // the old center hex: 1.5 mi around you
    let isApproaching=false;
    let etaSec=null;
    let arrivalStr='--:--';
    let mvDir='--';
    let mvBear='--';
    let mvSpd='--';
    let statusHtml='';
    const cellId='hc'+cell.z+'_'+cell.q+'_'+cell.r;
    let impactPct=0;
    let impactTier='none';
    if(mv&&mv.speed>=2){
      const bearToUser=(midBear+180)%360;
      const diff=Math.abs(((mv.direction-bearToUser+180)%360)-180);
      const closing=mv.speed*Math.cos(Math.min(diff,60)*Math.PI/180);
      const baseWidthMi=Math.max(0,Math.min(3,(maxDbz-20)/15));
      const widthAngle=midDist>0.5?Math.atan2(baseWidthMi,midDist)*180/Math.PI:15;
      const coneHalf=15+widthAngle;
      mvDir=degToDir(mvShow.direction);
      mvBear=mvShow.direction+'°';
      mvSpd=S.radarMetric?Math.round(mvShow.speed*1.60934)+' km/h':mvShow.speed+' mph';
      if(diff<=coneHalf*0.6&&closing>1){impactTier='high';impactPct=80+Math.round(((coneHalf*0.6)-diff)/(coneHalf*0.6)*20);}
      else if(diff<=coneHalf&&closing>0.5){impactTier='medium';impactPct=31+Math.round((coneHalf-diff)/(coneHalf*0.4)*49);}
      else if(diff<=coneHalf+10){impactTier='low';impactPct=Math.max(5,Math.round((coneHalf+10-diff)/10*30));}
      isApproaching=(impactTier==='high'||impactTier==='medium');
      if(isApproaching&&midDist>1){
        etaSec=Math.max(0,Math.round(midDist/Math.max(closing,0.5)*3600)-Math.round(radarAgeMin()*60));
        const now=new Date();
        const arrival=new Date(now.getTime()+etaSec*1000);
        arrivalStr=fmtClockShort(arrival);
        approachCount++;
        const cellPt=destPt(S.lat,S.lon,midDist,midBear);
        approachSumLat+=cellPt[0]*maxDbz;
        approachSumLon+=cellPt[1]*maxDbz;
        approachSumDbz+=maxDbz;
        if(maxDbz>approachMaxDbz)approachMaxDbz=maxDbz;
        if(maxDbz<approachMinDbz)approachMinDbz=maxDbz;
        approachBearings.push(midBear);
        if(midDist>approachMaxDist)approachMaxDist=midDist;
        S._gridEtaTimers.push({id:cellId,etaSec,startTime:Date.now()});
      }
      const tierColors={high:'#eab308',medium:'#06b6d4',low:'#ec4899',none:'#22c55e'};
      const tierLabels={high:'🟡 High ('+impactPct+'%)',medium:'🔵 Medium ('+impactPct+'%)',low:'🟣 Low ('+impactPct+'%)',none:'✓ Not in path'};
      const tc=tierColors[impactTier]||'#22c55e';
      if(isCenter){
        statusHtml=`<div style="text-align:center;margin-top:4px;padding:3px 6px;background:rgba(239,68,68,0.15);border-radius:4px;color:#ef4444;font-size:0.8em;font-weight:600">🚨 OVERHEAD</div>`;
      }else{
        statusHtml=`<div style="text-align:center;margin-top:4px;padding:3px 6px;background:${tc}18;border:1px solid ${tc}44;border-radius:4px;color:${tc};font-size:0.78em;font-weight:600">${tierLabels[impactTier]}</div>`;
      }
    }else{
      if(isCenter){
        statusHtml=`<div style="text-align:center;margin-top:4px;padding:3px 6px;background:rgba(239,68,68,0.15);border-radius:4px;color:#ef4444;font-size:0.8em;font-weight:600">🚨 OVERHEAD</div>`;
      }else{
        statusHtml=`<div style="text-align:center;margin-top:4px;color:#666;font-size:0.75em">No movement data</div>`;
      }
    }
    const fmtGridEta=(sec)=>{if(!sec||sec<=0)return'NOW';const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60;return h>0?h+'h:'+String(m).padStart(2,'0')+'m:'+String(s).padStart(2,'0')+'s':m+'m:'+String(s).padStart(2,'0')+'s';};
    const fmtEtaInit=etaSec?fmtGridEta(etaSec):'--m:--s';
    const distUnit=S.radarMetric?'km':'mi';
    const distVal=S.radarMetric?(midDist*1.60934).toFixed(1):midDist.toFixed(1);
    const popup=()=>`<div style="font-family:system-ui;min-width:175px;padding:2px">
      <div style="text-align:center;margin-bottom:5px">
        <span style="font-size:1.2em;font-weight:700;color:${bin.color}">${cat.label}</span>
      </div>
      <div style="border-top:1px solid rgba(255,255,255,0.08);padding-top:4px">
        <div style="${rowS}"><span style="${lblS}">☔ Intensity:</span><span style="${valS}color:${bin.color}">${cat.label} @ ${maxDbz} dBZ max</span></div>
        <div style="${rowS}"><span style="${lblS}">📊 Avg:</span><span style="${valS}">${avgDbz} dBZ · ${cat.rain}</span></div>
      </div>
      <div style="border-top:1px solid rgba(255,255,255,0.08);margin-top:3px;padding-top:4px">
        <div style="${rowS}"><span style="${lblS}">⛈️ Movement:</span><span style="${valS}">${mvDir} (${mvBear}) @ ${mvSpd}</span></div>
        <div style="${rowS}"><span style="${lblS}">⏱️ ETA:</span><span style="${valS}" id="eta-${cellId}">${fmtEtaInit}</span><span style="${lblS}margin-left:8px;">Arrival:</span><span style="${valS}white-space:nowrap;">${arrivalStr}</span></div>
      </div>
      <div style="border-top:1px solid rgba(255,255,255,0.08);margin-top:3px;padding-top:4px">
        <div style="${rowS}"><span style="${lblS}">📍 Location:</span><span style="${valS}">${distVal} ${distUnit} ${degToDir(midBear)} (${Math.round(midBear)}°) of you</span></div>
      </div>
      ${statusHtml}
      <div style="text-align:center;font-size:0.6em;color:#555;margin-top:4px">${hfCellText(cell)} · ${cell.count} return${cell.count>1?'s':''} · ${distVal} ${distUnit}</div>
    </div>`;
    const borderWeight=isApproaching?1.5:0.5;
    const poly=L.polygon(verts,{
      color:bin.color,fillColor:bin.color,
      fillOpacity:bin.opacity,weight:borderWeight,opacity:isApproaching?0.9:0.5,pane:paneName
    }).addTo(map);
    poly.bindPopup(popup,{closeButton:true,className:'storm-popup',maxWidth:205,autoPanPaddingTopLeft:[58,12],autoPanPaddingBottomRight:[58,12]});   // clear of the map buttons
    S._stormZoneLayers.push(poly);
    if(isApproaching){
      poly.on('add',function(){const e=this.getElement&&this.getElement();if(e)e.classList.add('grid-pulse');});
      const el=poly.getElement&&poly.getElement();
      if(el)el.classList.add('grid-pulse');
    }
    if(mv&&mv.speed>=2){
      if(!S._arrowCells)S._arrowCells=[];
      S._arrowCells.push({q:cell.q,r:cell.r,midDist,midBear,maxDbz,binIdx:bin.idx,color:bin.color,dir:mv.direction,speed:mv.speed});
    }
  }
  if(S._arrowCells)S._arrowCells=[];
  S._approachData={count:approachCount,maxDbz:approachMaxDbz,minDbz:approachMinDbz,maxDist:approachMaxDist,bearings:approachBearings,sumDbz:approachSumDbz};
  if(S.map&&S._showPathArrows)buildPathArrows(S.map);
  if(S._gridEtaTimers.length>0){
    const fmtGE=(sec)=>{if(!sec||sec<=0)return'NOW';const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60;return h>0?h+'h:'+String(m).padStart(2,'0')+'m:'+String(s).padStart(2,'0')+'s':m+'m:'+String(s).padStart(2,'0')+'s';};
    S._gridEtaInterval=setInterval(()=>{
      const now=Date.now();
      for(const t of S._gridEtaTimers){
        const elapsed=Math.floor((now-t.startTime)/1000);
        const remain=Math.max(0,t.etaSec-elapsed);
        const el=document.getElementById('eta-'+t.id);
        if(el)el.textContent=fmtGE(remain);
        if(remain<=0&&el)el.style.color='#ef4444';
      }
    },1000);
  }
  const ms=Math.round(performance.now()-t0);
  console.log(`Hex grid: ${rawPts.length} pts → ${cells.size} cells (${bricks?'bricks':'hexagons'}, ${fine?'full detail':'no detail read yet'}) in ${ms}ms`);
  if(typeof maybeFineHexes==='function')maybeFineHexes();
}
function _tickerWeatherPool(){
  const pool=[];
  const w=S.weather;
  const fc=S.forecast;
  const stormCount=S.storms?S.storms.length:0,_noPic=typeof radarNoPicture==='function'?radarNoPicture():'';
  if(_noPic)return[_noPic==='checking'?'📡 Checking the new radar…':'⚠️ The new radar did not answer, so rain and storms are unknown. Switch radars again or scan again.'];
  if(stormCount===0){
    pool.push('✅ No storms detected nearby. Clear skies and smooth sailing! 🌤️');
    pool.push('✅ All clear! No storm activity in your area. Perfect time to enjoy the weather. ☀️');
    pool.push('✅ Radar is clean! No precipitation detected in your scan area. Relax and enjoy. 😎');
    pool.push('✅ No storms detected! Let\'s keep it that way... unless you\'re looking for something to track. 📊');
  }
  if(w){
    // day or night from today's sunrise and sunset; the fetched is_day flag can lag
    const _sd=S.forecast&&S.forecast.daily,_si=dailyTodayIdx(_sd);
    const _day=_si>=0&&_sd.sunrise&&_sd.sunset&&_sd.sunrise[_si]&&_sd.sunset[_si]?Date.now()>=+new Date(_sd.sunrise[_si])&&Date.now()<=+new Date(_sd.sunset[_si]):w.is_day!==0;
    const tc=w.temperature_2m;const fc2=w.apparent_temperature;
    if(tc!=null){
      const desc=wmoDesc(w.weather_code||0,w.is_day===1);
      pool.push(`🌡️ Currently ${fmtTemp(tc)} — ${desc}${S.locName?' in '+S.locName:''}.`);
      if(fc2!=null&&Math.abs(tc-fc2)>=2)pool.push(`🌡️ Temperature ${fmtTemp(tc)} but feels like ${fmtTemp(fc2)}${Math.abs(tc-fc2)>=5?' — dress accordingly!':'. Not bad out there.'}`);
      if(tc>35)pool.push('🔥 It\'s scorching hot out there! Stay hydrated and avoid prolonged sun exposure. 💦');
      else if(tc>30&&!_day)pool.push('🌙 A warm night. Keep cool and stay hydrated. 💧');
      else if(tc>30)pool.push('☀️ Warm and sunny! Great beach weather but don\'t forget sunscreen. 🧴');
      else if(tc>20)pool.push('😊 Pleasant temperatures right now. Perfect weather for outdoor activities! 🌿');
      else if(tc>10)pool.push('🧥 A bit cool out. You might want a light jacket if heading outdoors.');
      else if(tc>0)pool.push('🥶 It\'s quite cold outside. Bundle up and stay warm! 🧣');
      else pool.push('❄️ Below freezing! Watch for ice on roads and walkways. Stay safe! 🧊');
    }
    const wSpd=w.wind_speed_10m;const wDir=w.wind_direction_10m;const wGust=w.wind_gusts_10m;
    if(wSpd!=null){
      const dir=wDir!=null?degToDir(wDir):'';
      if(wSpd<5)pool.push(`🍃 Winds are calm right now${dir?' from the '+dir:''}. Peaceful conditions. 😌`);
      else if(wSpd<20)pool.push(`💨 ${dir?'Winds from the '+dir+' at ':'Winds at '}${fmtWind(wSpd)}${wGust>wSpd+10?', gusting to '+fmtWind(wGust):''}. Comfortable breeze.`);
      else if(wSpd<40)pool.push(`💨 Breezy! ${dir?'Winds '+dir+' at ':'Winds at '}${fmtWind(wSpd)}${wGust?' with gusts to '+fmtWind(wGust):''}. Hold onto your hat! 🎩`);
      else pool.push(`🌬️ Strong winds! ${dir?dir+' at ':''}${fmtWind(wSpd)}${wGust?' gusting '+fmtWind(wGust):''}. Use caution outdoors. ⚠️`);
    }
    const rh=w.relative_humidity_2m;
    if(rh!=null){
      if(rh>85)pool.push(`💧 Humidity is high at ${rh}% — the air feels thick. Stay cool and hydrated. 💦`);
      else if(rh>60)pool.push(`💧 Humidity at ${rh}%. Moderate moisture in the air — fairly comfortable conditions.`);
      else if(rh>30)pool.push(`💧 Humidity at ${rh}%. Nice and comfortable out there. Enjoy! 🌟`);
      else pool.push(`💧 Very dry air — humidity only ${rh}%. Stay hydrated and moisturize. 🏜️`);
    }
    const pres=w.pressure_msl;
    if(pres!=null){
      pool.push(`📊 Barometric pressure ${fmtPres(pres)}${pres>1020?' — high pressure, typically fair weather.':pres<1005?' — low pressure system in the area. Watch for changes.':'. Steady atmospheric conditions.'}`);
    }
    if(S._nwsVisM!=null){
      const visMi=S._nwsVisM/1609.34;
      if(visMi>=10)pool.push(`👁️ Visibility excellent at ${fmtVis(visMi)} — crystal clear conditions all around. 🔭`);
      else if(visMi>=5)pool.push(`👁️ Visibility is good at ${fmtVis(visMi)}. Clear enough for safe travel. 🚗`);
      else pool.push(`🌫️ Reduced visibility at ${fmtVis(visMi)}. Use caution while driving. 🚦`);
    }
    const cc=w.cloud_cover;
    if(cc!=null){
      const _skyLbl=w._nwsDesc||cloudCategory(cc);
      if(!_day){   // v8.69: no sunshine after dark (owner, Dec 25: "Pure sunshine!" 25 min after sunset)
        if(cc<=10)pool.push(`🌙 ${_skyLbl} skies tonight — ${cc}% cloud cover. Great for stargazing! ✨`);
        else if(cc<=30)pool.push(`🌙 ${_skyLbl} with ${cc}% cloud cover tonight. A few clouds among the stars. ✨`);
        else if(cc<=70)pool.push(`☁️ ${_skyLbl} — ${cc}% cloud cover tonight. Stars may peek through the gaps.`);
        else if(cc<90)pool.push(`☁️ ${_skyLbl} — ${cc}% cloud cover tonight. Mostly hidden stars.`);
        else pool.push(`☁️ ${_skyLbl} — ${cc}% cloud cover. Thick cloud deck overhead.`);
      }
      else if(cc<=10)pool.push(`☀️ ${_skyLbl} skies right now — ${cc}% cloud cover. Pure sunshine! 🌞`);
      else if(cc<=30)pool.push(`⛅ ${_skyLbl} with ${cc}% cloud cover. Enjoy the sunshine breaking through! 🌤️`);
      else if(cc<=70)pool.push(`🌥️ ${_skyLbl} — ${cc}% cloud cover. A nice mix of sun and clouds.`);
      else if(cc<90)pool.push(`☁️ ${_skyLbl} — ${cc}% cloud cover. The clouds are putting on a show today.`);
      else pool.push(`☁️ ${_skyLbl} — ${cc}% cloud cover. Thick cloud deck overhead.`);
    }
  }
  const _ti=fc?dailyTodayIdx(fc.daily):-1;   // v8.67: entry 0 is two days ago
  if(_ti>=0){
    const d=fc.daily,_tm=_ti+1;
    if(d.sunrise&&d.sunrise[_ti]){
      const sr=new Date(d.sunrise[_ti]);const ss=new Date(d.sunset[_ti]);
      const now=new Date();
      const srStr=fmtClockShort(sr);
      const ssStr=fmtClockShort(ss);
      if(now<sr)pool.push(`🌅 Sunrise at ${srStr} · Sunset at ${ssStr}. Dawn is coming! 🌄`);
      else if(now<ss){
        const minsLeft=Math.round((ss-now)/60000);
        const hrsLeft=Math.floor(minsLeft/60);const mLeft=minsLeft%60;
        pool.push(`🌇 Sunset at ${ssStr} — ${hrsLeft>0?hrsLeft+'h '+mLeft+'m':mLeft+' minutes'} of daylight remaining. ☀️`);
      }else pool.push(`🌙 Sun has set. ${d.sunrise[_tm]?'Sunrise tomorrow at '+fmtClockShort(new Date(d.sunrise[_tm]))+'.':''} Enjoy the night! ✨`);
    }
    if(d.temperature_2m_max&&d.temperature_2m_max[_ti]!=null){
      const _hl=typeof todayHiLoC==='function'?todayHiLoC(d.temperature_2m_max[_ti],d.temperature_2m_min[_ti]):{hi:d.temperature_2m_max[_ti],lo:d.temperature_2m_min[_ti]};   // the Today tile's numbers
      pool.push(`📈 Today's forecast: High ${fmtTemp(_hl.hi)} / Low ${fmtTemp(_hl.lo)}${d.precipitation_probability_max&&d.precipitation_probability_max[_ti]>0?' · '+d.precipitation_probability_max[_ti]+'% rain chance 🌧️':' · No rain expected 🌞'}`);
    }
    if(d.temperature_2m_max&&d.temperature_2m_max[_tm]!=null){
      const _tl=typeof dayHiLoC==='function'?dayHiLoC(d.time[_tm],d.temperature_2m_max[_tm],d.temperature_2m_min[_tm]):{hi:d.temperature_2m_max[_tm],lo:d.temperature_2m_min[_tm]};
      const tmrwDay=new Date();tmrwDay.setDate(tmrwDay.getDate()+1);
      const dayName=tmrwDay.toLocaleDateString(_curLang||'en',{weekday:'long'});
      pool.push(`📅 Tomorrow (${dayName}): High ${fmtTemp(_tl.hi)} / Low ${fmtTemp(_tl.lo)}${d.precipitation_probability_max&&d.precipitation_probability_max[_tm]>20?' · '+d.precipitation_probability_max[_tm]+'% rain chance':''}`);
    }
  }
  if(S.scanTime){
    const ago=Math.round((Date.now()-S.scanTime)/60000);
    const src=radarSrcLabel();
    const rad=S.radarMetric?Math.round(S.scanRadius*1.60934)+' km':S.scanRadius+' mi';
    pool.push(`📡 ${src} radar scan · ${rad} radius · Last update ${ago<1?'just now':ago+' min ago'}. Monitoring conditions. 🛰️`);
  }
  if(S.station){
    const st=S.station;
    if(st.fltCat){
      pool.push(`✈️ ${S.stationId||'Nearest station'} reporting ${st.fltCat}${st.fltCat==='VFR'?' — clear for flight ops!':st.fltCat==='MVFR'?' — marginal visual conditions':' — instrument conditions in effect'}`);
    }
    if(st.rawOb)pool.push(`📋 Latest METAR: ${escHtml(st.rawOb.substring(0,80))}${st.rawOb.length>80?'...':''}`);
  }
  pool.push('✅ StormTracker is actively monitoring your area. We\'ll alert you the moment conditions change. 🛡️');
  pool.push('✅ All quiet on the weather front. Sit back and relax — we\'re watching the skies for you. 🌌');
  pool.push('✅ No significant weather activity right now. Great conditions for whatever you have planned today! 🎯');
  pool.push('📚 Did you know? dBZ measures radar reflectivity: 20-30 = light rain, 30-45 = moderate, 45-55 = heavy, 55+ = severe/hail. 🌧️');
  pool.push('📚 NEXRAD is a network of 160 Doppler radar stations across the US, scanning the atmosphere every 4-10 minutes. 📡');
  pool.push('📚 Lightning heats the air to 30,000°C — 5x hotter than the sun\'s surface! That explosive expansion creates thunder. ⚡');
  pool.push('📚 The dew point is the temperature at which moisture condenses. Above 65°F (18°C) it feels muggy; above 75°F (24°C) is oppressive. 💧');
  pool.push('📚 A wall cloud is a lowering beneath a thunderstorm\'s base — if it rotates, it can produce a tornado. Stay alert during severe weather! 🌪️');
  pool.push('📚 The Eye of a hurricane is calm and clear, but surrounded by the most violent winds. Never assume the storm is over! 🌀');
  pool.push('📚 Radar returns can bounce off buildings, mountains, and even bugs — that\'s why low dBZ returns are often false positives. 🏔️');
  pool.push('📚 The 30-30 rule: if lightning-to-thunder is 30 seconds or less, go indoors. Wait 30 minutes after the last thunder before going back out. ⚡');
  pool.push('📚 VFR means Visual Flight Rules — pilots can fly by sight. IFR (Instrument Flight Rules) means relying on cockpit instruments due to poor visibility. ✈️');
  pool.push('📚 Virga is precipitation that evaporates before reaching the ground. It shows up on radar but you won\'t feel a drop! 🌫️');
  return pool;
}
// v8.75: where the cells really are. These lines said "nearby" and "in your area"
// for everything in the scan (Dec 30: "10 cells detected nearby", closest 63 mi, most
// past 185 mi). Now: how many, inside what distance, and how far the closest one is.
function tickerCellsWhere(storms){
  const mi=v=>S.radarMetric?Math.round(v*1.60934)+' km':Math.round(v)+' mi';
  const list=(storms||[]).filter(s=>s&&Number.isFinite(s.distance));
  const n=(storms||[]).length;
  const count=`${n} cell${n===1?'':'s'} within ${mi(S.scanRadius||80)}`;
  if(!list.length)return{count,where:count,closest:''};
  const c=list.reduce((a,b)=>b.distance<a.distance?b:a);
  const closest=mi(c.distance)+(Number.isFinite(c.bearing)?' '+degToDir(c.bearing):'')+' of you';
  return{count,closest,where:n===1?`${count}, ${closest}`:`${count}, closest ${closest}`};
}
function _tickerNearbyPool(storms){
  const pool=[];
  const {where,closest}=tickerCellsWhere(storms);
  pool.push(`🔔 ${where}. None approaching — keep an eye 👁️ out and monitor conditions.`);
  pool.push(`🔔 ${where}. None heading your way right now. Stay aware, weather can shift quickly. 🌦️`);
  pool.push(`🔔 Tracking ${where}. None approaching at this time. 🌩️`);
  const w=S.weather;
  if(w){
    const tc=w.temperature_2m;
    if(tc!=null)pool.push(`🔔 ${where}. None approaching · Currently ${fmtTemp(tc)} and ${wmoDesc(w.weather_code||0,w.is_day===1)}. 📊`);
    const wSpd=w.wind_speed_10m;
    if(wSpd!=null&&wSpd>5)pool.push(`🔔 ${where}. None approaching · Winds ${degToDir(w.wind_direction_10m||0)} at ${fmtWind(wSpd)}. 💨`);
  }
  if(S.scanTime){
    const ago=Math.round((Date.now()-S.scanTime)/60000);
    pool.push(`🔔 ${where} · Last scan ${ago<1?'just now':ago+' min ago'}. None approaching — continuing to monitor. 📡`);
  }
  pool.push(`🔔 No storms heading your way.${closest?` The closest cell is ${closest}.`:''} Weather changes fast — we\'ll alert you if anything shifts. 👀`);
  pool.push(`🔔 Radar shows ${where}. None approaching. Keeping watch for you. 🛰️`);
  return pool;
}
// v8.40: the most serious active NWS watch/warning for the point, so the storm
// summary never calls the rain "not dangerous" under one (Dec 23: the bar read
// "Not dangerous, just wet" one minute in three during a Tornado Watch).
const _TICKER_HAZARDS=['Tornado Warning','Severe Thunderstorm Warning','Flash Flood Warning','Tornado Watch','Severe Thunderstorm Watch','Flash Flood Watch','Flood Warning','Flood Watch'];
function activeHazardAlert(alerts){
  const evs=(alerts||[]).map(a=>String((a&&(a.properties||a).event)||''));
  for(const h of _TICKER_HAZARDS)if(evs.some(e=>e.toLowerCase()===h.toLowerCase()))return h;
  return null;
}
// v8.41: the bar leads with the most dangerous official alert (owner, Dec 23: a
// new Tornado Watch sat behind four older alerts, because the order was by start
// time). Lower rank = earlier; ties keep the caller's date order.
function alertTickerRank(event){
  const e=String(event||'').toLowerCase();
  const i=_TICKER_HAZARDS.findIndex(h=>h.toLowerCase()===e);
  if(i>=0)return i;
  const n=_TICKER_HAZARDS.length;
  return /warning/.test(e)?n:/watch/.test(e)?n+1:/advisory/.test(e)?n+2:n+3;
}
function sortAlertsForTicker(alerts,now){
  const t=now||Date.now();
  const key=a=>{const p=a.properties||a,end=new Date(p.ends||p.expires||NaN).getTime();return alertTickerRank(p.event||p.headline)+(end<=t?100:0)};
  return (alerts||[]).map((a,i)=>[key(a),i,a]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]).map(x=>x[2]);
}
// v8.41: owner's exception — an inbound cell of 45+ dBZ within 20 mi goes ahead
// of the official alerts. Inbound = not receding and passing within 6 mi (the
// Direct / Nearby tiers). Soonest first, then strongest.
const TICKER_CELL_MI=20,TICKER_CELL_DBZ=45,TICKER_CELL_MISS_MI=6;
function closeInboundCell(storms,briefOf){
  const out=[];
  for(const st of (storms||[])){
    if(!(st.dbz>=TICKER_CELL_DBZ)||!(st.distance<=TICKER_CELL_MI))continue;
    const b=briefOf(st);
    if(!b||b.classification==='moving_away'||b.classification==='unknown'||b.perpMissMi==null||b.perpMissMi>TICKER_CELL_MISS_MI)continue;
    out.push({storm:st,brief:b,eta:b.etaMin!=null?b.etaMin:Infinity});
  }
  out.sort((x,y)=>(x.eta===y.eta?0:x.eta-y.eta)||y.storm.dbz-x.storm.dbz);
  return out[0]||null;
}
// v8.50: the light-rain bar quotes the cell the headline does — the first one whose
// rain reaches you — not the first Direct-tier cell among the strongest twelve
// (lodge, Dec 23: headline 6:06, bar 6:18). Null when the headline has no tracked cell.
function tickerFirstCellMs(){
  const d=S._rainClockData,w=d&&d.ready&&!d.stale&&!d.forecast&&d.radarReady!==false&&d.windows&&d.windows[0];
  if(!w||d.rainingNow||typeof _rcWindowOrigin!=='function')return null;
  const o=_rcWindowOrigin(w);
  return o&&!o.forecast&&o.centerMin>0?Date.now()+o.centerMin*60000:null;
}
// v8.72: when the headline gives a rain arrival from the measured radar path, the bar
// gives the same one (home, Dec 26: headline 8:34, bar 9:23 from the slower cell speed)
function tickerLineMs(){
  const e=S._scopeLineEta,now=Date.now();
  return e&&now-e.at<20*60000&&e.ms>now-5*60000?e.ms:null;
}
// v8.75: under a clear, calm, dry sky with the echoes out to 130 mi already read as ground,
// weak ones even farther off are not "rain inbound" while the headline tracks no arrival
// (lodge, Dec 30 2026: a 28 dBZ ring by the Huntsville radar, 135+ mi off, had an ETA in the bar)
function tickerFarWeak(storms){
  const f=S._falseEcho;
  return !!(f&&f.reach>FE_RADIUS_MI&&tickerFirstCellMs()==null&&storms.every(s=>s.dbz<40));
}
// v8.77: light rain more than 6 h away is watched, not "inbound" with a clock (home, Dec 30
// 2026: 31 dBZ cells 195 mi off at 13 mph read "inbound, ~6:32 AM", 15 h ahead, on a 1% day).
// 40+ dBZ cells, and any arrival the headline gives, stay. APP TUNING: 6 h.
const TICKER_WATCH_MIN=360;
function tickerSplitFar(storms,minutesTo){
  const near=[],far=[];
  for(const s of storms){const m=minutesTo(s);(s.dbz<40&&m!=null&&m>TICKER_WATCH_MIN?far:near).push(s)}
  return{near,far};
}
function _tickerFarLine(far,moveOf){
  const s=far.reduce((a,b)=>b.distance<a.distance?b:a),metric=S.radarMetric;
  const dist=metric?Math.round(s.distance*1.60934)+' km':Math.round(s.distance)+' mi';
  const dir=s.bearing!=null?degToDir(s.bearing)+' ':'',spd=moveOf(s).spd;
  return `📡 Watching ${far.some(x=>x.dbz>=30)?'moderate':'light'} rain ${dist} ${dir}of you${spd?`, moving at ${Math.round(spd)} ${metric?'km/h':'mph'}`:''}. It is more than 6 hours away, too far off to say if it will arrive.`;
}
function _tickerCellLine(c){
  const s=c.storm,b=c.brief,metric=S.radarMetric;
  const dist=metric?Math.round(s.distance*1.60934)+' km':Math.round(s.distance)+' mi';
  const spd=b.movSpdMph!=null?` at ${Math.round(b.movSpdMph*(metric?1.60934:1))} ${metric?'km/h':'mph'}`:'';
  const where=s.distance<1?'over you':`${dist} ${s.bearing!=null&&typeof degToDir==='function'?degToDir(s.bearing)+' ':''}of you`;
  const tier=typeof _xtrkTier==='function'?_xtrkTier(b.perpMissMi):null,direct=!!(tier&&tier.eta==='live');
  const at=(typeof stormArrivalMs==='function'?stormArrivalMs(s):null)||(b.etaMin!=null?Date.now()+b.etaMin*60000:null);
  const eta=s.distance<1||at==null?'':direct?` ETA ⏱️<span class="ticker-cd" data-target="${Math.round(at)}"></span> (${fmtClockShort(new Date(at))}).`:` Possible ETA ~${fmtClockShort(new Date(at))}.`;
  const [col,lab,tail]=s.dbz>=61?['#FF00F5','🚨 Extremely dangerous storm','Seek shelter immediately.']
    :s.dbz>=52?['#FF0200','🚨 Dangerous storm','Use extreme caution.']:['#FFB200','⚠️ Strong storm','Use caution.'];
  return `<span style="color:${col}">${lab} (${s.dbz} dBZ) ${where}, ${direct?'heading for you':'passing near you'}${spd}.${eta} ${tail}</span>`;
}
if(typeof window!=='undefined')Object.assign(window,{activeHazardAlert,sortAlertsForTicker,closeInboundCell});
function updateThreatTicker(){
  const bar=document.getElementById('threat-ticker');
  const inner=document.getElementById('threat-ticker-inner');
  if(!bar||!inner)return;
  const _lineMs=S._tickerLineMs=tickerLineMs();
  const _lineTxt=_lineMs==null?'':_lineMs-Date.now()<=5*60000?'Rain may arrive soon.':`Rain may arrive ~${fmtClockShort(new Date(_lineMs))}.`;
  // v8.42: with the official alerts unknown, nothing here may say "all clear"
  const _unk=typeof nwsAlertsUnknown==='function'&&nwsAlertsUnknown();
  let _lead='';   // v8.41: the top official watch/warning, ahead of the storm summary
  function showTicker(html,color,borderColor,bg,dur){
    inner.innerHTML=_lead+html;
    try{if(typeof precipKindNow==='function')ptypeApply(inner,precipKindNow().kind)}catch(e){}   // v8.25: snow / mix wording
    const textLen=inner.textContent?inner.textContent.length:60;
    const autoDur=Math.max(18,Math.round(textLen*0.322));
    const tickerSpeed=parseInt(localStorage.getItem('st_tickerSpeed'))||100;
    const speedMult=Math.max(50,Math.min(200,tickerSpeed))/100;
    inner.style.animationDuration=Math.round((dur||autoDur)/speedMult)+'s';
    bar.style.display='block';
    bar.style.borderColor=borderColor;
    bar.style.background=bg;
  }
  const _unkMsg="⚠️ Couldn't load NWS alerts — a watch or warning could be in effect. Trying again.";
  // v8.35: SPC / WPC outlook risks ride the alert phase of the ticker
  const _olMsgs=(typeof outlookTickerMsgs==='function')?(()=>{try{return outlookTickerMsgs()}catch(e){return[]}})():[];
  if((S.alerts&&S.alerts.length)||_olMsgs.length){
    const cycleMin=Math.floor(Date.now()/60000);
    // v8.40: tornado watches/warnings hold the bar every minute
    const _torn=/^Tornado/.test(activeHazardAlert(S.alerts)||'');
    // v8.41: so does a strong inbound cell close by, which then leads the alerts
    const _cell=closeInboundCell(S.storms,st=>st._brief||(typeof calcStormETAForBriefing==='function'?calcStormETAForBriefing(st):null));
    const alertPhase=_torn||!!_cell||S._alertsShownOnce===false||(cycleMin%3)!==2;
    if(alertPhase){
      const nwsMsgs=[];
      const now=Date.now();
      const _tickerAlerts=sortAlertsForTicker((typeof _sortAlertsByDate==='function')?_sortAlertsByDate(S.alerts||[]):(S.alerts||[]),now);
      for(const a of _tickerAlerts){
        const p=a.properties||a;
        const ev=p.event||p.headline||'Weather Alert';
        const sev=(p.severity||'').toLowerCase();
        const startVal=p.onset||p.effective;
        const endVal=p.ends||p.expires;
        const startMs=startVal?new Date(startVal).getTime():NaN;
        const endMs=endVal?new Date(endVal).getTime():NaN;
        let timeLabel='';
        if(!isNaN(startMs)&&startMs>now){
          const cdStart=`<span class="ticker-cd" data-target="${startMs}"></span>`;
          if(!isNaN(endMs)&&endMs>startMs){
            const cdEnd=`<span class="ticker-cd" data-target="${endMs}"></span>`;
            timeLabel=` — starts in ${cdStart}, ends in ${cdEnd}`;
          }else{
            timeLabel=` — starts in ${cdStart}`;
          }
        }else if(!isNaN(endMs)&&endMs>now){
          const cdEnd=`<span class="ticker-cd" data-target="${endMs}"></span>`;
          if((endMs-now)<=1800000)timeLabel=` — ending soon — expires in ${cdEnd}`;
          else timeLabel=` — in effect — ends in ${cdEnd}`;
        }else if(!isNaN(endMs)){
          timeLabel=' — expired';
        }else{
          timeLabel=' — in effect';
        }
        const icon=typeof getAlertIcon==='function'?getAlertIcon(ev,sev):(sev==='extreme'?'🔴':sev==='severe'?'🟠':sev==='moderate'?'🟡':'🔵');
        nwsMsgs.push(`${icon} NWS: ${escHtml(ev)}${timeLabel}`);
      }
      nwsMsgs.push(..._olMsgs);
      // The close cell goes first, except that nothing goes ahead of a Tornado Warning
      if(_cell)nwsMsgs.splice(activeHazardAlert(S.alerts)==='Tornado Warning'?1:0,0,_tickerCellLine(_cell));
      if(nwsMsgs.length){
        if(_unk&&S.alertsState==='failed')nwsMsgs.splice(_tickerAlerts.length||_cell?1:0,0,_unkMsg);
        const sep='<span style="color:#664400;margin:0 40px">│</span>';
        const html=nwsMsgs.map(m=>`<span style="color:#fbbf24">${m}</span>`).join(sep);
        showTicker(html,'#fbbf24','rgba(251,191,36,0.3)','linear-gradient(90deg,rgba(30,20,0,0.95),rgba(45,30,5,0.95),rgba(30,20,0,0.95))');
        _startTickerCountdown();
        S._alertsShownOnce=true;
        return;
      }
    }
    const _lh=activeHazardAlert(S.alerts);
    if(_lh)_lead=`<span style="color:#fbbf24">⚠️ NWS: ${escHtml(_lh)} in effect</span><span style="color:#664400;margin:0 40px">│</span>`;
  }
  if(!_lead&&_unk&&S.alertsState==='failed')_lead=`<span style="color:#fbbf24">${_unkMsg}</span><span style="color:#664400;margin:0 40px">│</span>`;
  const _sf=S._stormFilter||{minDbz:0,maxDist:0,approachOnly:false,sort1:'threat',sort2:'eta'};
  const _allStorms=S.storms||[];
  const _filteredStorms=(typeof _applyStormFilter==='function')?_applyStormFilter([..._allStorms],_sf):_allStorms;
  const sigStormCount=_filteredStorms.length;
  // v6.30: breakdown counts come from the shared XTRK_TIERS bands (keyed off
  // perpMissMi, receders excluded) so the ticker's near-miss / tracking / distant
  // numbers match the Storm Points tabs exactly — both read the one global table.
  const _xc={direct:0,nearby:0,near_miss:0,tracking:0,distant:0};
  for(const s of _filteredStorms){
    const b=s._brief||(typeof calcStormETAForBriefing==='function'?calcStormETAForBriefing(s):null);
    if(!b||b.classification==='moving_away')continue;
    const _t=(b.perpMissMi!=null&&typeof _xtrkTier==='function')?_xtrkTier(b.perpMissMi):null;
    if(_t&&_xc[_t.key]!=null)_xc[_t.key]++;
  }
  const _nearMissCount=_xc.near_miss;
  const _trackingCount=_xc.tracking;
  const _distantCount=_xc.distant;
  const _filteredInbound=_filteredStorms.filter(s=>{
    const e=s._eta||calcStormETA(s);
    if(!(e&&e.approaching&&e.impact>0&&e.eta!=null))return false;
    const k=(s._brief&&s._brief.classification)||(typeof calcStormETAForBriefing==='function'?(calcStormETAForBriefing(s)||{}).classification:null);
    return k==='direct'||k==='near_direct'||k==='near_miss';
  });
  if(typeof _stormSortFn==='function'){
    _filteredInbound.sort((a,b)=>{const r=_stormSortFn(a,b,_sf.sort1);return r!==0?r:_stormSortFn(a,b,_sf.sort2)});
  }
  const _keepFar=!!_lineTxt||!!activeHazardAlert(S.alerts)||_unk||tickerFirstCellMs()!=null;
  const _split=_keepFar?{near:_filteredInbound,far:[]}:tickerSplitFar(_filteredInbound,s=>{
    const at=typeof stormArrivalMs==='function'?stormArrivalMs(s):null;
    return at!=null?(at-Date.now())/60000:(s._eta||calcStormETA(s)).eta;
  });
  const topStorms=_split.near.slice(0,12);
  let gridZoneCount=0,gridZoneMaxDbz=0;
  if(S._rawScanPts&&S._rawScanPts.length&&S.lat!=null){
    const gzCells=hexGridBin(S._rawScanPts,S.lat,S.lon,S.scanRadius||80);
    gridZoneCount=gzCells.size;
    for(const[,c]of gzCells){if(c.maxDbz>gridZoneMaxDbz)gridZoneMaxDbz=c.maxDbz}
  }
  const stormCount=_filteredStorms.length;
  if(sigStormCount===0){
    const pool=_tickerWeatherPool();
    if(stormCount>0){
      const maxClutter=Math.max(..._filteredStorms.map(s=>s.dbz));
      pool.unshift(`✅ ${stormCount} minor radar return${stormCount>1?'s':''} detected (max ${maxClutter} dBZ) — likely ground clutter, not real precipitation. All clear! 🌤️`);
      pool.unshift(`✅ Light radar reflectivity picked up (${stormCount} return${stormCount>1?'s':''}, peak ${maxClutter} dBZ). Nothing significant — enjoy your day! ☀️`);
      pool.unshift(`✅ Minor clutter on radar — ${stormCount} point${stormCount>1?'s':''} below 31 dBZ. No meaningful weather activity. 😎`);
    }else if(gridZoneCount>0){
      if(gridZoneMaxDbz>=40){
        pool.unshift(`⚠️ ${gridZoneCount} radar grid zone${gridZoneCount>1?'s':''} detected (peak ${gridZoneMaxDbz} dBZ). Strong returns — not moving toward you currently. 🌧️`);
        pool.unshift(`⚠️ Radar shows ${gridZoneCount} zone${gridZoneCount>1?'s':''} with up to ${gridZoneMaxDbz} dBZ returns within ${S.radarMetric?Math.round((S.scanRadius||80)*1.60934)+' km':(S.scanRadius||80)+' mi'}. Not approaching. 🛰️`);
        pool.unshift(`⚠️ ${gridZoneCount} active zone${gridZoneCount>1?'s':''} on radar (${gridZoneMaxDbz} dBZ peak). Storms present but not inbound. Monitoring. 👀`);
      }else if(gridZoneMaxDbz>=31){
        pool.unshift(`📡 ${gridZoneCount} radar grid zone${gridZoneCount>1?'s':''} showing returns (peak ${gridZoneMaxDbz} dBZ). Light to moderate activity, not approaching. 🌥️`);
        pool.unshift(`📡 Radar picks up ${gridZoneCount} zone${gridZoneCount>1?'s':''} (max ${gridZoneMaxDbz} dBZ). Mild returns — keeping an eye on it. 🛰️`);
      }else{
        pool.unshift(`✅ ${gridZoneCount} radar grid zone${gridZoneCount>1?'s':''} showing faint returns (peak ${gridZoneMaxDbz} dBZ) — likely ground clutter or atmospheric noise. 🌤️`);
        pool.unshift(`✅ Minor radar reflectivity in ${gridZoneCount} grid sector${gridZoneCount>1?'s':''} (max ${gridZoneMaxDbz} dBZ). Below storm threshold — probably clutter. 😎`);
        pool.unshift(`✅ Grid scan picked up ${gridZoneCount} faint zone${gridZoneCount>1?'s':''} (${gridZoneMaxDbz} dBZ peak). Not significant weather activity. ☀️`);
      }
    }
    const peakDbz=stormCount>0?Math.max(..._filteredStorms.map(s=>s.dbz)):gridZoneMaxDbz;
    // v8.40: no "All clear / enjoy your day" while a watch or warning is in effect
    const _hzQ=activeHazardAlert(S.alerts)||_unk;
    const msg=_hzQ?`📡 No storms heading toward you right now — conditions can change quickly.`
      :pool[Math.floor(Date.now()/60000)%pool.length];
    if(peakDbz>=40){
      showTicker(`<span style="color:#fbbf24">${msg}</span>`,'#fbbf24','rgba(251,191,36,0.2)','linear-gradient(90deg,rgba(30,20,0,0.95),rgba(40,28,5,0.95),rgba(30,20,0,0.95))',Math.max(15,Math.round(msg.length*0.18)));
    }else if(peakDbz>=31){
      showTicker(`<span style="color:#60c0e8">${msg}</span>`,'#60c0e8','rgba(96,192,232,0.15)','linear-gradient(90deg,rgba(5,15,25,0.95),rgba(8,22,35,0.95),rgba(5,15,25,0.95))',Math.max(15,Math.round(msg.length*0.18)));
    }else{
      showTicker(`<span style="color:#4ade80">${msg}</span>`,'#4ade80','rgba(74,222,128,0.2)','linear-gradient(90deg,rgba(0,20,5,0.95),rgba(5,30,10,0.95),rgba(0,20,5,0.95))',Math.max(15,Math.round(msg.length*0.18)));
    }
    return;
  }
  const allApproaching=(!_lineTxt&&!activeHazardAlert(S.alerts)&&!_unk&&tickerFarWeak(topStorms)?[]:topStorms).map(s=>({storm:s,eta:s._eta||calcStormETA(s)}));
  const severeApproaching=allApproaching.filter(t=>t.storm.dbz>=46);
  const _tierBreakdown=[];
  if(_nearMissCount>0)_tierBreakdown.push(`🟡 ${_nearMissCount} near-miss (6-12 mi)`);
  if(_trackingCount>0)_tierBreakdown.push(`🔵 ${_trackingCount} tracking (12-48 mi)`);
  if(_distantCount>0)_tierBreakdown.push(`⚪ ${_distantCount} distant (48+ mi)`);
  const _tierBreakdownStr=_tierBreakdown.length?` · ${_tierBreakdown.join(' · ')}`:'';
  const spdUnit=S.radarMetric?'km/h':'mph';
  const spdVal=(v)=>S.radarMetric?Math.round(v*1.60934):v;
  if(allApproaching.length===0){
    // echoes already judged ground (tickerFarWeak) are not "rain being watched"
    if(_split.far.length&&!topStorms.length&&!tickerFarWeak(_split.far)){
      const msg=_tickerFarLine(_split.far,_stormMv)+_tierBreakdownStr;
      showTicker(`<span style="color:#60a5fa">${msg}</span>`,'#60a5fa','rgba(96,165,250,0.2)','linear-gradient(90deg,rgba(0,5,20,0.95),rgba(5,10,30,0.95),rgba(0,5,20,0.95))',Math.max(15,Math.round(msg.length*0.2)));
      return;
    }
    if(_nearMissCount>0||_trackingCount>0||_distantCount>0){
      const _further=_nearMissCount+_trackingCount+_distantCount;
      const msg=`${_lineTxt?'🌦️ '+_lineTxt+' ':''}📡 No storms on direct course (≤6 mi miss). Tracking ${_further} cell${_further>1?'s':''} further out${_tierBreakdownStr.replace(' · ',': ')}.`;
      showTicker(`<span style="color:#60a5fa">${msg}</span>`,'#60a5fa','rgba(96,165,250,0.2)','linear-gradient(90deg,rgba(0,5,20,0.95),rgba(5,10,30,0.95),rgba(0,5,20,0.95))',Math.max(15,Math.round(msg.length*0.2)));
      return;
    }
    const pool=_tickerNearbyPool(_filteredStorms);
    const msg=pool[Math.floor(Date.now()/60000)%pool.length];
    showTicker(`<span style="color:#60a5fa">${msg}</span>`,'#60a5fa','rgba(96,165,250,0.2)','linear-gradient(90deg,rgba(0,5,20,0.95),rgba(5,10,30,0.95),rgba(0,5,20,0.95))',Math.max(15,Math.round(msg.length*0.2)));
    return;
  }
  function _stormMv(storm){
    const h=typeof getHybridMovement==='function'?getHybridMovement(storm):null;
    if(h&&h.speed>=2){const fd=(h.direction+180)%360;return{dir:degToDir(fd)+' ('+String(Math.round(fd)).padStart(3,'0')+'°)',spd:spdVal(h.speed)}}
    return{dir:'',spd:0};
  }
  function fmtEtaLive(etaMin,storm){
    // v7.69: the storm's shared arrival clock (stormArrivalMs) — the same time its
    // card, the inbound banner and the Rain Clock show
    const _sa=(storm&&typeof stormArrivalMs==='function')?stormArrivalMs(storm):null;
    const targetMs=_sa!=null?_sa:Date.now()+Math.round(Math.max(0,etaMin-radarAgeMin())*60)*1000;
    const arrival=new Date(targetMs);
    const arrStr=fmtClockShort(arrival);
    const cdSpan=`<span class="ticker-cd" data-target="${targetMs}"></span>`;
    return{cdSpan,arrStr};
  }
  function _tickerCdFmt(remain){
    if(remain<=0)return'NOW';
    const h=Math.floor(remain/3600),m=Math.floor((remain%3600)/60),s=remain%60;
    return h>0?h+'h:'+String(m).padStart(2,'0')+'m:'+String(s).padStart(2,'0')+'s':m+'m:'+String(s).padStart(2,'0')+'s';
  }
  function _tickerThreatScore(t){
    const dbzNorm=Math.min((t.storm.dbz-30)/30,1);
    const impNorm=Math.min((t.eta.impact||0)/100,1);
    const etaPen=Math.min(t.eta.eta/60,1)*0.2;
    return dbzNorm*0.5+impNorm*0.35-etaPen;
  }
  if(severeApproaching.length>0){
    severeApproaching.sort((a,b)=>_tickerThreatScore(b)-_tickerThreatScore(a));
    const msgs=severeApproaching.map(t=>{
      const s=t.storm;const{cdSpan,arrStr}=fmtEtaLive(t.eta.eta,t.storm);const _m=_stormMv(s);const fromDir=_m.dir;const spd=_m.spd;
      // v5.95: ETA phrasing keys off the X-TRK tier (same 1.5/6 mi scale as the
      // storm cards). DIRECT (≤1.5 mi) gets a live countdown — it's aimed at you.
      // NEARBY (1.5–6 mi) gets a fixed possible arrival + a "may shift" nudge, no
      // countdown. Beyond 6 mi there's no ETA (too far / too track-dependent to
      // put a clock on). _etaFrag folds into the sentence, empty when omitted.
      const _tier=(typeof _xtrkTier==='function')?_xtrkTier(t.eta.perpMissMi):null;
      const _hit=(_tier&&_tier.eta==='live')?'approaching':(_tier&&_tier.eta==='fixed')?'passing near':'passing wide of';
      const _etaFrag=(_tier&&_tier.eta==='live')?` ETA ⏱️${cdSpan} (${arrStr}).`
        :(_tier&&_tier.eta==='fixed')?` Possible ETA ~${arrStr} — path may still shift, keep an eye out.`:'';
      if(s.dbz>=61)return`<span style="color:#FF00F5">🚨 WARNING: Extremely dangerous storm (${s.dbz} dBZ) ${_hit} from the ${fromDir} at ${spd} ${spdUnit}.${_etaFrag} Seek shelter immediately. 🚨</span>`;
      if(s.dbz>=52)return`<span style="color:#FF0200">🚨 SEVERE WEATHER ALERT: Dangerous storm (${s.dbz} dBZ) ${_hit} from the ${fromDir} at ${spd} ${spdUnit}.${_etaFrag} Use extreme caution. 🚨</span>`;
      return`<span style="color:#FFB200">⚠️ Strong storm (${s.dbz} dBZ) ${_hit} from the ${fromDir} at ${spd} ${spdUnit}.${_etaFrag} Use caution and be prepared. ⚠️</span>`;
    });
    const sep='<span style="color:#444;margin:0 40px">│</span>';
    const html=msgs.join(sep);
    const topDbz=severeApproaching[0].storm.dbz;
    showTicker(html,topDbz>=61?'#FF00F5':topDbz>=52?'#FF0200':'#FFB200',
      topDbz>=61?'rgba(255,0,245,0.5)':topDbz>=52?'rgba(255,2,0,0.4)':'rgba(255,178,0,0.3)',
      topDbz>=61?'linear-gradient(90deg,rgba(30,0,0,0.95),rgba(50,5,5,0.95),rgba(30,0,0,0.95))':topDbz>=52?'linear-gradient(90deg,rgba(30,10,0,0.95),rgba(50,15,5,0.95),rgba(30,10,0,0.95))':'linear-gradient(90deg,rgba(30,25,0,0.95),rgba(45,35,5,0.95),rgba(30,25,0,0.95))');
    _startTickerCountdown();
    return;
  }
  allApproaching.sort((a,b)=>_tickerThreatScore(b)-_tickerThreatScore(a));
  // v7.69: quote the same cell the Rain Clock headlines — the soonest one whose
  // path runs over you (Direct tier) — before falling back to the top threat
  const _arr=t=>(typeof stormArrivalMs==='function'?stormArrivalMs(t.storm):null)||Infinity;
  const _direct=allApproaching.filter(t=>{const k=(typeof _xtrkTier==='function')?_xtrkTier(t.eta.perpMissMi):null;return k&&k.eta==='live'}).sort((a,b)=>_arr(a)-_arr(b));
  const closest=_direct[0]||allApproaching[0];
  const _first=tickerFirstCellMs();
  const{cdSpan,arrStr}=_first!=null?{cdSpan:`<span class="ticker-cd" data-target="${Math.round(_first)}"></span>`,arrStr:fmtClockShort(new Date(_first))}:fmtEtaLive(closest.eta.eta,closest.storm);
  const _mTop=_stormMv(closest.storm);const fromDir=_mTop.dir;const spd=_mTop.spd;
  const maxDbz=Math.max(...allApproaching.map(a=>a.storm.dbz));
  const label=maxDbz>=30?'moderate rain':'light rain';
  // v5.95: same X-TRK tiering as the severe ticker/cards — countdown only when
  // the top cell is a direct hit; a nearby pass shows a fixed possible time with
  // a "may shift" nudge; beyond 6 mi, no ETA fragment at all.
  const _lTier=(typeof _xtrkTier==='function')?_xtrkTier(closest.eta.perpMissMi):null;
  const _lEta=_first!=null?`first cell center ETA ⏱️${cdSpan} (~${arrStr})`
    :(_lTier&&_lTier.eta==='live')?`ETA ⏱️${cdSpan} (~${arrStr})`
    :(_lTier&&_lTier.eta==='fixed')?`possible ETA ~${arrStr} (may shift)`:'';
  const _lEtaDot=_lineTxt?' '+_lineTxt:_lEta?` ${_lEta.charAt(0).toUpperCase()+_lEta.slice(1)}.`:'';
  // v8.45: counts are whole storms; lighter rain gets no number
  const _sgN=typeof sgOf==='function'?sgOf(allApproaching.map(t=>t.storm)).storms.length:0,_who=_sgN?`${_sgN} storm${_sgN>1?'s':''}`:label.charAt(0).toUpperCase()+label.slice(1);
  const lightMsgs=[
    `🌧️ ${_who} heading your way from the ${fromDir} at ${spd} ${spdUnit}. Strongest ${maxDbz} dBZ.${_lEtaDot} Might want to grab an umbrella! ☂️`,
    `🌦️ Light precipitation approaching — ${_who.toLowerCase()} inbound (${maxDbz} dBZ max).${_lEtaDot} Nothing severe, but stay dry! 💧`,
    `☔ Heads up! ${_who} moving toward you (up to ${maxDbz} dBZ).${_lEtaDot} Not dangerous, just wet. 🌂`
  ];
  // v8.40: under a watch/warning, no "nothing severe / not dangerous" — name it instead
  const _hz=activeHazardAlert(S.alerts)||_unk;
  const msg=(_hz
    ?`🌧️ ${_who} moving toward you (up to ${maxDbz} dBZ).${_lEtaDot}`
    :lightMsgs[Math.floor(Date.now()/60000)%lightMsgs.length])+_tierBreakdownStr;
  showTicker(`<span style="color:#7dd3fc">${msg}</span>`,'#7dd3fc','rgba(125,211,252,0.2)','linear-gradient(90deg,rgba(0,8,25,0.95),rgba(5,15,35,0.95),rgba(0,8,25,0.95))');
  _startTickerCountdown();
}
let _tickerCdTimer=0;
function _startTickerCountdown(){
  if(_tickerCdTimer)clearInterval(_tickerCdTimer);
  _tickTickerCd();
  _tickerCdTimer=setInterval(_tickTickerCd,1000);
}
function _tickTickerCd(){
  const spans=document.querySelectorAll('.ticker-cd');
  if(!spans.length){if(_tickerCdTimer){clearInterval(_tickerCdTimer);_tickerCdTimer=0;}return;}
  const now=Date.now();
  spans.forEach(sp=>{
    const t=parseInt(sp.dataset.target)||0;
    const remain=Math.max(0,Math.floor((t-now)/1000));
    const h=Math.floor(remain/3600),m=Math.floor((remain%3600)/60),s=remain%60;
    sp.textContent=remain<=0?'NOW':h>0?h+'h:'+String(m).padStart(2,'0')+'m:'+String(s).padStart(2,'0')+'s':m+'m:'+String(s).padStart(2,'0')+'s';
  });
}
function autoActivateZones(){
  if(!S._rawScanPts||!S._rawScanPts.length)return;
  if(!S._showZones){
    S._showZones=true;
    try{localStorage.setItem('st_zones','1')}catch(e){}
    const btn=document.getElementById('btn-zones');
    if(btn)btn.style.opacity='1';
  }
  if(S._pointsMode==='all'){
    S._pointsMode='off';S._showPoints=false;
    try{localStorage.setItem('st_pointsMode','off')}catch(e){}
    S.stormMarkers.forEach(m=>{try{S.map.removeLayer(m)}catch(e){}});
    const btn=document.getElementById('btn-points');
    if(btn){btn.style.opacity='0.4';_ris('btn-points','points');}
  }
  if(!S._radarOverlayVisible&&S.radarLayer&&S.map){
    if(_shouldAutoHideRadar()){try{S.map.removeLayer(S.radarLayer)}catch(e){}}
    else{try{if(!S.map.hasLayer(S.radarLayer))S.radarLayer.addTo(S.map)}catch(e){}}
  }
  if(S.map)buildStormZones(S.map,S._rawScanPts);
}
// v5.49: ONE canonical "what dBZ is at this spot right now" oracle. "Over you"
// means a live radar echo genuinely ON your location — within OVERHEAD_MI. Every
// "now" surface — hero card, rain-clock minute 0, overhead/drizzle alerts,
// Storms-tab zone banner — derives from THIS (via rainOverUserNow /
// checkUserInZone); advection is only ever used for FUTURE projection.
//
// PRIOR BUG (v5.47 consolidation): this hex-binned the scan and, when YOUR 3-mi
// hex was empty, fell back to the 6 neighbor hexes whose CENTERS were ≤5mi — so
// rain sitting in the next hex over (nearest echo up to ~4.7mi away) read as
// "raining now over you." Reported by a user whose own hex was clear while rain
// filled the hex to the north. Now it is a direct proximity test on the raw scan
// points: max dBZ among echoes within OVERHEAD_MI. Rain in the 1.5–6mi band is
// "nearby" (surfaced as the Rain Clock's "Nearest Precipitation" line), not overhead.
// v6.56: OVERHEAD_MI (1.5) now DECLARED in radar-shared.js so the scanner
// samples the identical "over you" radius (its dbzAtPoint used 2 mi).
function dbzAtLocation(lat,lon){
  const pts=S._rawScanPts;
  if(!pts||!pts.length||lat==null||lon==null)return null;
  // Measure the TRUE distance from this spot to each echo's own lat/lng. We do
  // NOT trust p.dist: it is each echo's distance from the scan center that
  // produced it, and S._rawScanPts can MIX centers — the overhead-poll splice
  // (commitScanResults) keeps far points from an earlier, differently-centered
  // scan. A stale small p.dist on a genuinely-distant echo is exactly what made
  // rain a few miles away read as "overhead" again. This runs only on scan
  // commit / hero refresh (not per frame), so the extra haversines are cheap.
  let mx=-999;
  for(const p of pts){
    if(haversine(lat,lon,p.lat,p.lng)<=OVERHEAD_MI&&p.dbz>mx)mx=p.dbz;
  }
  return mx>-999?{maxDbz:mx,source:'overhead'}:null;
}
function checkUserInZone(){
  const z=dbzAtLocation(S.lat,S.lon);
  return z?[Object.assign({},dbzColor(z.maxDbz),{maxDbz:z.maxDbz,source:z.source})]:null;
}
function isOverheadPollEnabled(){
  try{return localStorage.getItem('st_overheadPoll')!=='0'}catch(e){return true}
}
function _getOverheadPollMs(){
  // v5.53: adaptive — poll the overhead radar less often on slow links (the speed
  // monitor's netTier), on top of the browser Network Info API + Data Saver checks.
  try{ if(typeof netIsVerySlow==='function'&&netIsVerySlow())return 300000; }catch(e){}
  try{ if(typeof netIsSlow==='function'&&netIsSlow())return 180000; }catch(e){}
  try{
    const c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
    if(c){
      if(c.saveData===true)return 300000;
      const et=c.effectiveType;
      if(et==='slow-2g'||et==='2g'||et==='3g')return 300000;
    }
  }catch(e){}
  return 90000;
}
S._overheadPollMs=_getOverheadPollMs();
S._overheadPollBusy=false;
S._overheadPollLast=0;
async function pollOverheadRain(){
  if(!isOverheadPollEnabled())return;
  if(S._overheadPollBusy)return;
  if(S._fullScanActive)return;
  if(document.hidden)return;
  if(S.lat==null||S.lon==null)return;
  S._overheadPollMs=_getOverheadPollMs();
  if(Date.now()-S._overheadPollLast<S._overheadPollMs-2000)return;
  S._overheadPollBusy=true;
  S._overheadPollLast=Date.now();
  try{
    const cLat=S.lat,cLon=S.lon,_switched=radarSwitchMark();
    const useNexrad=S.radarSource!=='rainviewer'&&isUSLocation(cLat,cLon);   // v7.24
    const POLL_RADIUS_MI=3;
    // v5.44: thin wrapper over the unified runRadarScan engine — quick 3 mi
    // overhead check. forceRVRefresh (no-store) + cacheBustNexrad keep it fresh;
    // keepStaleTilePath reuses the last RV path instead of aborting on a hiccup.
    const result=await runRadarScan({
      lat:cLat,lon:cLon,
      radiusMi:POLL_RADIUS_MI,
      zoom:useNexrad?11:8,
      step:1,
      minDbz:5,
      source:useNexrad?S.radarSource:'rainviewer',
      forceRVRefresh:true,
      keepStaleTilePath:true,
      cacheBustNexrad:true
    });
    if(!result||_switched())return;
    if(S.lat!==cLat||S.lon!==cLon){console.log('[OverheadPoll] location changed mid-poll, discarding');return}
    const newPts=result.points;
    const maxDbz=newPts.reduce((m,p)=>p.dbz>m?p.dbz:m,-999);
    console.log('[OverheadPoll]',useNexrad?radarSrcLabel():'RV','newPts=',newPts.length,'maxDbz=',maxDbz>-999?maxDbz:'none');
    // v5.46: splice-merge + hero/rain-clock refresh via the unified commit
    // pipeline (spliceRadiusMi mode) — no storm-list rebuild on quick polls.
    await commitScanResults(newPts,{spliceRadiusMi:POLL_RADIUS_MI,center:{lat:cLat,lon:cLon},failedTiles:result.failedTiles,filledTiles:result.filledTiles,totalTiles:result.totalTiles});
  }catch(e){console.log('[OverheadPoll] failed:',e.message)}
  finally{S._overheadPollBusy=false}
}
function stopOverheadPoll(){
  if(S._overheadPollTimer){clearInterval(S._overheadPollTimer);S._overheadPollTimer=null}
  if(S._overheadPollVisListener){
    document.removeEventListener('visibilitychange',S._overheadPollVisListener);
    S._overheadPollVisListener=null;
  }
  if(S._overheadPollNetListener){
    try{
      const c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
      if(c&&c.removeEventListener)c.removeEventListener('change',S._overheadPollNetListener);
    }catch(e){}
    S._overheadPollNetListener=null;
  }
}
function _rearmOverheadPoll(){
  if(!S._overheadPollTimer)return;
  const newMs=_getOverheadPollMs();
  if(newMs===S._overheadPollMs)return;
  S._overheadPollMs=newMs;
  clearInterval(S._overheadPollTimer);
  S._overheadPollTimer=setInterval(pollOverheadRain,S._overheadPollMs);
}
function startOverheadPoll(){
  stopOverheadPoll();
  if(!isOverheadPollEnabled())return;
  S._overheadPollMs=_getOverheadPollMs();
  pollOverheadRain();
  S._overheadPollTimer=setInterval(pollOverheadRain,S._overheadPollMs);
  S._overheadPollVisListener=()=>{if(!document.hidden)pollOverheadRain()};
  document.addEventListener('visibilitychange',S._overheadPollVisListener);
  try{
    const c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
    if(c&&c.addEventListener){
      S._overheadPollNetListener=()=>_rearmOverheadPoll();
      c.addEventListener('change',S._overheadPollNetListener);
    }
  }catch(e){}
}
// v8.55 (owner): look for a new radar picture every minute while the app is on
// screen. The look is one small list; the full scan runs only when the list shows
// a newer picture (NEXRAD about every 5 min, RainViewer about every 10).
const _RW_MS=60000;
function isRadarWatchOn(){try{return localStorage.getItem('st_radarWatch')!=='0'}catch(e){return true}}
async function _radarNewestTime(){
  const us=S.radarSource!=='rainviewer'&&isUSLocation(S.lat,S.lon);
  if(us)delete _fmIemListCache['20|5'];   // its 60-s cache would make every other look a repeat
  const fr=us?await _fmNexradFrames(20,5):((await _fetchRvScanFrames(true))||{}).frames;
  const past=(fr||[]).filter(f=>f&&f.time&&f.type!=='nowcast'&&!/nowcast/.test(f.path||''));
  return past.length?{key:(us?'us':'rv')+'|'+S.lat+','+S.lon,t:past[past.length-1].time}:null;
}
async function checkNewRadar(){
  if(!isRadarWatchOn()||document.hidden||S.lat==null||S._rwBusy||S._fullScanActive||S._radarAnimPlaying||S.travelMode)return false;
  if(_getOverheadPollMs()>=180000)return false;      // slow link or Data Saver: the regular 10-30 min scans still run
  if(!S.lastScanMs||Date.now()-(S._rwAt||0)<_RW_MS-5000)return false;
  S._rwBusy=true;S._rwAt=Date.now();
  try{
    const n=await _radarNewestTime();if(!n)return false;
    const seen=S._rwSeen;S._rwSeen=n;
    // first look at this place: the opening scan has it, unless that scan ran before the
    // picture was out (listed about a minute after its own time, measured Dec 24)
    const isNew=seen&&seen.key===n.key?n.t>seen.t:S.lastScanMs<n.t*1000+90000;
    if(!isNew)return false;
    if(S._fullScanActive||S._radarAnimPlaying||document.hidden){S._rwSeen=seen;return false}
    console.log('[RadarWatch] new picture '+new Date(n.t*1000).toISOString().slice(11,16)+'Z, scanning');
    S._quietScan=true;
    try{if(S._lastScanWasHiRes&&S.map)await scanRadarHiRes(S.map,true);else await scanRadarForStorms()}finally{S._quietScan=false}
    return true;
  }catch(e){console.log('[RadarWatch] '+(e&&e.message));return false}
  finally{S._rwBusy=false}
}
if(typeof window!=='undefined'&&typeof document!=='undefined'&&typeof setInterval==='function'){
  setInterval(checkNewRadar,_RW_MS);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(checkNewRadar,1500)});
}
function toggleRadarWatch(){
  const on=!isRadarWatchOn();try{localStorage.setItem('st_radarWatch',on?'1':'0')}catch(e){}
  if(typeof toast==='function')toast(on?'\u{1F4E1} Checking for new radar every minute':'\u{1F4E1} Every-minute radar check off');
  if(on){S._rwAt=0;checkNewRadar()}
  if(typeof syncSettingsPanel==='function')syncSettingsPanel();
}
function toggleOverheadPoll(){
  const cur=isOverheadPollEnabled();
  try{localStorage.setItem('st_overheadPoll',cur?'0':'1')}catch(e){}
  if(cur){
    stopOverheadPoll();
    if(typeof toast==='function')toast('🌧️ Live overhead rain check disabled');
  }else{
    startOverheadPoll();
    if(typeof toast==='function'){
      const ms=_getOverheadPollMs();
      toast(ms>=300000?'🌧️ Live overhead rain check enabled (slow connection — every 5m)':'🌧️ Live overhead rain check enabled');
    }
  }
  if(typeof syncSettingsPanel==='function')syncSettingsPanel();
}
function toggleStormZones(){
  S._showZones=!S._showZones;
  try{localStorage.setItem('st_zones',S._showZones?'1':'0')}catch(e){}
  if(S._showZones&&S._rawScanPts.length&&S.map){
    buildStormZones(S.map,S._rawScanPts);
    if(typeof maybeRunOuterScan==='function')maybeRunOuterScan(); // v6.23: re-arm outer awareness
  }else{
    clearStormZones();
    // v8.43: nothing nearby still leaves the far hexagons to show
    if(S._showZones&&typeof maybeRunOuterScan==='function')maybeRunOuterScan();
    else if(typeof _clearOuterScan==='function')_clearOuterScan();
    if(S.radarLayer&&S.map&&!S.map.hasLayer(S.radarLayer)){try{S.radarLayer.addTo(S.map)}catch(e){}}
  }
  const btn=document.getElementById('btn-zones');
  if(btn)btn.style.opacity=S._showZones?'1':'0.4';
}
// v8.83: whoever picked the smooth picture wants to see it, not only the storm squares
S._radarOverlayVisible=typeof radarSmoothOn==='function'&&radarSmoothOn();
function toggleRadarOverlay(){
  S._radarOverlayVisible=!S._radarOverlayVisible;
  if(S._radarOverlayVisible&&S.radarLayer&&S.map){
    if(!S.map.hasLayer(S.radarLayer))S.radarLayer.addTo(S.map);
  }else if(!S._radarOverlayVisible&&S.radarLayer&&S.map){
    if(S.map.hasLayer(S.radarLayer))S.map.removeLayer(S.radarLayer);
  }
  const btn=document.getElementById('btn-radar-overlay');
  if(btn)btn.style.opacity=S._radarOverlayVisible?'1':'0.4';
}

S._mpingMarkers=[];
S._mpingVisible=false;
S._mpingCache=null;
S._mpingCacheTime=0;
S._mpingPlotId=0;

const MPING_ICONS={
  'Rain':'🌧️','Heavy Rain':'🌧️','Drizzle':'🌦️',
  'Freezing Rain':'🧊','Freezing Drizzle':'🧊',
  'Ice Pellets/Sleet':'🧊','Ice Pellets':'🧊',
  'Snow':'❄️','Heavy Snow':'❄️','Wet Snow':'❄️','Snow and/or Graupel':'❄️',
  'Rain/Snow':'🌨️','Mixed Rain and Snow':'🌨️',
  'Hail':'⚪','Small Hail':'⚪',
  'Wind Damage':'💨','Non-Precipitation':'🌫️',
  'Tornado':'🌪️','Funnel Cloud':'🌪️',
  'Flooding':'🌊','Flash Flooding':'🌊',
  'Thunder':'⚡','Lightning':'⚡',
  'Fog':'🌫️','Blowing Snow':'🌬️','Dust/Sand':'🏜️'
};

const MPING_COLORS={
  'Rain':'#4fc3f7','Heavy Rain':'#0288d1','Drizzle':'#81d4fa',
  'Freezing Rain':'#e040fb','Freezing Drizzle':'#ce93d8',
  'Ice Pellets/Sleet':'#ba68c8','Ice Pellets':'#ba68c8',
  'Snow':'#e0e0e0','Heavy Snow':'#bdbdbd','Wet Snow':'#b0bec5','Snow and/or Graupel':'#90a4ae',
  'Rain/Snow':'#80cbc4','Mixed Rain and Snow':'#80cbc4',
  'Hail':'#ff5252','Small Hail':'#ff8a80',
  'Wind Damage':'#ff9800','Non-Precipitation':'#78909c',
  'Tornado':'#d50000','Funnel Cloud':'#ff1744',
  'Flooding':'#1565c0','Flash Flooding':'#0d47a1',
  'Thunder':'#ffd600','Lightning':'#ffea00',
  'Fog':'#78909c','Blowing Snow':'#b0bec5','Dust/Sand':'#a1887f'
};

function _mpingCat(desc){
  if(!desc)return'Other';
  const d=desc.toLowerCase();
  if(d.includes('tornado')||d.includes('funnel'))return'Severe';
  if(d.includes('hail'))return'Hail';
  if(d.includes('wind damage'))return'Severe';
  if(d.includes('flood'))return'Flood';
  if(d.includes('freezing')||d.includes('ice pellet')||d.includes('sleet'))return'Ice';
  if(d.includes('snow')||d.includes('graupel')||d.includes('blowing snow'))return'Snow';
  if(d.includes('rain')||d.includes('drizzle'))return'Rain';
  if(d.includes('thunder')||d.includes('lightning'))return'Thunder';
  return'Other';
}

async function fetchMpingReports(){
  const map=S.map;if(!map)return[];
  const now=Date.now();
  if(S._mpingCache&&(now-S._mpingCacheTime)<300000)return S._mpingCache;
  const bounds=map.getBounds();
  const ets=new Date();
  const sts=new Date(ets.getTime()-3*3600000);
  const fmt=d=>`${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}T${String(d.getUTCHours()).padStart(2,'0')}:${String(d.getUTCMinutes()).padStart(2,'0')}:00Z`;
  const url=`https://iem.weather.im/geojson/mping.geojson?sts=${fmt(sts)}&ets=${fmt(ets)}`;
  try{
    const r=await fetch(url,{signal:netTimeout(10000)});
    if(!r.ok)throw new Error('HTTP '+r.status);
    const data=await r.json();
    const features=(data.features||[]).filter(f=>{
      if(!f.geometry||!f.geometry.coordinates)return false;
      const[lng,lat]=f.geometry.coordinates;
      return lat>=bounds.getSouth()&&lat<=bounds.getNorth()&&lng>=bounds.getWest()&&lng<=bounds.getEast();
    });
    S._mpingCache=features;
    S._mpingCacheTime=now;
    return features;
  }catch(e){
    console.error('mPING fetch error:',e);
    return S._mpingCache||[];
  }
}

function plotMpingMarkers(reports){
  const map=S.map;if(!map)return;
  clearMpingMarkers();
  S._mpingVisible=true;
  const plotId=++S._mpingPlotId;
  for(const f of reports){
    if(S._mpingPlotId!==plotId)return;
    const[lng,lat]=f.geometry.coordinates;
    const props=f.properties||{};
    const desc=props.description||props.type_text||props.category||'Unknown';
    const icon=MPING_ICONS[desc]||'📍';
    const color=MPING_COLORS[desc]||'#4fc3f7';
    const ts=props.valid||props.utc_valid||'';
    let timeAgo='';
    if(ts){
      const t=new Date(ts.replace(' ','T')+(ts.includes('Z')?'':'Z'));
      const mins=Math.round((Date.now()-t.getTime())/60000);
      timeAgo=mins<60?`${mins}m ago`:`${Math.floor(mins/60)}h ${mins%60}m ago`;
    }
    const cat=_mpingCat(desc);
    const divIcon=L.divIcon({
      className:'mping-marker',
      html:`<div style="display:flex;flex-direction:column;align-items:center;pointer-events:auto">
        <div style="background:${color};font-size:14px;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid rgba(255,255,255,0.7);box-shadow:0 0 6px ${color}80;cursor:pointer">${icon}</div>
      </div>`,
      iconSize:[26,26],iconAnchor:[13,13]
    });
    const popup=L.popup({className:'storm-popup mping-popup',maxWidth:220,closeButton:true}).setContent(`
      <div style="font-size:0.82em;line-height:1.5">
        <div style="font-weight:700;color:${color};margin-bottom:4px">${icon} ${desc}</div>
        <div style="display:inline-block;background:${color}30;color:${color};padding:1px 8px;border-radius:10px;font-size:0.8em;font-weight:600;margin-bottom:4px">${cat}</div>
        ${timeAgo?`<div class="c-muted-85">🕐 ${timeAgo}</div>`:''}
        <div style="margin-top:6px;padding-top:6px;border-top:1px solid var(--border-subtle);font-size:0.75em;color:var(--text-muted)">
          📡 mPING citizen report<br>
          <a href="https://mping.nssl.noaa.gov/" target="_blank" rel="noopener" style="color:var(--accent-cyan);text-decoration:none">What is mPING?</a> · 
          <a href="https://apps.apple.com/us/app/mping/id577882748" target="_blank" rel="noopener" style="color:var(--accent-cyan);text-decoration:none">iOS</a> · 
          <a href="https://play.google.com/store/apps/details?id=edu.ou.nssl.mping" target="_blank" rel="noopener" style="color:var(--accent-cyan);text-decoration:none">Android</a>
        </div>
      </div>
    `);
    const marker=L.marker([lat,lng],{icon:divIcon,zIndexOffset:600}).addTo(map).bindPopup(popup);
    S._mpingMarkers.push(marker);
  }
}

function clearMpingMarkers(){
  const m=S.map;
  S._mpingPlotId++;
  S._mpingMarkers.forEach(mk=>{try{if(m)m.removeLayer(mk)}catch(e){}});
  S._mpingMarkers=[];
}

async function toggleMping(){
  const btn=document.getElementById('btn-mping');
  if(S._mpingVisible){
    clearMpingMarkers();
    S._mpingVisible=false;
    if(btn){btn.style.opacity='0.4';btn.style.background='';btn.style.borderColor=''}
    try{localStorage.setItem('st_mping','0')}catch(e){}
    return;
  }
  if(btn){btn.style.opacity='1';btn.style.background='rgba(79,195,247,0.2)';btn.style.borderColor='#4fc3f7'}
  S._mpingVisible=true;
  try{localStorage.setItem('st_mping','1')}catch(e){}
  toast('Loading mPING reports...');
  S._mpingCache=null;S._mpingCacheTime=0;
  const reports=await fetchMpingReports();
  if(!S._mpingVisible)return;
  if(reports.length===0){
    toast('No mPING reports in this area (last 3h)');
    return;
  }
  plotMpingMarkers(reports);
  toast(`📡 ${reports.length} mPING report${reports.length!==1?'s':''} loaded`);
}

async function refreshMpingIfVisible(){
  if(!S._mpingVisible||!S.map)return;
  S._mpingCache=null;S._mpingCacheTime=0;
  const reports=await fetchMpingReports();
  if(!S._mpingVisible)return;
  plotMpingMarkers(reports);
}

try{
  const resetKey='st_defaults_v230e';
  if(!localStorage.getItem(resetKey)){
    localStorage.removeItem('st_pathArrows');
    localStorage.removeItem('st_pointsMode');
    localStorage.setItem(resetKey,'1');
  }
}catch(e){}
try{const zv=localStorage.getItem('st_zones');if(zv==='0')S._showZones=false}catch(e){}
try{const pa=localStorage.getItem('st_pathArrows');if(pa==='0')S._showPathArrows=false}catch(e){}
try{const ps=localStorage.getItem('st_arrowStyle');if(ps==='pointer')S._pathArrowStyle='pointer'}catch(e){}
S._showPoints=true;
S._pointsMode='storms';
// v8.45: whole storms replace the top-12 points once; choosing the points again sticks
try{if(!localStorage.getItem('st_sgMode')){localStorage.setItem('st_sgMode','1');if(localStorage.getItem('st_pointsMode')==='inbound')localStorage.setItem('st_pointsMode','storms')}}catch(e){}
try{const pv=localStorage.getItem('st_pointsMode');if(pv){S._pointsMode=pv;S._showPoints=(pv!=='off')}}catch(e){}
// v6.33: motion-vector arrows default to the top-12 (inbound) set, matching the
// track cones — so a fresh load shows the 12 arrows without a manual toggle. An
// explicit user choice (incl. 'off') still persists via localStorage below.
S._relMotionMode='inbound';
try{const rv=localStorage.getItem('st_relMotionMode');if(rv)S._relMotionMode=rv}catch(e){}
S._relMotionLayers=[];
S._tracksMode='off';
S._trackCones=[];
try{const tv=localStorage.getItem('st_tracksMode');if(tv)S._tracksMode=tv}catch(e){}
S._crosshairDelay=3;
try{const cv=localStorage.getItem('st_crosshairDelay');if(cv!=null)S._crosshairDelay=cv==='off'?'off':cv==='on'?'on':parseInt(cv)||3}catch(e){}
S._crosshairTimer=null;
function _crosshairEl(){return document.querySelector('.radar-crosshair')}
function showCrosshair(){
  clearTimeout(S._crosshairTimer);
  if(S._crosshairDelay==='on')return;
  const el=_crosshairEl();if(el)el.classList.remove('ch-fade');
}
function hideCrosshair(){
  const el=_crosshairEl();if(el)el.classList.add('ch-fade');
}
function scheduleCrosshairHide(){
  clearTimeout(S._crosshairTimer);
  if(S._crosshairDelay==='off')return;
  if(S._crosshairDelay==='on'){hideCrosshair();return}
  const ms=(parseInt(S._crosshairDelay)||3)*1000;
  S._crosshairTimer=setTimeout(hideCrosshair,ms);
}
function setCrosshairDelay(val){
  S._crosshairDelay=val==='off'?'off':val==='on'?'on':parseInt(val)||3;
  try{localStorage.setItem('st_crosshairDelay',String(S._crosshairDelay))}catch(e){}
  if(val==='off'){showCrosshair();return}
  if(val==='on'){hideCrosshair();return}
  showCrosshair();scheduleCrosshairHide();
}
try{const mv=localStorage.getItem('st_mping');if(mv==='1')S._mpingPendingRestore=true}catch(e){}

function clearPathArrows(){
  if(S._pathArrowAnimInterval){clearInterval(S._pathArrowAnimInterval);S._pathArrowAnimInterval=null}
  if(S._pathArrowZoomHandler&&S.map){try{S.map.off('zoomend',S._pathArrowZoomHandler)}catch(e){}}
  S._pathArrowZoomHandler=null;
  S._pathArrowLayers.forEach(l=>{try{S.map.removeLayer(l)}catch(e){}});
  S._pathArrowLayers=[];
}
function togglePathArrows(){
  S._showPathArrows=!S._showPathArrows;
  try{localStorage.setItem('st_pathArrows',S._showPathArrows?'1':'0')}catch(e){}
  if(S._showPathArrows){buildPathArrows(S.map)}else{clearPathArrows()}
  const btn=document.getElementById('btn-path-arrows');
  if(btn)btn.style.opacity=S._showPathArrows?'1':'0.4';
}
function setPathArrowStyle(style){
  S._pathArrowStyle=style;
  try{localStorage.setItem('st_arrowStyle',style)}catch(e){}
  if(S._showPathArrows)buildPathArrows(S.map);
  const cBtn=document.getElementById('pa-style-chevron');
  const pBtn=document.getElementById('pa-style-pointer');
  if(cBtn){cBtn.style.background=style==='chevron'?'rgba(0,229,255,0.2)':'rgba(255,255,255,0.05)';cBtn.style.borderColor=style==='chevron'?'var(--accent-cyan)':'var(--border-subtle)';}
  if(pBtn){pBtn.style.background=style==='pointer'?'rgba(0,229,255,0.2)':'rgba(255,255,255,0.05)';pBtn.style.borderColor=style==='pointer'?'var(--accent-cyan)':'var(--border-subtle)';}
}
function pathArrowNeonColor(maxDbz){
  if(maxDbz<15)return'#ffffff';
  return _dbzEntry(maxDbz).color;
}
function buildPathArrows(map,_retries){
  clearPathArrows();
  if(!map||!S._showPathArrows)return;
  const mv=(typeof getSteeringMv==='function')?getSteeringMv():(S.stormMovement&&S.stormMovement.speed>=1?S.stormMovement:null);
  if(!mv){
    const r=(_retries||0);
    if(r<5){setTimeout(()=>{if(S._showPathArrows)buildPathArrows(map,r+1)},800)}
    return;
  }
  const mvDir=mv.direction;
  const fromBear=(mvDir+180)%360;
  const ad=S._approachData||{count:0,bearings:[],maxDist:0,sumDbz:0,maxDbz:0,minDbz:999};
  const hasInbound=ad.count>0&&ad.sumDbz>0;
  const centerColor=hasInbound?pathArrowNeonColor(ad.maxDbz):'#ffffff';
  const edgeColor=hasInbound?pathArrowNeonColor(ad.minDbz):'#ff3355';
  const tailColor=hasInbound?centerColor:'#ffffff';
  const avgBearDeg=fromBear;
  let halfAngle=15;
  const farthestStorm=hasInbound&&ad.maxDist>0?ad.maxDist:S.scanRadius||30;
  const coneDist=Math.max(15,Math.min(farthestStorm+10,120));
  if(hasInbound){
    let bearSpread=0;
    for(const b of ad.bearings){
      const d=Math.abs(((b-fromBear)+540)%360-180);
      if(d>bearSpread)bearSpread=d;
    }
    halfAngle=Math.max(8,Math.min(bearSpread+5,30));
  }
  const pane='path-arrow-pane';
  if(!map.getPane(pane)){map.createPane(pane);map.getPane(pane).style.zIndex=440}
  const ilsCount=Math.max(12,Math.min(Math.round(coneDist/4),25));
  const tailMi=Math.max(10,Math.min(coneDist*0.3,40));
  const tailCount=Math.max(6,Math.round(tailMi/5));
  const totalCenter=ilsCount+tailCount;
  const ilsCenterDots=[];
  const ilsLeftDots=[];
  const ilsRightDots=[];
  for(let i=0;i<ilsCount;i++){
    const f=(i+1)/(ilsCount+1);
    const d=coneDist*(1-f);
    const spread=halfAngle*(1-f);
    const cPt=destPt(S.lat,S.lon,d,avgBearDeg);
    const sz=Math.max(3,6-f*3);
    const dot=L.marker(cPt,{
      icon:L.divIcon({className:'',html:`<div class="ils-dot" style="width:${sz}px;height:${sz}px;background:${centerColor};box-shadow:0 0 ${sz+3}px ${centerColor};opacity:0.15"></div>`,iconSize:[sz,sz],iconAnchor:[sz/2,sz/2]}),
      pane:pane,interactive:false
    }).addTo(map);
    ilsCenterDots.push(dot);
    S._pathArrowLayers.push(dot);
    if(spread>2){
      const lPt=destPt(S.lat,S.lon,d,avgBearDeg-spread);
      const rPt=destPt(S.lat,S.lon,d,avgBearDeg+spread);
      const barSz=Math.min(4,Math.max(2,sz-1));
      const lDot=L.marker(lPt,{
        icon:L.divIcon({className:'',html:`<div class="ils-dot" style="width:${barSz}px;height:${barSz}px;background:${edgeColor};box-shadow:0 0 ${barSz+2}px ${edgeColor};opacity:0.15"></div>`,iconSize:[barSz,barSz],iconAnchor:[barSz/2,barSz/2]}),
        pane:pane,interactive:false
      }).addTo(map);
      const rDot=L.marker(rPt,{
        icon:L.divIcon({className:'',html:`<div class="ils-dot" style="width:${barSz}px;height:${barSz}px;background:${edgeColor};box-shadow:0 0 ${barSz+2}px ${edgeColor};opacity:0.15"></div>`,iconSize:[barSz,barSz],iconAnchor:[barSz/2,barSz/2]}),
        pane:pane,interactive:false
      }).addTo(map);
      ilsLeftDots.push(lDot);
      ilsRightDots.push(rDot);
      S._pathArrowLayers.push(lDot);
      S._pathArrowLayers.push(rDot);
    }
  }
  for(let i=0;i<tailCount;i++){
    const f=(i+1)/(tailCount+1);
    const tPt=destPt(S.lat,S.lon,tailMi*f,mvDir);
    const fadeOp=Math.max(0.05,0.15*(1-f));
    const sz=Math.max(2,5-f*3);
    const dot=L.marker(tPt,{
      icon:L.divIcon({className:'',html:`<div class="ils-dot" style="width:${sz}px;height:${sz}px;background:${tailColor};box-shadow:0 0 ${sz+2}px ${tailColor};opacity:${fadeOp}"></div>`,iconSize:[sz,sz],iconAnchor:[sz/2,sz/2]}),
      pane:pane,interactive:false
    }).addTo(map);
    ilsCenterDots.push(dot);
    S._pathArrowLayers.push(dot);
  }
  const vanePt=destPt(S.lat,S.lon,tailMi*0.92,mvDir);
  const vaneSz=16;
  const vaneArrow=L.marker(vanePt,{
    icon:L.divIcon({className:'',html:`<svg width="${vaneSz}" height="${vaneSz}" viewBox="0 0 40 40" style="transform:rotate(${mvDir}deg);filter:drop-shadow(0 0 4px ${tailColor})"><polygon points="20,4 30,30 20,24 10,30" fill="${tailColor}" fill-opacity="0.7"/></svg>`,iconSize:[vaneSz,vaneSz],iconAnchor:[vaneSz/2,vaneSz/2]}),
    pane:pane,interactive:false
  }).addTo(map);
  S._pathArrowLayers.push(vaneArrow);
  let cFrame=0,sFrame=0;
  const animDots=(dots,frame)=>{
    const len=dots.length;
    for(let i=0;i<len;i++){
      const el=dots[i].getElement();
      if(!el)continue;
      const ch=el.firstChild;
      if(!ch)continue;
      const pos=(frame-i+len)%len;
      if(pos<3){
        ch.style.opacity=String(pos===0?0.9:pos===1?0.5:0.25);
        ch.style.transform=pos===0?'scale(1.2)':'scale(1)';
      }else{
        ch.style.opacity='0.15';
        ch.style.transform='scale(1)';
      }
    }
  };
  const sideLen=ilsLeftDots.length||1;
  S._pathArrowAnimInterval=setInterval(()=>{
    animDots(ilsCenterDots,cFrame);
    animDots(ilsLeftDots,sFrame);
    animDots(ilsRightDots,sFrame);
    cFrame=(cFrame+1)%totalCenter;
    sFrame=(sFrame+1)%sideLen;
  },150);
}
function toggleStormPoints(){
  const modes=['off','storms','inbound','all'];
  const cur=modes.indexOf(S._pointsMode);
  S._pointsMode=modes[(cur+1)%4];
  if(typeof toast==='function')toast({off:'Storms hidden',storms:'⛈️ Whole storms',inbound:'Top 12 storm points',all:'All storm points'}[S._pointsMode]);
  S._showPoints=(S._pointsMode!=='off');
  try{localStorage.setItem('st_pointsMode',S._pointsMode)}catch(e){}
  const btn=document.getElementById('btn-points');
  if(S._pointsMode==='off'){
    S.stormMarkers.forEach(m=>{try{S.map.removeLayer(m)}catch(e){}});
    if(btn){btn.style.opacity='0.4';_ris('btn-points','points');}
  }else if(S._pointsMode==='storms'){
    if(S.map)plotStormMarkers(S.map);
    if(btn){btn.style.opacity='1';_ris('btn-points','storms');}
  }else if(S._pointsMode==='inbound'){
    if(S.map)plotStormMarkers(S.map);
    if(btn){btn.style.opacity='1';_ris('btn-points','points-12');}
  }else{
    if(S.map)plotStormMarkers(S.map);
    if(btn){btn.style.opacity='1';_ris('btn-points','points');}
  }
}

function clearStormTracks(){
  if(!S._trackCones)S._trackCones=[];
  S._trackCones.forEach(l=>{try{if(S.map)S.map.removeLayer(l)}catch(e){}});
  S._trackCones=[];
}
function _coneRainStats(pts){
  const raw=S._rawScanPts;
  if(!pts||pts.length<3||!raw||!raw.length)return{count:0,minDbz:0,avgDbz:0,maxDbz:0};
  let minLat=90,maxLat=-90,minLng=180,maxLng=-180;
  for(const p of pts){if(p[0]<minLat)minLat=p[0];if(p[0]>maxLat)maxLat=p[0];if(p[1]<minLng)minLng=p[1];if(p[1]>maxLng)maxLng=p[1];}
  // v6.32: track min / sum / max so the card can show the FULL intensity spread
  // in the corridor (min·avg·max), not just a max that duplicates Peak dBZ.
  let count=0,maxDbz=0,minDbz=999,sumDbz=0;
  for(let k=0;k<raw.length;k++){
    const rp=raw[k];const y=rp.lat,x=rp.lng;
    if(y<minLat||y>maxLat||x<minLng||x>maxLng)continue;
    let inside=false;
    for(let i=0,j=pts.length-1;i<pts.length;j=i++){
      const yi=pts[i][0],xi=pts[i][1],yj=pts[j][0],xj=pts[j][1];
      if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))inside=!inside;
    }
    if(inside){count++;const d=rp.dbz||0;if(d>maxDbz)maxDbz=d;if(d<minDbz)minDbz=d;sumDbz+=d;}
  }
  return{count,minDbz:count?minDbz:0,avgDbz:count?Math.round(sumDbz/count):0,maxDbz};
}
function plotStormTracks(map){
  clearStormTracks();
  if(S._tracksMode==='off'||!map)return;
  const _mv=(typeof getSteeringMv==='function')?getSteeringMv():(S.stormMovement&&S.stormMovement.speed>=2?S.stormMovement:null);
  if(!_mv||_mv.speed<2)return;
  let storms=getVisibleStormList();
  if(!storms.length)return;
  if(S._tracksMode==='inbound'){
    // v8.45: with whole storms showing, one cone per storm instead of several down one path
    const _sg=S._pointsMode==='storms'?sgRanked().filter(g=>g.rep&&!g.away&&g.miss<=12).slice(0,12).map(g=>g.rep):[];
    if(_sg.length)storms=_sg;
    else if(S._topStorms&&S._topStorms.length){
      storms=storms.filter(s=>S._topStorms.includes(s));
    }else{
      storms.forEach(s=>{if(!s._eta)s._eta=calcStormETA(s)});
      storms=storms.filter(s=>{
        if(!(s._eta&&s._eta.approaching&&s._eta.impact>0))return false;
        const k=(s._brief&&s._brief.classification)||(typeof calcStormETAForBriefing==='function'?(calcStormETAForBriefing(s)||{}).classification:null);
        return k==='direct'||k==='near_direct'||k==='near_miss';
      }).sort((a,b)=>(b._eta.impact||0)-(a._eta.impact||0)).slice(0,12);
    }
  }
  // v6.28: 'all' mode — cap cones by relevance (smallest projected miss first) so a
  // wide scan can't draw hundreds of overlapping cones. Full list still tracked.
  if(S._tracksMode!=='inbound'&&storms.length>500){
    const _missMi=s=>{try{const m=(typeof stormMaster==='function')?stormMaster(s):null;return (m&&m.perpMissMi!=null&&isFinite(m.perpMissMi))?m.perpMissMi:(s.distance!=null?s.distance:9999);}catch(e){return s.distance!=null?s.distance:9999}};
    storms=storms.map(s=>[s,_missMi(s)]).sort((a,b)=>a[1]-b[1]).slice(0,500).map(x=>x[0]);
  }
  const _coneFloor=(typeof getConeMinDbz==='function')?getConeMinDbz():30;
  storms.forEach(s=>{
    if((s.dbz||0)<_coneFloor)return;
    const _smv=(typeof getHybridMovement==='function'?getHybridMovement(s):null)||_mv;
    if(!_smv||_smv.speed<2)return;
    const pts=(typeof buildStormCone==='function')?buildStormCone(s,_smv):null;
    if(!pts)return;
    const color=dbzHex(s.dbz);
    let _imp=0.3;
    try{
      const _b=(typeof calcStormETAForBriefing==='function')?calcStormETAForBriefing(s):null;
      if(_b&&_b.impactScore!=null)_imp=_b.impactScore;
    }catch(e){}
    const fillOpa=0.08*Math.max(0.3,_imp);
    const poly=L.polygon(pts,{color,fillColor:color,fillOpacity:fillOpa,weight:1,dashArray:'4,4',opacity:0.5,interactive:false}).addTo(map);
    S._trackCones.push(poly);
    // v4.83: the per-cone 💧 "count · max dBZ" text label used to be drawn here, but with many
    // overlapping cones near the user the labels piled up unreadably. The same in-path rain
    // coverage now shows on each storm's card in the Storms tab (getStormConeRain in storms.js).
  });
}
function clearRelMotionLayers(){
  if(!S._relMotionLayers)S._relMotionLayers=[];
  S._relMotionLayers.forEach(l=>{try{if(S.map)S.map.removeLayer(l)}catch(e){}});
  S._relMotionLayers=[];
}
function buildRelMotionLayers(map){
  clearRelMotionLayers();
  if(!map||S._relMotionMode==='off'||typeof calcStormETAForBriefing!=='function')return;
  const pane=map.getPane('rel-motion-pane')?'rel-motion-pane':undefined;
  let storms=getVisibleStormList?getVisibleStormList():S.storms;
  if(!storms||!storms.length)return;
  if(S._relMotionMode==='inbound'){
    const _sg=S._pointsMode==='storms'?sgRanked().filter(g=>g.rep&&!g.away&&g.miss<=12).slice(0,12).map(g=>g.rep):[];   // v8.46: one per whole storm
    if(_sg.length)storms=_sg;
    else if(S._topStorms&&S._topStorms.length){storms=storms.filter(s=>S._topStorms.includes(s))}
    else storms=storms.slice(0,12);
  }
  const _relLblBoxes=[];
  storms.forEach(s=>{
    let b;try{b=calcStormETAForBriefing(s)}catch(e){return}
    if(!b||b.classification==='unknown')return;
    const _fw=stormFarWeak(s),sc=stormClass(b.classification);   // v8.80: as on the round radar
    const col=_fw?'#94a3b8':sc.color;
    const opa=sc.opacity;
    if(b.closingMph>0){
      const projMi=Math.min(s.distance,Math.max(2,b.closingMph*30/60));
      const ep=destPoint(S.lat,S.lon,s.bearing,projMi);
      const line=L.polyline([[S.lat,S.lon],ep],{pane,color:col,weight:2.5,opacity:opa,dashArray:'6,4',interactive:false}).addTo(map);
      S._relMotionLayers.push(line);
      const tip=L.circleMarker(ep,{pane,radius:4,color:col,fillColor:col,fillOpacity:opa,weight:1,interactive:false}).addTo(map);
      S._relMotionLayers.push(tip);
      // v6.59: same closeness scale as the sonar (owner spec) — DIRECT shows
      // 100%..50% across the shared 1.5-mi band; wider passes show real miles.
      const _xd=(typeof XTRK_DIRECT_MI!=='undefined')?XTRK_DIRECT_MI:1.5;
      const _dirCls=(b.classification==='direct'||b.classification==='near_direct');
      const pctStr=sc.showPct?((_dirCls&&b.perpMissMi!=null&&b.perpMissMi<=_xd)?` ${Math.round(100-(b.perpMissMi/_xd)*50)}%`:(b.perpMissMi!=null?` ${b.perpMissMi}mi`:'')):'';
      const _rmEta=(b.etaMin!=null)?Math.round(Math.max(0,b.etaMin-radarAgeMin())):null;
      const lbl=_fw?'6+ h away':(b.classification==='direct'||b.classification==='near_direct')?`${sc.badge}${pctStr} · ≈${b.closingMph} mph · ETA ${_rmEta}m`
               :(b.classification==='near_miss'||b.classification==='miss'||b.classification==='distant'||b.classification==='far')?`${sc.badge}${pctStr} · ≈${b.closingMph} mph`
               :`${sc.badge}`;
      // v7.70: arrows converge on you, so labels stacked into an unreadable pile;
      // draw a label only where no earlier one sits (≈ one text line apart)
      const _cp=map.latLngToContainerPoint(ep),_lw=lbl.length*5.6;
      if(!_relLblBoxes.some(q=>_cp.x<q.x+q.w+4&&_cp.x+_lw+4>q.x&&Math.abs(_cp.y-q.y)<13)){
      _relLblBoxes.push({x:_cp.x,y:_cp.y,w:_lw});
      const tag=L.marker(ep,{pane,interactive:false,icon:L.divIcon({className:'',html:`<div style="font-size:10px;font-weight:700;color:${col};text-shadow:0 0 4px #000,0 0 2px #000;white-space:nowrap;transform:translate(6px,-50%)">${lbl}</div>`,iconSize:[1,1],iconAnchor:[0,0]})}).addTo(map);
      S._relMotionLayers.push(tag);
      }
    }
    if(b.perpMissMi!=null&&b.perpMissMi>0&&b.classification!=='direct'&&b.sideBearing!=null){
      const cp=destPoint(S.lat,S.lon,b.sideBearing,b.perpMissMi);
      const perpDir1=(b.sideBearing+90)%360, perpDir2=(b.sideBearing+270)%360;
      const t1=destPoint(cp[0],cp[1],perpDir1,0.6);
      const t2=destPoint(cp[0],cp[1],perpDir2,0.6);
      const tick=L.polyline([t1,t2],{pane,color:col,weight:2.5,opacity:opa,interactive:false}).addTo(map);
      S._relMotionLayers.push(tick);
      const missMi=S.radarMetric?(b.perpMissMi*1.60934).toFixed(1)+' km':b.perpMissMi.toFixed(0)+' mi';
      const missLbl=`miss ${missMi} ${degToDir(b.sideBearing)}`;
      const _mp=map.latLngToContainerPoint(cp),_mw=missLbl.length*5;
      if(!_relLblBoxes.some(q=>_mp.x<q.x+q.w+4&&_mp.x+_mw+4>q.x&&Math.abs(_mp.y-q.y)<12)){
        _relLblBoxes.push({x:_mp.x,y:_mp.y,w:_mw});
        const missTag=L.marker(cp,{pane,interactive:false,icon:L.divIcon({className:'',html:`<div style="font-size:9px;font-weight:600;color:${col};text-shadow:0 0 3px #000;white-space:nowrap;transform:translate(8px,-50%)">${missLbl}</div>`,iconSize:[1,1],iconAnchor:[0,0]})}).addTo(map);
        S._relMotionLayers.push(missTag);
      }
    }
  });
}
function toggleRelMotion(){
  const modes=['off','inbound','all'];
  const cur=modes.indexOf(S._relMotionMode);
  S._relMotionMode=modes[(cur+1)%3];
  try{localStorage.setItem('st_relMotionMode',S._relMotionMode)}catch(e){}
  const btn=document.getElementById('btn-relmotion');
  if(S._relMotionMode==='off'){clearRelMotionLayers();if(btn){btn.style.opacity='0.4';btn.textContent='∡'}}
  else if(S._relMotionMode==='inbound'){if(S.map)buildRelMotionLayers(S.map);if(btn){btn.style.opacity='1';btn.textContent='∡12'}}
  else{if(S.map)buildRelMotionLayers(S.map);if(btn){btn.style.opacity='1';btn.textContent='∡A'}}
}
function toggleStormTracks(){
  const modes=['off','inbound','all'];
  const cur=modes.indexOf(S._tracksMode);
  S._tracksMode=modes[(cur+1)%3];
  try{localStorage.setItem('st_tracksMode',S._tracksMode)}catch(e){}
  const btn=document.getElementById('btn-tracks');
  if(S._tracksMode==='off'){
    clearStormTracks();
    if(btn){btn.style.opacity='0.4';_ris('btn-tracks','tracks');}
  }else if(S._tracksMode==='inbound'){
    if(S.map)plotStormTracks(S.map);
    if(btn){btn.style.opacity='1';_ris('btn-tracks','tracks-12');}
  }else{
    if(S.map)plotStormTracks(S.map);
    if(btn){btn.style.opacity='1';_ris('btn-tracks','tracks');}
  }
}


// ═══ v5.92: MAP LAYERS PANEL ═══ groups the former right-side button pile into
// collapsible sections (mirrors the Storms tab's accordion feel). Legacy toggle
// buttons keep their original ids so every existing toggle function still
// styles them; the panel re-renders after each tap so mode icons stay fresh,
// preserving each section's open/closed state.
function _lpLegacyRow(id,iconHtml,label,fn,extra){
  return `<div style="display:flex;align-items:center;gap:8px;padding:2px 2px;cursor:pointer" onclick="_lpDo('${fn}')">`+
    `<div class="map-ctrl-btn" id="${id}" style="pointer-events:none;${extra||''}">${iconHtml}</div>`+
    `<span style="font-size:0.68em;color:var(--text-secondary)">${label}</span></div>`;
}
function _lpSeg(label,key,opts){
  const cur=(typeof _nhcOpt==='function')?_nhcOpt(key):null;
  return `<div style="padding:3px 2px"><div style="font-size:0.6em;color:var(--text-muted);margin-bottom:2px">${label}</div><div style="display:flex;gap:3px">`+
    opts.map(o=>`<span onclick="setNHCLayerOpt('${key}','${o.v}')" style="flex:1;text-align:center;font-size:0.6em;padding:3px 2px;border-radius:6px;cursor:pointer;border:1px solid ${cur===o.v?'var(--accent-cyan)':'var(--border-subtle)'};background:${cur===o.v?'rgba(0,229,255,0.15)':'transparent'};color:${cur===o.v?'var(--accent-cyan)':'var(--text-muted)'};font-weight:600">${o.l}</span>`).join('')+
    `</div></div>`;
}
function _lpHurrOpts(){
  return _lpSeg('Tracks & cones','tracks',[{v:'all',l:'All'},{v:'off',l:'Off'}])
    +_lpSeg('Wind fields','wind',[{v:'all',l:'All'},{v:'h64',l:'64kt'},{v:'off',l:'Off'}])
    +_lpSeg('Fronts','fronts',[{v:'on',l:'On'},{v:'off',l:'Off'}])
    +_lpSeg('ST Model','st',[{v:'on',l:'On'},{v:'off',l:'Off'}])
    +_lpSeg('Flow particles','flow',[{v:'on',l:'On'},{v:'off',l:'Off'}])
    +_lpSeg('History dots','dots',[{v:'on',l:'On'},{v:'off',l:'Off'}]);
}
// v6.91: basemap picker. Auto + four styles on the first row; keyed providers
// appear on the second row only once a key exists, so the common case stays a
// five-button choice instead of a settings maze.
function _lpBasemap(){
  const cur=basemapChoice(),act=basemapResolve();
  const chip=(v,l,on)=>`<span onclick="setBasemapChoice('${v}')" style="flex:1;text-align:center;font-size:0.6em;padding:4px 2px;border-radius:6px;cursor:pointer;border:1px solid ${on?'var(--accent-cyan)':'var(--border-subtle)'};background:${on?'rgba(0,229,255,0.15)':'transparent'};color:${on?'var(--accent-cyan)':'var(--text-muted)'};font-weight:600">${l}</span>`;
  let h='<div style="padding:3px 2px"><div style="display:flex;gap:3px">'
    +[['auto','Auto'],['dark','Dark'],['osm','Streets'],['terrain','Terrain'],['satellite','Sat'],['none','Off']]
      .map(o=>chip(o[0],o[1],cur===o[0])).join('')
    +'</div>';
  const keyed=['carto','stadia'].filter(id=>_bmKey(id));
  if(keyed.length){
    h+='<div style="display:flex;gap:3px;margin-top:3px">'
      +keyed.map(id=>chip(id,BASEMAPS[id].label,cur===id)).join('')+'</div>';
  }
  h+=`<div style="font-size:0.55em;color:var(--text-muted);margin-top:4px;line-height:1.5">Showing: <b style="color:var(--text-secondary)">${(BASEMAPS[act]||{}).label||act}</b>${cur==='auto'?' · auto-selected':''}`
    +`<br>Streets (OpenStreetMap) carries roads and names to z19 — the others stop near z15-16 and upscale past it.`
    +`<br><span onclick="setBasemapKey('carto')" style="cursor:pointer;text-decoration:underline">CARTO key</span> · `
    +`<span onclick="setBasemapKey('stadia')" style="cursor:pointer;text-decoration:underline">Stadia key</span></div></div>`;
  return h;
}
function _layersPanelHTML(){
  const sec=(title,open,body)=>`<details ${open?'open':''} style="margin-bottom:4px"><summary style="font-size:0.7em;font-weight:700;color:var(--text-primary);cursor:pointer;padding:4px 2px">${title}</summary>${body}</details>`;
  const storms=
    _lpLegacyRow('btn-zones',_ri('zones'),'Storm zones','toggleStormZones')+
    _lpLegacyRow('btn-points',_ri(S._pointsMode==='storms'?'storms':S._pointsMode==='inbound'?'points-12':'points'),'Storms / points','toggleStormPoints')+
    _lpLegacyRow('btn-tracks',_ri(S._tracksMode==='inbound'?'tracks-12':'tracks'),'Track cones','toggleStormTracks')+
    _lpLegacyRow('btn-path-arrows',_ri('path-arrows'),'Path arrows','togglePathArrows')+
    _lpLegacyRow('btn-relmotion',(S._relMotionMode==='all'?'∡A':S._relMotionMode==='inbound'?'∡12':'∡'),'Motion vectors','toggleRelMotion','font-weight:700;font-size:11px;line-height:1;display:flex;align-items:center;justify-content:center');
  const radar=
    _lpLegacyRow('btn-radar-overlay',_ri('radar-overlay'),'Radar overlay','toggleRadarOverlay')+
    _lpLegacyRow('btn-mping',_ri('mping'),'mPING reports','toggleMping')+
    _lpLegacyRow('btn-alert-polys',_ri('alert-polys'),'NWS alert areas','toggleAlertPolygons');
  const hurr=
    _lpLegacyRow('btn-nhc-tracks','🌀','All 🌀 overlays','_lpToggleNHC','font-size:15px;display:flex;align-items:center;justify-content:center;opacity:'+(S._showNHCTracks?1:0.4))+
    `<div id="lp-hurr-opts">${_lpHurrOpts()}</div>`;
  return `<div style="display:flex;justify-content:space-between;align-items:center;padding:0 2px 6px"><span style="font-size:0.7em;font-weight:800;letter-spacing:0.06em;color:var(--accent-cyan)">MAP LAYERS</span><span onclick="toggleLayersPanel()" style="cursor:pointer;color:var(--text-muted);padding:0 4px;font-size:0.85em">✕</span></div>`
    +sec('⛈️ Storms',true,storms)+sec('📡 Radar',false,radar)+sec('🌀 Hurricane',true,hurr)
    +sec('🗺️ Basemap',false,_lpBasemap());
}
function _lpToggleNHC(){toggleNHCTracks(!S._showNHCTracks)}
function _lpDo(fn){try{if(typeof window[fn]==='function')window[fn]()}catch(e){console.warn('[layers]',fn,e&&e.message)}_syncLayersPanel()}
function _syncLayersPanel(){
  const p=document.getElementById('map-layers-panel');
  if(!p||p.style.display==='none')return;
  const states=[...p.querySelectorAll('details')].map(d=>d.open);
  p.innerHTML=_layersPanelHTML();
  [...p.querySelectorAll('details')].forEach((d,i)=>{if(states[i]!=null)d.open=states[i]});
}
function toggleLayersPanel(){
  const p=document.getElementById('map-layers-panel');
  if(!p)return;
  const open=p.style.display!=='none';
  p.style.display=open?'none':'block';
  if(!open)p.innerHTML=_layersPanelHTML();
}
