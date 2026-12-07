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

test('primary and extended sectors do not double count pixels or failed coverage',()=>{
 const grid={tiles:4,g:[50,40,35,60,0]};
 const m=ctx._fmWatchMetrics(grid,new Uint8Array([1,2,2,0,1]));
 assert.equal(m.primary.peak,50);assert.equal(m.primary.area30,1);
 assert.equal(m.extended.peak,40);assert.equal(m.extended.area30,2);
 assert.equal(ctx._fmWatchMetrics({...grid,tiles:3},new Uint8Array(5)),null);
});
test('watch sector wraps around north and limits radius to valid mosaic',()=>{
 const g=ctx._fmWatchMasks(512,512,7,63,63,0,0,0,200);
 assert.ok(g.radius>10&&g.radius<=200);
 assert.equal(g.mask[200*512+256],1);
 assert.equal(g.mask[312*512+256],0);
 assert.equal(g.mask[200*512+320],2);
});

test('history geometry expands coverage for configured scan radius',()=>{
 const small=ctx._fmHistoryGeometry(30.4,-87.2,80);
 const large=ctx._fmHistoryGeometry(30.4,-87.2,200);
 assert.ok(small.covered>=80);
 assert.ok(large.covered>=200);
 assert.ok(large.z<=small.z);
 assert.equal(large.T,2);
});
