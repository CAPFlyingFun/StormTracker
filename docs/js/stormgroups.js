// v8.45: WHOLE STORMS. A storm point (S.storms) is one strong spot on radar; a
// big storm is dozens of them. This groups the spots that belong together:
//   storm     — touching echoes of 40+ dBZ. Two strong cores with a clearly
//               weaker gap between them (8+ dBZ) stay two storms.
//   rain      — everything lighter, and lone 2-mi spots under 50 dBZ. It is never called a storm.
// It works on an even 2-mi grid rather than the drawn shapes, so the count does
// not change with distance or with the Radar Grid setting. 2 mi because the main
// scan reads every other pixel, which leaves RainViewer echoes ~1.3 mi apart.
//
// It makes NO arrival time and NO path of its own. A storm's miss distance and
// arrival are its own points' existing ones (closest pass, first arrival), so
// cards, the Rain Clock and push alerts are unchanged.
const SG_CELL=2,SG_MIN_DBZ=40,SG_GAP=8,SG_CORE_MI=6,SG_SPECK_DBZ=50;

function sgGroup(pts,cLat,cLon){
  const kx=69.172*Math.cos(cLat*Math.PI/180),ky=69.172,cells=new Map();
  const key=(x,y)=>x*100003+y;
  for(const p of pts){
    if(!(p.dbz>=SG_MIN_DBZ))continue;
    const X=(p.lng-cLon)*kx,Y=(p.lat-cLat)*ky,x=Math.floor(X/SG_CELL),y=Math.floor(Y/SG_CELL),k=key(x,y);
    let c=cells.get(k);if(!c)cells.set(k,c={x,y,k,max:0,sum:0,n:0,X:0,Y:0,m:0,g:null});
    c.sum+=p.dbz;c.n++;
    if(p.dbz>c.max){c.max=p.dbz;c.X=X;c.Y=Y;c.m=1}else if(p.dbz===c.max){c.X+=X;c.Y+=Y;c.m++}   // middle of its strongest echoes
  }
  const near=c=>{const o=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(i||j){const n=cells.get(key(c.x+i,c.y+j));if(n)o.push(n)}return o};
  // strongest first; ties by how strong the surroundings are, so a core starts in its middle
  const list=[...cells.values()];
  for(const c of list){let s=c.sum/c.n*2,w=2;for(const n of near(c)){s+=n.sum/n.n;w++}c.r=c.max+Math.min(0.9,s/w/100)}
  list.sort((a,b)=>b.r-a.r||a.k-b.k);
  const root=g=>{while(g.into)g=g.into;return g};
  const mid=c=>[c.X/c.m,c.Y/c.m],groups=[];
  for(const c of list){
    const by=new Set();for(const n of near(c))if(n.g)by.add(root(n.g));
    const gs=[...by].sort((a,b)=>b.peak-a.peak||b.cells.length-a.cells.length);
    if(!gs.length){const g={peak:c.max,core:mid(c),cells:[c],into:null};groups.push(g);c.g=g;continue}
    const a=gs[0];
    for(const b of gs.slice(1)){
      const d=Math.hypot(a.core[0]-b.core[0],a.core[1]-b.core[1]);
      if(b.peak-c.max<SG_GAP||d<SG_CORE_MI){b.into=a;for(const x of b.cells)a.cells.push(x)}
    }
    // joins the storm it touches most
    let best=a,bn=-1;for(const g of new Set(gs.map(root))){let q=0;for(const n of near(c))if(n.g&&root(n.g)===g)q++;if(q>bn){bn=q;best=g}}
    best.cells.push(c);c.g=best;
  }
  const out=[];
  for(const g of groups){
    if(g.into||(g.cells.length<2&&g.peak<SG_SPECK_DBZ))continue;   // a lone 2-mi spot is heavy rain unless it is strong
    let mx=0,my=0;const n=g.cells.length;for(const c of g.cells){mx+=c.x+.5;my+=c.y+.5}mx/=n;my/=n;
    let xx=0,yy=0,xy=0;for(const c of g.cells){const a=c.x+.5-mx,b=c.y+.5-my;xx+=a*a;yy+=b*b;xy+=a*b}
    const t=.5*Math.atan2(2*xy,xx-yy),ct=Math.cos(t),st=Math.sin(t);let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;
    for(const c of g.cells){const a=(c.x+.5)*ct+(c.y+.5)*st,b=-(c.x+.5)*st+(c.y+.5)*ct;a0=Math.min(a0,a);a1=Math.max(a1,a);b0=Math.min(b0,b);b1=Math.max(b1,b)}
    const o={peak:g.peak,lat:cLat+g.core[1]/ky,lng:cLon+g.core[0]/kx,cells:g.cells.map(c=>[c.x,c.y]),
      len:Math.round((a1-a0+1)*SG_CELL),wid:Math.round((b1-b0+1)*SG_CELL),members:[]};
    if(o.wid>o.len)[o.len,o.wid]=[o.wid,o.len];
    out.push(o);
  }
  out.sort((a,b)=>b.peak-a.peak||b.cells.length-a.cells.length);
  const idx=new Map();out.forEach((o,i)=>{for(const[x,y]of o.cells)idx.set(key(x,y),i)});
  // which storm a spot is in, or -1 for lighter rain
  out.at=(lat,lng,dbz)=>{if(!(dbz>=SG_MIN_DBZ))return-1;const i=idx.get(key(Math.floor((lng-cLon)*kx/SG_CELL),Math.floor((lat-cLat)*ky/SG_CELL)));return i===undefined?-1:i};
  out.xy=(x,y)=>[cLat+y*SG_CELL/ky,cLon+x*SG_CELL/kx];
  return out;
}

