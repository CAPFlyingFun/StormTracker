// Save the Storm Scope pressure grid every few hours (scheduled workflow) so
// the front finder can be tuned and checked against real frontal passages.
//   node tools/probe/collect-grid.cjs <outDir> "<name>:<lat>,<lon>;..."
// City-centre points only — never a home address (the data branch is public).
global.S={};
const fs=require('fs'),path=require('path');
const {fetchPressureGrid}=require('../../docs/js/fronts.js');
(async()=>{
  const out=process.argv[2],places=(process.argv[3]||'pensacola:30.4213,-87.2169').split(';').filter(Boolean);
  fs.mkdirSync(out,{recursive:true});
  const stamp=new Date().toISOString().slice(0,13).replace(/[-:T]/g,'');
  let ok=0;
  for(const p of places){
    const [name,ll]=p.split(':'),[lat,lon]=ll.split(',').map(Number);
    try{
      const g=await fetchPressureGrid(lat,lon),o={};
      for(const k in g)o[k]=Array.isArray(g[k])&&g[k][0]&&g[k][0].length?g[k].map(a=>Array.from(a,v=>Math.round(v*10)/10)):g[k];
      const f=path.join(out,`${name}-${stamp}Z.json`);fs.writeFileSync(f,JSON.stringify(o));
      console.log('saved',f,(fs.statSync(f).size/1024).toFixed(0)+' KB');ok++;
    }catch(e){console.log('FAILED',name,e.message)}
  }
  if(!ok)process.exit(1);
})();
