import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const weather = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');

function presentationContext(overrides = {}) {
  const start = weather.indexOf('function _scopeGroup(');
  const end = weather.indexOf('function _scopeStatusStrip(', start);
  assert.ok(start >= 0 && end > start);
  const context = vm.createContext({
    S: { radarSource: 'nexrad', _radarAgeMs: 120000, scanRadius: 80, _scanStep: 2, radarMetric: false },
    getStormLifecycleOverview: () => ({
      summary: {
        status: 'insufficient_data',
        scanCount: 1,
        spanMs: 0,
        reason: 'Need three comparable radar scans.',
        confidence: 'not rated',
        radarSource: 'nexrad',
        radarAgeMs: 120000,
      },
      airflow: null,
    }),
    _scopeEscapeHtml: value => String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[ch]),
    getRainFloorDbz: () => 25,
    radarSrcLabel: source => source === 'nexrad' ? 'NEXRAD' : source,
    _frontModelData: () => null,
    _frontModelProvenance: () => '',
    _frontEstimateUpdateNote: () => '',
    _sonarCfg: {},
    _dirWithDegrees: (deg, dir) => (dir || 'ENE')+' ('+deg+'°)',
    _passDistance: value => value+' mi',
    ...overrides,
  });
  vm.runInContext(weather.slice(start, end), context);
  return context;
}

test('Radar Sonar hides unrated lifecycle progress and retains diagnostics', () => {
  const context = presentationContext();
  const brief = context._scopeLifecycleGroup();
  const technical = context._scopeTechnicalAnalysis(null, null, '');
  assert.equal(brief, '');
  assert.match(technical, /<details class="sonar-technical">/);
  assert.doesNotMatch(technical, /<details[^>]*\sopen/);
  assert.match(technical, /1 comparable radar observation over 0 min/);
  assert.match(technical, /Need three comparable radar scans/);
  assert.match(technical, /NEXRAD.*rain threshold ≥25 dBZ/);
  assert.match(technical, /Confidence: not rated/);
});

test('Not rated distinguishes stale, incomplete and conflicting evidence', () => {
  for (const [reason, expected] of [
    ['The latest radar observation is stale.', /fresh radar scan/],
    ['Radar observations are too close together.', /scans farther apart/],
    ['No observed lightning feed is available.', /lightning confirmation/],
    ['Radar and observed lightning trends do not agree.', /Radar and lightning trends differ/],
    ['Radar intensity or echo-footprint samples are missing.', /samples are incomplete/],
  ]) {
    const context = presentationContext({
      getStormLifecycleOverview: () => ({ summary: { status: 'insufficient_data', reason } }),
    });
    assert.equal(context._scopeLifecycleGroup(), '');
    assert.ok(context._scopeTechnicalAnalysis(null,null,'').includes(reason));
  }
});

test('Storm development text escapes provider content', () => {
  const context = presentationContext({
    getStormLifecycleOverview: () => ({ summary: { status: 'steady', label: '<script>bad()</script>' } }),
  });
  assert.doesNotMatch(context._scopeLifecycleGroup(), /<script>/);
  assert.match(context._scopeLifecycleGroup(), /&lt;script&gt;/);
});

test('Rain-band outlook preserves separate echo-path and connected-band times', () => {
  const context = presentationContext({ fmtClock: date => date.toISOString().slice(11, 16) });
  const la = { arrival: { etaMin: 1 }, minDbz: 20 };
  const fe = { isLine: true, etaMin: 40, minDbz: 30 };
  const output = context._scopeBriefRainBand(la, fe);
  assert.match(output, /Echo path around now; Connected band edge around/);
  assert.match(output, /Separate from the tracked-cell rain window/);
  assert.match(output, /do not confirm a connected band/);
  assert.equal(context._scopeBriefRainBand(null, null), '');
});

test('Main summary retains stale and unavailable radar warnings', () => {
  for (const [data, expected] of [
    [{ ready: true, stale: true }, /Radar data is stale/],
    [{ ready: true, motionUnknown: true }, /Storm motion is unknown/],
    [{ ready: true, radarReady: false }, /Radar data is unavailable/],
    [{ ready: true, forecast: true, forecastReady: false }, /Hourly rain forecast is unavailable/],
  ]) {
    const context = presentationContext({ S: { _rainClockData: data } });
    assert.match(context._scopeBriefUncertainty(), expected);
  }
});