// ── in the app ──────────────────────────────────────────────────────────────
// A storm from its points: closest pass, soonest arrival, nearest edge.
function sgSummary(g){
  let best=null,arr=null,arrOf=null;g.near=Infinity;g.rot=false;
  for(const m of g.members){
    if(m.distance<g.near){g.near=m.distance;g.nearB=bearingDeg(S.lat,S.lon,m.lat,m.lng)}
    if(m._rotation)g.rot=true;
    let b=null;try{b=calcStormETAForBriefing(m)}catch(e){}
    if(!b||b.classification==='moving_away'||!Number.isFinite(b.perpMissMi))continue;
    if(!best||b.perpMissMi<best.b.perpMissMi)best={m,b};
    // the same arrival the card and Rain Clock show for that point, only when it is on track to hit
    if(b.perpMissMi<=XTRK_DIRECT_MI){try{calcStormETA(m)}catch(e){}const t=stormArrivalMs(m);if(t!=null&&(arr==null||t<arr)){arr=t;arrOf=m}}
  }
  g.top=g.members.reduce((a,b)=>!a||b.dbz>a.dbz?b:a,null);
  g.miss=best?best.b.perpMissMi:null;g.side=best?best.b.sideBearing:null;g.away=!best;
  g.tier=best?xtrkTier(best.b.perpMissMi).key:'away';
  g.over=g.near<=XTRK_DIRECT_MI;g.arr=arr;g.rep=arrOf||(best&&best.m)||g.top;
  const d=[g.lat,g.lng];g.dist=haversine(S.lat,S.lon,d[0],d[1]);g.bear=bearingDeg(S.lat,S.lon,d[0],d[1]);
  return g;
}
let _sgCache=null;
function stormGroups(){
  if(S.lat==null||!S.storms||!S.storms.length||!S._rawScanPts||!S._rawScanPts.length)return[];
  const c=_sgCache;
  if(c&&c.pts===S._rawScanPts&&c.st===S.storms&&c.id===S._stormScanId&&c.lat===S.lat&&c.lon===S.lon)return c.out;
  const t0=performance.now(),out=sgGroup(S._rawScanPts,S.lat,S.lon);
  for(const s of S.storms){const i=out.at(s.lat,s.lng,s.dbz);if(i>=0)out[i].members.push(s)}
  out.forEach(sgSummary);
  _sgCache={pts:S._rawScanPts,st:S.storms,id:S._stormScanId,lat:S.lat,lon:S.lon,out};
  console.log('[STORMS] '+S.storms.length+' points → '+out.length+' storms · '+['direct','nearby','near_miss'].map(k=>k+' '+out.filter(g=>g.tier===k).length).join(' · ')+' · '+Math.round(performance.now()-t0)+' ms');
  return out;
}
// Whole storms among these points; rain = the points are only lighter rain.
function sgOf(points){
  const all=stormGroups(),set=new Set();
  if(all.length)for(const p of points||[]){const i=all.at(p.lat,p.lng,p.dbz);if(i>=0)set.add(all[i])}
  return{storms:[...set],rain:!set.size&&!!(points&&points.length)};
}
// "Inbound" = storms with a point in the Direct tab, so the filters still apply.
function sgInbound(){
  const list=S._stormTiers&&Array.isArray(S._inboundShown)?S._stormTiers.direct:S._inboundShown||S._topStorms;
  return sgOf(list&&typeof stormFarWeak==='function'?list.filter(s=>!stormFarWeak(s)):list);
}
const SG_ORDER={direct:0,nearby:1,near_miss:2,tracking:3,distant:4,away:5};
function sgRanked(){return stormGroups().slice().sort((a,b)=>(b.over-a.over)||(SG_ORDER[a.tier]-SG_ORDER[b.tier])||((a.arr||Infinity)-(b.arr||Infinity)||0)||(b.peak-a.peak)||(a.near-b.near))}
function _sgSize(g){return S.radarMetric?Math.round(g.len*1.60934)+' × '+Math.round(g.wid*1.60934)+' km':g.len+' × '+g.wid+' mi'}
function _sgPass(g){
  if(g.over)return'Over you now';
  if(g.away)return'Moving away';
  if(g.tier==='direct')return'Headed at you';
  return'Passes '+fmtStormDist(g.miss)+(g.side!=null?' '+degToDir(g.side)+' of you':' away');
}
function _sgMv(g){
  if(g.far){let b=null;try{b=getSteeringMv()}catch(e){}const m=hexMotionAt(g.dist,g.bear,b);return m&&m.speed>=2?m:null}
  const m=(typeof getHybridMovement==='function'?getHybridMovement(g.top):null);return m&&m.speed>=2?m:null}
