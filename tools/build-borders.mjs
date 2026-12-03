// Build the Storm Scope border layers from public-domain boundary data.
//
//   node tools/build-borders.mjs <us-atlas dir> <world-atlas dir>
//
// Sources (ISC-licensed packaging of public-domain data):
//   us-atlas@3     — US Census cartographic boundaries, 1:10M
//   world-atlas@2  — Natural Earth admin-0 countries, 1:50M
//
// Output is not TopoJSON. The sonar only ever STROKES borders, so each layer is
// reduced to the distinct boundary LINES — every shared edge once, not once per
// neighbour — quantised to 0.001° (~110 m, under a pixel at any dial zoom) and
// delta-encoded. Line kinds:
//   states.json    s = state/province line, c = outer edge (coast, Canada/Mexico)
//   (all simplified with Douglas-Peucker: 0.002° US, 0.01° world)
//   counties.json  k = county line that is NOT also a state line
//   world.json     b = country border, c = coastline — with every edge that
//                  touches the USA removed, since states.json already draws them
import fs from 'fs';
const [US,WORLD]=process.argv.slice(2);
const Q=1000;
function decodeArcs(topo){
  const [sx,sy]=topo.transform.scale,[tx,ty]=topo.transform.translate;
  return topo.arcs.map(arc=>{let x=0,y=0;return arc.map(([dx,dy])=>{x+=dx;y+=dy;return [x*sx+tx,y*sy+ty]})});
}
// arc index -> set of feature keys that use it
function arcUse(objects){
  const use=new Map();
  const add=(i,k)=>{const a=i<0?~i:i;if(!use.has(a))use.set(a,new Set());use.get(a).add(k)};
  for(const [g,key] of objects){
    const walk=a=>Array.isArray(a)?a.forEach(x=>typeof x==='number'?add(x,key):walk(x)):0;
    walk(g.arcs);
  }
  return use;
}
// Douglas-Peucker in degrees (lon scaled by cos(lat) so tolerance is ~isotropic)
function simplify(pts,tol){
  if(pts.length<3||!tol)return pts;
  const k=Math.cos(pts[0][1]*Math.PI/180),keep=new Uint8Array(pts.length);keep[0]=keep[pts.length-1]=1;
  const st=[[0,pts.length-1]];
  while(st.length){const [a,b]=st.pop();const [ax,ay]=pts[a],[bx,by]=pts[b];
    const dx=(bx-ax)*k,dy=by-ay,L=Math.hypot(dx,dy)||1e-12;let md=0,mi=-1;
    for(let i=a+1;i<b;i++){const px=(pts[i][0]-ax)*k,py=pts[i][1]-ay;
      const d=L>1e-12?Math.abs(px*dy-py*dx)/L:Math.hypot(px,py);if(d>md){md=d;mi=i}}
    if(md>tol){keep[mi]=1;st.push([a,mi],[mi,b])}}
  return pts.filter((_,i)=>keep[i]);
}
function encode(lines){
  // each line: [kind, x0, y0, dx1, dy1, ...] in 1/Q degrees
  return lines.map(([kind,pts])=>{
    const out=[kind];let px=0,py=0;
    for(const [x,y] of pts){const qx=Math.round(x*Q),qy=Math.round(y*Q);
      if(out.length>1&&qx===px&&qy===py)continue;out.push(qx-px,qy-py);px=qx;py=qy}
    return out}).filter(l=>l.length>=5);
}
const write=(f,lines,meta,tol)=>{lines=lines.map(([k,p])=>[k,simplify(p,tol)]);const j=JSON.stringify({v:1,q:Q,src:meta,lines:encode(lines)});
  fs.writeFileSync(f,j);console.log(f.padEnd(32),String(lines.length).padStart(6),'lines',(j.length/1024).toFixed(0).padStart(5),'KB');};

// ── US states: from the counties topology so state & county edges share arcs ──
const ct=JSON.parse(fs.readFileSync(US+'/counties-10m.json'));
const carcs=decodeArcs(ct);
const stG=ct.objects.states.geometries, coG=ct.objects.counties.geometries;
const stUse=arcUse(stG.map(g=>[g,g.id])), coUse=arcUse(coG.map(g=>[g,g.id]));
const stateLines=[...stUse].map(([a,s])=>[s.size>1?'s':'c',carcs[a]]);
const countyLines=[...coUse].filter(([a,s])=>s.size>1&&!stUse.has(a)).map(([a])=>['k',carcs[a]]);
write('docs/data/borders-states.json',stateLines,'US Census 1:10M via us-atlas@3 (ISC)',0.002);
write('docs/data/borders-counties.json',countyLines,'US Census 1:10M via us-atlas@3 (ISC)',0.002);

// ── World countries, minus anything the US layer already draws ──
const wt=JSON.parse(fs.readFileSync(WORLD+'/countries-50m.json'));
const warcs=decodeArcs(wt);
const wG=wt.objects.countries.geometries;
const wUse=arcUse(wG.map((g,i)=>[g,g.id||('x'+i)]));
const US_ID='840';
const worldLines=[...wUse].filter(([a,s])=>!s.has(US_ID)).map(([a,s])=>[s.size>1?'b':'c',warcs[a]]);
write('docs/data/borders-world.json',worldLines,'Natural Earth 1:50M via world-atlas@2 (ISC)',0.01);