test('Cold-front presentation keeps model timing and dew-point change, without filling missing values', () => {
  const context = presentationContext({
    _frontModelData: () => ({ _ageMs: 4 * 3600000 }),
    frontPassages: () => ({ events: [{ type: 'cold', t: Date.now() + 3600000, dTdF: -15, windTo: 251, windAfterMph: 7 }] }),
    _frontWhen: () => 'Monday at 05:30',
    _dirWithDegrees: () => 'WSW (251°)',
  });
  const output = context._scopeBriefOutlook();
  assert.match(output, /Cold front expected/);
  assert.match(output, /reaches you Monday at 05:30/);
  assert.match(output, /dew points drop about 15°F/i);
  assert.match(output, /forecast data 4 hours old/);
  context.frontPassages = () => ({ events: [], horizonH: null });
  assert.doesNotMatch(context._scopeBriefOutlook(), /NaN|undefined|null-day/);
});

test('Responsive layout responds to card width and preserves live canvas markup', () => {
  const css = fs.readFileSync(new URL('../css/style.css', import.meta.url), 'utf8');
  assert.match(css, /#mini-sonar-card\{container-type:inline-size\}/);
  assert.match(css, /@container \(min-width:640px\)/);
  assert.match(weather, /<canvas id="mini-sonar-canvas" onclick="_scopeTap\(event\)"/);
  assert.match(weather, /const expanded=!!\(disclosure&&disclosure.open\)/);
  assert.match(weather, /if\(updated\)updated.open=expanded/);
});

test('Forecast availability is separate from forecast rain and radar arrivals', () => {
  for (const [data, expected, absent] of [
    [{ ready: true, forecastReady: false, fcReady: false, windows: [{startMin: 10, endMin: 20}] }, /UNAVAILABLE/, /NO RAIN/],
    [{ ready: true, forecastReady: true, forecastPartial: true, fcReady: true, missingForecastHours: 3 }, /PARTIAL/, /NO RAIN/],
    [{ ready: true, forecastReady: true, forecastPartial: true, fcReady: false }, /PARTIAL/, /NO RAIN/],
    [{ ready: true, forecastReady: true, forecastPartial: false, fcReady: false }, /NO RAIN IN AVAILABLE HOURS/, /UNAVAILABLE|PARTIAL/],
    [{ ready: false }, /^$/, /NO RAIN/],
  ]) {
    const context = presentationContext({ S: { _rainClockData: data } });
    const snapshot=JSON.stringify(context.S);
    assert.match(context._scopeForecastState().label, expected);
    assert.doesNotMatch(context._scopeForecastState().label, absent);
    assert.equal(JSON.stringify(context.S), snapshot, 'Presentation must not mutate weather data');
  }
  const context=presentationContext({S:{_rainClockData:{ready:true,forecastReady:true,fcReady:true,fcFirstMin:3}}});
  assert.match(context._scopeBriefForecast(), /rain this hour.*separate from radar arrivals/);
});

test('The actual legend uses availability instead of treating a missing forecast as dry weather', () => {
  const context=presentationContext({S:{_rainClockData:{ready:true,forecastReady:false,fcReady:false}}});
  const start=weather.indexOf('function _scopeLegend(){');
  const end=weather.indexOf('// long ETA',start);
  vm.runInContext(weather.slice(start,end),context);
  assert.match(context._scopeLegend(), /FORECAST · UNAVAILABLE/);
  assert.doesNotMatch(context._scopeLegend(), /NONE IN|NO RAIN/);
  context.S._rainClockData={ready:true,forecastReady:true,forecastPartial:true,fcReady:true};
  assert.match(context._scopeLegend(), /FORECAST · PARTIAL/);
});

test('Compact guidance retains the original steering explanation and independent line motion', () => {
  const context=presentationContext({
    watchDirHint: () => ({text:'Watch WSW (249°); cells steer ENE (69°) at 45 mph.'}),
    getSteeringMv: () => ({direction:69,speed:45}),
    lineMotionBest: () => ({direction:74,speed:38,source:'radar'}),
  });
  const output=context._scopeBriefWatch({pass:{distanceMi:73,bearing:180,dir:'S'}},null);
  assert.match(output, /Watch WSW \(249°\).*45 mph/);
  assert.match(output, /Radar-measured echo field motion.*74°.*38 mph/);
  assert.doesNotMatch(output, /radar radar|measured radar echo/);
  assert.doesNotMatch(output, /closest pass: 73 mi S/);
  context.lineMotionBest=()=>({direction:74,speed:38,source:'corfidi'});
  assert.match(context._scopeBriefWatch(null,null), /Estimated echo field motion/);
  context.watchDirHint=()=>null;
  context.lineMotionBest=()=>null;
  assert.equal(context._scopeBriefWatch(null,null),'');
});

test('Previously computed recent fronts remain model estimates, not observed passage claims', () => {
  const context=presentationContext({
    _frontModelData:()=>({}),
    frontPassages:()=>({events:[{type:'cold',t:Date.now()-3600000,dTdF:-15}],horizonH:30}),
    _frontWhen:()=> 'today at 05:30',
  });
  const output=context._scopeBriefOutlook();
  assert.match(output,/Earlier model estimate: cold-front passage today at 05:30/);
  assert.match(output,/Passage is not confirmed/);
  assert.doesNotMatch(output,/No additional frontal passage|No cold-front/);
  assert.doesNotMatch(output,/Dew points dropped|observed passage/);
});

test('A previous displayed estimate survives the future-only event list without crossing locations', () => {
  const previous={location:'30.000,-87.000',eventAt:Date.now()-3600000,recordedAt:Date.now()-7200000};
  const context=presentationContext({
    S:{lat:30,lon:-87},
    _frontModelData:()=>({}),
    frontPassages:()=>({events:[],horizonH:30}),
    _frontWhen:()=> 'today at 05:30',
    localStorage:{getItem:()=>JSON.stringify(previous)},
  });
  assert.match(context._scopeBriefOutlook(),/Earlier model estimate: frontal passage/);
  context.S.lat=31;
  assert.doesNotMatch(context._scopeBriefOutlook(),/Earlier model estimate/);
  context.S.lat=30;
  previous.eventAt=Date.now()-7*3600000;
  assert.doesNotMatch(context._scopeBriefOutlook(),/Earlier model estimate/);
});

test('No-arrival summaries say what is next once, keep warnings, and move method notes to Technical Analysis', () => {
  const context=presentationContext({
    S:{_rainClockData:{ready:true,forecastReady:false}},
    watchDirHint:()=>({text:'Watch WSW (249°).',fromDeg:249,from:'WSW'}),
    lineMotionBest:()=>({direction:74,speed:38,source:'radar'}),
    _lineArrivalTxt:()=> 'The echo field passes 73 mi S using radar-measured motion.',
  });
  const start=weather.indexOf('function _scopeBriefDist(');
  const end=weather.indexOf('function _syncStormScope(',start);
  vm.runInContext(weather.slice(start,end),context);
  const output=context._scopeWatchLine(null,null);
  const summary=output.split('<details')[0];
  assert.match(summary,/<strong>Next<\/strong>.*Nothing is tracked toward you/);
  assert.match(summary,/Data limitations.*Hourly rain forecast is unavailable/);
  assert.doesNotMatch(summary,/<strong>Rain forecast<\/strong>|Watch directions|Extended watch area|Regional radar trend|Rain-band outlook/);
  assert.match(output,/Rain-band motion and geometry.*73 mi S/);
  assert.doesNotMatch(output,/<details[^>]*\sopen/);
});

test('Front sections are dynamic, with no permanent cold-front or empty outlook panel', () => {
  const context=presentationContext({
    _frontModelData:()=>({}),
    frontPassages:()=>({events:[],horizonH:30}),
    _frontWhen:()=> 'today at 10:30',
  });
  assert.equal(context._scopeBriefOutlook(),'');
  context._frontModelData=()=>null;
  assert.equal(context._scopeBriefOutlook(),'');
  context._frontModelData=()=>({});
  context.frontPassages=()=>({events:[{type:'warm',t:Date.now()+3600000}],horizonH:30});
  assert.match(context._scopeBriefOutlook(),/Warm front expected/);
  assert.match(context._scopeBriefOutlook(),/reaches you today at 10:30/);
  assert.doesNotMatch(context._scopeBriefOutlook(),/at your location/);
  assert.doesNotMatch(context._scopeBriefOutlook(),/Cold front|No cold/);
  context.frontPassages=()=>({events:[{type:'weak',t:Date.now()+3600000}],horizonH:30});
  assert.match(context._scopeBriefOutlook(),/<strong>Wind shift<\/strong>/);
  assert.doesNotMatch(context._scopeBriefOutlook(),/<strong>Cold/);
  context.frontPassages=()=>({events:[
    {type:'warm',t:Date.now()+3600000},
    {type:'cold',t:Date.now()+7200000},
  ],horizonH:30});
  // v7.97: a warm-then-cold sequence names both, so it does not look like flip-flopping
  assert.match(context._scopeBriefOutlook(),/<strong>Warm front, then cold front<\/strong>/);
  assert.match(context._scopeBriefOutlook(),/Then a cold front today at 10:30\./);
});

test('Quiet valid data does not create fixed placeholders or generic warning panels', () => {
  const context=presentationContext({
    S:{_rainClockData:{ready:true,radarReady:true,forecastReady:true,fcReady:false,windows:[]}},
    getStormLifecycleOverview:()=>null,
  });
  assert.equal(context._scopeBriefForecast(),'');
  assert.equal(context._scopeBriefUncertainty(),'');
  assert.equal(context._scopeLifecycleGroup(),'');
  assert.match(context._scopeForecastState().label,/NO RAIN IN AVAILABLE HOURS/);
  context.S._rainClockData.forecastPartial=true;
  assert.match(context._scopeBriefUncertainty(),/Data limitations.*incomplete/);
  assert.equal(context._scopeBriefForecast(),'');
  context.S._rainClockData.fcReady=true;
  assert.match(context._scopeBriefForecast(),/Rain forecast.*incomplete/);
});

 test('Timing notes render nonbreaking spaces as readable text', () => {
  const context=presentationContext();
  const output=context._scopeTechnicalAnalysis(null,null,'Arrival times shifted ~1&nbsp;min earlier');
  assert.match(output,/~1 min earlier/);
  assert.doesNotMatch(output,/&amp;nbsp;/);
});

test('Only rated lifecycle results appear in the main summary',()=>{
  for(const status of ['developing','intensifying','steady','weakening','dissipating','regenerating']){
    const context=presentationContext({getStormLifecycleOverview:()=>({summary:{status,label:status,confidence:'moderate evidence'}})});
    assert.match(context._scopeLifecycleGroup(),/Storm development/);
  }
  for(const status of ['insufficient_data','unavailable','unknown']){
    const context=presentationContext({getStormLifecycleOverview:()=>({summary:{status,label:status,confidence:'not rated'}})});
    assert.equal(context._scopeLifecycleGroup(),'');
  }
});

test('Live watch sector detects rain beyond historical mosaic radius',()=>{
 const context=presentationContext({haversine:(a,b,c,d)=>Math.abs(c),bearingDeg:(a,b,c,d)=>d});
 const result=context._scopeWatchLivePoints([{lat:164,lng:176,dbz:35},{lat:40,lng:246,dbz:20},{lat:210,lng:245,dbz:50}],0,0,246,200);
 assert.equal(result.extended.mi,164);
 assert.equal(result.primary.mi,40);
});

test('Primary watch and motion guidance share a single section',()=>{
 const now=Date.now();
 const context=presentationContext({
   S:{lat:30,lon:-87,scanRadius:200,_locReqId:1,_rainClockData:{radarReady:true},_lastRadarCoverage:{lat:30,lon:-87,at:now,total:4,failed:0},_rawScanPts:[],_regionalRadarHistory:{key:'1|30|-87',requestedRadius:200,watch:{dir:246,radius:200,primary:{validAt:now,rows:[{peak:0}]}}}},
   watchDirHint:()=>({fromDeg:246,from:'WSW',text:'Watch WSW'}),
   getSteeringMv:()=>({direction:66,speed:42}),
   lineMotionBest:()=>({direction:78,speed:25,source:'radar'})
 });
 const output=context._scopeWatchHistoryGroup(null,{isLine:true});
 assert.equal((output.match(/Watch directions/g)||[]).length,1);
 assert.match(output,/Primary · WSW/);
 assert.match(output,/No rain detected within 200 mi/);
 assert.match(output,/Watch this direction/);
 assert.match(output,/Radar-measured connected band motion/);
 assert.doesNotMatch(output,/Where to watch|History: no echoes/);
 assert.match(output,/Extended watch area/);
});