function _sgMvText(m){return m?degToDir(m.direction)+' at '+(S.radarMetric?Math.round(m.speed*1.60934)+' km/h':Math.round(m.speed)+' mph'):'--'}
function _sgPopup(g){
  const cat=stormCat(Math.round(g.peak)),col=dbzHex(g.peak),row=(k,v)=>'<div style="display:flex;justify-content:space-between;gap:8px;padding:2px 0;font-size:.78em"><span style="color:#8899aa;white-space:nowrap">'+k+'</span><span style="color:#e0e0e0;text-align:right">'+v+'</span></div>';
  if(g.far)return'<div style="font-family:system-ui;min-width:175px"><div style="text-align:center;font-size:1.1em;font-weight:700;color:'+col+'">'+cat.label+'</div>'
    +row('Strongest',Math.round(g.peak)+' dBZ, '+fmtStormDist(g.dist)+' '+degToDir(g.bear))+row('Size',_sgSize(g))+row('Winds there',_sgMvText(_sgMv(g)))
    +'<div style="font-size:.62em;color:#7f8c9b;margin-top:4px;text-align:center">Far storm · too far to time an arrival</div></div>';
  return'<div style="font-family:system-ui;min-width:175px"><div style="text-align:center;font-size:1.1em;font-weight:700;color:'+col+'">'+cat.label+'</div>'
    +(g.rot?'<div style="text-align:center;font-size:.8em;font-weight:700;color:#ff1744">🌪️ Tornado Warning — Rotation</div>':'')
    +row('Strongest',Math.round(g.peak)+' dBZ, '+fmtStormDist(g.dist)+' '+degToDir(g.bear))+row('Size',_sgSize(g))+row('Nearest edge',fmtStormDist(g.near)+' '+degToDir(g.nearB))
    +row('Moving',_sgMvText(_sgMv(g)))+row('Path',_sgPass(g))
    +(g.arr&&!g.over?row('First arrival','~'+fmtClockShort(new Date(g.arr))):'')
    +'<div style="font-size:.62em;color:#7f8c9b;margin-top:4px;text-align:center">One storm · '+g.members.length+' radar point'+(g.members.length===1?'':'s')+'</div></div>';
}
// The storm's edge: the sides of its 2-mi squares that no other square shares.
function sgOutline(g,xy){
  const has=new Set(g.cells.map(c=>c[0]+','+c[1])),o=[];
  for(const[x,y]of g.cells){
    if(!has.has((x-1)+','+y))o.push([xy(x,y),xy(x,y+1)]);if(!has.has((x+1)+','+y))o.push([xy(x+1,y),xy(x+1,y+1)]);
    if(!has.has(x+','+(y-1)))o.push([xy(x,y),xy(x+1,y)]);if(!has.has(x+','+(y+1)))o.push([xy(x,y+1),xy(x+1,y+1)]);
  }
  return o;
}
function _sgIcon(g){
  const hot=g.over||g.tier==='direct',sz=hot?34:g.far||g.away||g.tier==='distant'||g.tier==='tracking'?24:28,col=dbzHex(g.peak),m=_sgMv(g);
  const ptr=m?'<div style="position:absolute;inset:0;transform:rotate('+m.direction+'deg)"><div style="position:absolute;left:50%;top:-8px;margin-left:-6px;border:6px solid transparent;border-top:0;border-bottom:9px solid '+col+'"></div></div>':'';
  return L.divIcon({className:'sg-icon',iconSize:[sz,sz],iconAnchor:[sz/2,sz/2],html:'<div style="position:relative;width:'+sz+'px;height:'+sz+'px;opacity:'+(g.away?0.7:1)+'">'+ptr
    +'<div style="position:absolute;inset:0;box-sizing:border-box;border-radius:50%;background:#0b111c;border:'+(hot?3:2)+'px solid '+col+(hot?';box-shadow:0 0 0 2px #fff,0 0 10px '+col:'')+';color:#fff;font:700 '+(hot?13:11)+'px system-ui;display:flex;align-items:center;justify-content:center">'+(g.rot?'🌪️':Math.round(g.peak))+'</div></div>'});
}
// ── v8.46: storms past the detailed scan ──
// Grouped from the far zones' own radar read (hexfar.js). Shown on the map only:
// no arrival time, not counted as inbound, never an alert.
function sgFarGroup(strong,lat,lon){return strong&&strong.length?sgGroup(strong,lat,lon):[]}
// A far storm whose center is in the detailed scan, or that a near marker already covers, is left out.
function sgFarPick(far,near,lat,lon,reach,dist){
  const skip=new Set();
  if(far.at)for(const n of near){const i=far.at(n.lat,n.lng,n.peak);if(i>=0&&dist(n.lat,n.lng,far[i].lat,far[i].lng)<=20)skip.add(i)}
  return far.filter((g,i)=>!skip.has(i)&&dist(lat,lon,g.lat,g.lng)>reach);
}
function sgFar(near){
  if(typeof _hfFresh!=='function'||!hexFarOn()||!_hfFresh())return[];
  const f=S._hexFar,far=f.storms||[];if(!far.length)return[];
  // the detailed scan's real reach: with nothing scanned yet, the far zones' own start
  const reach=S._rawScanPts&&S._rawScanPts.length?Math.max(f.inner,S.scanRadius||80):f.inner;
  const out=sgFarPick(far,near,S.lat,S.lon,reach,haversine);
  for(const g of out){g.far=true;g.tier='far';g.xy=far.xy;g.dist=haversine(S.lat,S.lon,g.lat,g.lng);g.bear=bearingDeg(S.lat,S.lon,g.lat,g.lng)}
  return out;
}
// Keeps the first of any markers that would overlap; `must` ones always stay.
function sgSpread(items,gap){
  const kept=[];
  for(const t of items)if(t.must||kept.every(k=>Math.hypot(k.x-t.x,k.y-t.y)>=gap))kept.push(t);
  return kept;
}
function sgShowAll(){return S._sgShow==='all'}
function setSgShow(v){S._sgShow=v==='all'?'all':'spread';try{localStorage.setItem('st_sgShow',S._sgShow)}catch(e){}sgRedraw(true)}
// Redraws only the storm markers; leaves an open popup alone unless forced.
function sgRedraw(force){
  const map=S.map;if(!map||S._pointsMode!=='storms')return;
  if(!force&&map._popup&&map.hasLayer(map._popup))return;
  S.stormMarkers.forEach(m=>{try{map.removeLayer(m)}catch(e){}});S.stormMarkers=[];
  plotStormGroups(map);
}
// One marker per storm, the ones headed for you first, then near, then far.
function plotStormGroups(map){
  const z=map.getZoom(),all=stormGroups(),far=sgFar(all);
  const add=l=>{l.addTo(map);S.stormMarkers.push(l);return l};
  if(!map.getPane('sg-line')){const p=map.createPane('sg-line');p.style.zIndex=405;p.style.pointerEvents='none'}
  const line=(g,o)=>L.polyline(sgOutline(g,g.far?g.xy:all.xy),{color:'#ffffff',weight:1.5,opacity:o,interactive:false,pane:'sg-line'});
  let list=sgRanked().concat(far).map(g=>{const p=map.project([g.lat,g.lng],z);return{g,x:p.x,y:p.y,must:g.over||g.tier==='direct'}});
  if(!sgShowAll())list=sgSpread(list,26);
  list.reverse().forEach(({g,must:hot})=>{
    if(hot)add(line(g,0.75));
    const m=add(L.marker([g.lat,g.lng],{icon:_sgIcon(g),pane:map.getPane('storm-arrow-pane')?'storm-arrow-pane':undefined,zIndexOffset:hot?1000:g.far?0:(5-SG_ORDER[g.tier])*100+50}));
    if(g.rep)m._stormRef=g.rep;
    m.bindPopup(()=>_sgPopup(g),{closeButton:true,className:'storm-popup',maxWidth:205,autoPanPaddingTopLeft:[58,12],autoPanPaddingBottomRight:[58,12]});
    let extra=null;
    m.on('popupopen',()=>{if(!hot&&!extra){extra=line(g,0.9).addTo(map);S.stormMarkers.push(extra)}if(g.rep&&!g.away)showStormCone(map,g.rep)});
    m.on('popupclose',()=>{if(extra){map.removeLayer(extra);S.stormMarkers=S.stormMarkers.filter(x=>x!==extra);extra=null}clearStormCone()});
  });
}
// Storms-tab card: the storms on their way, soonest first.
function sgCardHtml(){
  const all=stormGroups();if(!all.length)return'';
  const on=sgRanked().filter(g=>g.over||SG_ORDER[g.tier]<=2),show=on.slice(0,8);
  const rows=show.map(g=>{
    const t=xtrkTierByKey(g.tier),c=dbzHex(g.peak);
    return'<div style="display:flex;gap:10px;align-items:center;padding:8px 4px;border-top:1px solid var(--border-subtle)"><div style="flex:none;width:34px;height:34px;box-sizing:border-box;border-radius:50%;border:3px solid '+c+';display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.8em">'+Math.round(g.peak)+'</div>'
      +'<div style="flex:1;min-width:0"><div style="font-weight:700;font-size:.85em">'+(g.rot?'🌪️ ':'')+stormCat(Math.round(g.peak)).label+' · '+_sgSize(g)+'</div>'
      +'<div class="text-xxs-muted">'+fmtStormDist(g.near)+' '+degToDir(g.nearB)+' · moving '+_sgMvText(_sgMv(g))+'</div></div>'
      +'<div style="flex:none;text-align:right;font-size:.75em"><div style="color:'+((t&&t.color)||'#94a3b8')+';font-weight:700">'+_sgPass(g)+'</div>'+(g.arr&&!g.over?'<div class="text-xxs-muted">~'+fmtClockShort(new Date(g.arr))+'</div>':'')+'</div></div>';
  }).join('');
  return'<div class="card" id="sg-card"><div class="card-title"><span class="icon">⛈️</span> Whole Storms</div>'
    +'<div class="text-xxs-muted" style="margin-bottom:6px">'+all.length+' within '+(S.radarMetric?Math.round((S.scanRadius||80)*1.60934)+' km':(S.scanRadius||80)+' mi')+', '+(on.length?on.length+' passing within 12 mi of you':'none on a path near you')+'. Touching radar points of 40+ dBZ count as one storm; lighter rain isn’t counted.</div>'
    +rows+(on.length>8?'<div class="text-hint" style="text-align:center;padding:6px 0">+'+(on.length-8)+' more on the map</div>':'')+'</div>';
}
if(typeof window!=='undefined'&&typeof S!=='undefined')try{S._sgShow=localStorage.getItem('st_sgShow')==='all'?'all':'spread'}catch(e){}
if(typeof window!=='undefined')Object.assign(window,{stormGroups,sgOf,sgInbound,sgRanked,plotStormGroups,sgCardHtml,sgFarGroup,sgRedraw,sgShowAll,setSgShow});
if(typeof module!=='undefined')module.exports={sgGroup,sgFarGroup,sgFarPick,sgSpread,sgOutline,SG_CELL,SG_MIN_DBZ};
