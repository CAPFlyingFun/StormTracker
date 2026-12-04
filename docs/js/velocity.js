// v7.70: NEXRAD STORM-RELATIVE VELOCITY layer (Radar tab).
// RainViewer only carries reflectivity, so velocity comes straight from the NWS
// Level III product N0S (storm-relative mean radial velocity, 0.5° tilt) of the
// nearest WSR-88D, served as map tiles by the Iowa Environmental Mesonet.
// Green = moving TOWARD the radar, red = AWAY. Storm motion is subtracted, so a
// tight bright red/green pair side by side marks rotation. Velocity only exists
// within roughly 140 mi of the radar site, and it is not a tornado detector: the
// NWS warning stays the authority.
const _VEL={on:false,layer:null,site:null,ts:null,timer:null,busy:false,dimmed:null};
try{_VEL.on=localStorage.getItem('st_velocity')==='1'}catch(e){}
const _VEL_REFRESH_MS=3*60000;
function _velFmt(d){const p=n=>String(n).padStart(2,'0');return d.getUTCFullYear()+'-'+p(d.getUTCMonth()+1)+'-'+p(d.getUTCDate())+'T'+p(d.getUTCHours())+':'+p(d.getUTCMinutes())+'Z'}
async function _velLatest(site){
  const end=new Date(),start=new Date(end.getTime()-45*60000);
  const u='https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar='+site+'&product=N0S&start='+_velFmt(start)+'&end='+_velFmt(end);
  const r=await fetch(u,{signal:AbortSignal.timeout(10000)});if(!r.ok)throw new Error('HTTP '+r.status);
  const j=await r.json();const sc=(j.scans||[]);return sc.length?sc[sc.length-1].ts:null;
}
function _velTileTs(ts){const d=new Date(ts),p=n=>String(n).padStart(2,'0');return ''+d.getUTCFullYear()+p(d.getUTCMonth()+1)+p(d.getUTCDate())+p(d.getUTCHours())+p(d.getUTCMinutes())}
function _velLegend(){
  const host=S.map&&S.map.getContainer();if(!host)return null;
  let el=document.getElementById('vel-legend');
  if(!el){el=document.createElement('div');el.id='vel-legend';el.className='vel-legend';host.appendChild(el);
    ['click','dblclick','mousedown','touchstart','pointerdown','wheel'].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation(),{passive:ev!=='click'}));}
  return el;
}
// the app's own rain-intensity hexes would sit on top of the velocity colours
function _velPanes(hide){
  const m=S.map;if(!m)return;
  for(const n of ['zone-pane','radar-grid-pane']){const p=m.getPane(n);if(p)p.style.display=hide?'none':''}
  // fade the storm-cell glows / icons that sit right on top of the couplet
  try{m.getContainer().classList.toggle('vel-on',!!hide)}catch(e){}
  const lg=document.querySelector('#page-radar .map-legend');if(lg)lg.style.display=hide?'none':'';
}
function _velDim(on){
  _velPanes(on);
  // hide the reflectivity colours while velocity shows: the two palettes overlap
  const rl=S.radarLayer;if(!rl||typeof rl.setOpacity!=='function')return;
  if(on){if(_VEL.dimmed==null)_VEL.dimmed=(rl.options&&rl.options.opacity!=null)?rl.options.opacity:0.7;rl.setOpacity(0)}
  else if(_VEL.dimmed!=null){rl.setOpacity(_VEL.dimmed);_VEL.dimmed=null}
}
async function refreshVelocity(){
  const btn=document.getElementById('btn-velocity');if(btn)btn.style.opacity=_VEL.on?1:0.4;
  const map=S.map;
  if(!_VEL.on||!map){
    clearInterval(_VEL.timer);_VEL.timer=null;
    if(_VEL.layer&&map)map.removeLayer(_VEL.layer);_VEL.layer=null;_velDim(false);
    const lg=document.getElementById('vel-legend');if(lg)lg.style.display='none';
    return;
  }
  // the radar refresh swaps S.radarLayer for a new 0.7-opacity layer: keep it hidden
  if(!map._velHook){map._velHook=true;map.on('layeradd',()=>setTimeout(()=>{if(_VEL.on)_velPanes(true);if(_VEL.on&&S.radarLayer&&S.radarLayer.options&&S.radarLayer.options.opacity!==0){_VEL.dimmed=S.radarLayer.options.opacity;S.radarLayer.setOpacity(0)}},0))}
  if(_VEL.busy)return;_VEL.busy=true;
  try{
    const c=(S.lat!=null)?{lat:S.lat,lon:S.lon}:{lat:map.getCenter().lat,lon:map.getCenter().lng};
    const site=findNearestRadar(c.lat,c.lon);
    const ts=await _velLatest(site);
    const lg=_velLegend();
    if(!ts){
      if(_VEL.layer){map.removeLayer(_VEL.layer);_VEL.layer=null}_velDim(false);
      if(lg){lg.style.display='block';lg.innerHTML='<b>K'+site+'</b> has no storm-relative velocity in the last 45 min'}
      return;
    }
    if(ts!==_VEL.ts||site!==_VEL.site||!_VEL.layer){
      const url='https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::'+site+'-N0S-'+_velTileTs(ts)+'/{z}/{x}/{y}.png';
      const nl=L.tileLayer(url,{opacity:0.9,maxZoom:11,maxNativeZoom:10,zIndex:450});
      nl.addTo(map);
      if(_VEL.layer){const old=_VEL.layer;nl.once('load',()=>{try{map.removeLayer(old)}catch(e){}});setTimeout(()=>{try{map.removeLayer(old)}catch(e){}},8000)}
      _VEL.layer=nl;_VEL.site=site;_VEL.ts=ts;
    }
    _velDim(true);
    if(lg){
      const t=(typeof fmtClock==='function')?fmtClock(new Date(ts)):new Date(ts).toLocaleTimeString();
      const age=Math.max(0,Math.round((Date.now()-Date.parse(ts))/60000));
      lg.style.display='block';
      lg.innerHTML='<b>K'+site+' storm-relative velocity</b> · '+t+' ('+age+' min ago)'
        +'<div class="vel-key"><span class="vel-g"></span>toward radar<span class="vel-r"></span>away<span class="vel-p"></span>no reading</div>'
        +'<div class="vel-note">Bright red beside bright green = rotation. Only near the radar site; NWS warnings rule.</div>';
    }
    if(!_VEL.timer)_VEL.timer=setInterval(()=>{if(S.activePage==='radar'||!S.activePage)refreshVelocity()},_VEL_REFRESH_MS);
  }catch(e){
    console.warn('[Velocity]',e.message);
    const lg=_velLegend();if(lg){lg.style.display='block';lg.textContent='Velocity unavailable right now ('+e.message+')'}
  }finally{_VEL.busy=false}
}
function toggleVelocity(){
  _VEL.on=!_VEL.on;try{localStorage.setItem('st_velocity',_VEL.on?'1':'0')}catch(e){}
  if(!_VEL.on){_VEL.ts=null}
  refreshVelocity();
}
if(typeof window!=='undefined'){window.toggleVelocity=toggleVelocity;window.refreshVelocity=refreshVelocity}
