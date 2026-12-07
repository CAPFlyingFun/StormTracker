import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../js/motion.js',import.meta.url),'utf8');
const ctx=vm.createContext({console,Date,Map,Number,Math,setTimeout});
vm.runInContext(source,ctx);
const now=Date.UTC(2026,11,7,14,0);
const t=now/1000;
test('observed history excludes forecasts, future frames and duplicates',()=>{
 const frames=[{time:t-600,path:'/past/a'},{time:t-600,path:'/past/a2'},{time:t,path:'/past/b'},{time:t-1200,path:'/nowcast/c'},{time:t+600,path:'/past/d'},{time:t-7200,path:'/past/e'}];
 assert.equal(ctx._fmObservedHistory(frames,now).length,2);
});
test('partial mosaics are not intensity evidence',()=>{
 assert.equal(ctx._fmRegionalMetrics({tiles:3,g:[40,50]}),null);
 assert.equal(ctx._fmRegionalMetrics({tiles:4,g:[0,30,40,50]}).area30,3);
});
test('regional trends require enough recent comparable frames',()=>{
 const rows=[{time:t-1800,peak:30,area30:10},{time:t-900,peak:35,area30:15},{time:t,peak:40,area30:20}];
 assert.equal(ctx._fmRegionalTrend(rows,now).label,'Increasing radar intensity and coverage');
 assert.equal(ctx._fmRegionalTrend(rows.slice(1),now),null);
 assert.equal(ctx._fmRegionalTrend(rows,now+26*60000),null);
});
