// StormTracker — precipitation type: rain, snow, a mix, or freezing rain (v8.25)
//
// Until v8.25 every radar echo was "rain". At a lodge in north Georgia on
// Dec 17 2026 it was snowing while the app said "Rain nearby": the airport
// 11 mi away (KAJR) was reporting -SN, the measured air was 34°F with a 29°F
// dew point (wet-bulb about 32°F), yet Pirate Weather's precipType said "rain".
//
// Order of evidence, most direct first:
//   1. a nearby station's present-weather report (METAR codes or the NWS text):
//      SN / snow / flurries -> snow, RASN / "rain and snow" / PL / sleet -> mix,
//      FZRA / FZDZ / freezing rain -> freezing rain, RA / DZ / showers -> rain.
//      Only reports up to 75 minutes old.
//   2. the wet-bulb temperature of the measured air (Stull 2011 formula):
//      <= 0 °C -> snow, <= 1 °C -> mix, otherwise rain.
//      Surface studies put the 50/50 rain-snow point near a 1 °C wet-bulb
//      (e.g. Ding et al. 2014, J. Hydrology; Sims & Liu 2015, J.
//      Hydrometeorology). The 0 / 1 °C band edges are APP TUNING from the Dec 17
//      reports: snow at KAJR (wet-bulb -0.4 °C), rain at KGVL (+0.1 °C) — and
//      KTOC reported both rain (-1.5) and snow (-1.1) within 20 minutes, which
//      is why a station's own report always comes first.
//   3. the weather model's code for now / the next hour (snow 71-77, 85-86;
//      freezing 56, 57, 66, 67).
// Pirate Weather's precipType is NOT used: it is a model guess, and it was
// the one source that got Dec 17 wrong.
(function(){
  const PT_OBS_MAX_AGE_MIN=75;
  const PT_WB_SNOW_C=0.0, PT_WB_MIX_C=1.0, PT_WARM_C=6;

  // Stull (2011, J. Appl. Meteor. Climatol.) wet-bulb from T (°C) and RH (%)
  function wetBulbC(tC,rh){
    if(!Number.isFinite(tC)||!Number.isFinite(rh))return null;
    rh=Math.max(1,Math.min(100,rh));
    return tC*Math.atan(0.151977*Math.sqrt(rh+8.313659))+Math.atan(tC+rh)-Math.atan(rh-1.676331)
      +0.00391838*Math.pow(rh,1.5)*Math.atan(0.023101*rh)-4.686035;
  }
  function rhFromDew(tC,dC){
    if(!Number.isFinite(tC)||!Number.isFinite(dC))return null;
    return 100*Math.exp(17.625*dC/(243.04+dC))/Math.exp(17.625*tC/(243.04+tC));
  }
  // a station's present weather -> kind (null when it reports no precipitation)
  function kindFromWx(wx){
    const s=String(wx||'');if(!s.trim())return null;
    const up=s.toUpperCase(),lo=s.toLowerCase();
    const code=t=>new RegExp('(^|[\\s,])[-+]?(VC)?(SH|TS|BL|DR)?[A-Z]*'+t,'').test(up);
    if(/FZRA|FZDZ/.test(up)||/freezing (rain|drizzle)/.test(lo))return 'ice';
    if(/RASN|SNRA|DZSN|SNDZ/.test(up)||/rain and snow|snow and rain|rain\/snow|wintry mix|mixed/.test(lo))return 'mix';
    if(code('PL')||code('GS')||/sleet|ice pellets/.test(lo))return 'mix';
    if(code('SN')||code('SG')||/snow|flurr/.test(lo))return 'snow';
    if(code('RA')||code('DZ')||/rain|drizzle|shower/.test(lo))return 'rain';
    return null;
  }
  function kindFromCode(c){
    c=Number(c);if(!Number.isFinite(c))return null;
    if((c>=71&&c<=77)||c===85||c===86)return 'snow';
    if(c===56||c===57||c===66||c===67)return 'ice';
    if((c>=51&&c<=55)||(c>=61&&c<=65)||(c>=80&&c<=82)||c>=95)return 'rain';
    return null;
  }
  // v8.58: an airport's snow report in warm air is a faulty sensor. KAJR
  // (the airport nearest the lodge) coded snow in 81 of its 916 precipitation reports
  // at 8 °C (46 °F) or warmer over the 2022-25 winters; GVL, TOC, AND, AHN, GSP and
  // AVL together: 0 of 3,322.
  const PT_FALSE_SNOW_C=8;
  function wxCredible(wx,tC){return !(kindFromWx(wx)==='snow'&&tC!=null&&Number.isFinite(Number(tC))&&Number(tC)>=PT_FALSE_SNOW_C)}
  // v8.58: sleet or wet snow can reach the ground with the air in the low 40s °F
  // when the freezing level is close overhead (lodge, Dec 24 2026: 43 °F, wet-bulb
  // 38 °F, freezing level falling from ~2,700 to ~1,600 ft up within the hour, so the
  // next hour counts too). Airports nearly always report plain rain in such air
  // (automated ones cannot report sleet), so the wording stays "rain" and this only
  // adds a note that it can mix in.
  // The three limits are APP TUNING.
  const PT_HINT_WB_C=4,PT_HINT_AGL_M=600,PT_HINT_AHEAD_MIN=120;
  function mixHint(){
    try{
      const S_=typeof S!=='undefined'?S:{},wd=S_._lastWeatherData||{},c=wd.current||{},rc=S_._rainClockData;
      const due=rc&&rc.ready&&!rc.stale&&(rc.rainingNow||(rc.windows||[]).some(w=>w.startMin<=PT_HINT_AHEAD_MIN&&w.endMin>=0));
      if(!due||precipKindNow().kind!=='rain')return '';
      const t=c.temperature_2m==null?NaN:Number(c.temperature_2m),dew=c._directDewC!=null?Number(c._directDewC):(c.dew_point_2m!=null?Number(c.dew_point_2m):NaN);
      const rh=Number.isFinite(dew)?rhFromDew(t,dew):(c.relative_humidity_2m==null?NaN:Number(c.relative_humidity_2m)),wb=wetBulbC(t,rh);
      if(wb==null||wb>PT_HINT_WB_C)return '';
      const h=S_._hourlyData,el=wd.elevation==null?NaN:Number(wd.elevation);
      if(!h||!Array.isArray(h.time)||!Array.isArray(h.freezing_level_height)||!Number.isFinite(el))return '';
      let bi=-1,bd=3600001;h.time.forEach((x,i)=>{const d=Math.abs(new Date(x).getTime()-Date.now());if(d<bd){bd=d;bi=i}});
      const agl=i=>{const f=i>=0?h.freezing_level_height[i]:null;return f==null||!Number.isFinite(Number(f))?null:Number(f)-el};
      const a0=agl(bi),a1=agl(bi>=0?bi+1:-1),now=a0!=null&&a0<=PT_HINT_AGL_M,m=now?a0:a1;
      if(m==null||m>PT_HINT_AGL_M)return '';
      const ft=Math.round(m*3.281/100)*100,hgt=typeof fmtAlt==='function'?fmtAlt(ft):ft.toLocaleString('en-US')+' ft';
      const where=ft<200?(now?'is at about ground level':'is dropping to about ground level within the hour')
        :now?'is only about '+hgt+' above you':'is dropping to about '+hgt+' above you within the hour';
      return '❄️ Sleet or wet snow could mix in: the freezing level '+where+'.';
    }catch(e){return ''}
  }
  // The type of precipitation falling now near the user.
  function precipKindNow(){
    const S_=typeof S!=='undefined'?S:{};
    // 1. station present weather
    const obs=Array.isArray(S_._ptypeObs)?S_._ptypeObs:[];
    const fresh=obs.filter(o=>o&&o.wx&&!(o.ageMin>PT_OBS_MAX_AGE_MIN)).map(o=>({...o,kind:kindFromWx(o.wx)})).filter(o=>o.kind)
      .sort((a,b)=>(a.ageMin??99)-(b.ageMin??99));
    const c=(S_._lastWeatherData&&S_._lastWeatherData.current)||{};
    const _t=Number(c.temperature_2m),_d=c._directDewC!=null?Number(c._directDewC):(c.dew_point_2m!=null?Number(c.dew_point_2m):null);
    const _wb=Number.isFinite(_t)?wetBulbC(_t,_d!=null&&Number.isFinite(_d)?rhFromDew(_t,_d):Number(c.relative_humidity_2m)):null;
    if(fresh.length){
      const f=fresh[0];
      // Automated sensors (ASOS "AUTO") often call light snow drizzle or rain
      // near freezing: on Dec 17 KAJR went -SN -> -DZ at a -0.4 °C wet-bulb and
      // KTOC -RA -> -SN in 20 min. Plain rain/drizzle with the wet-bulb at or
      // below freezing is reported as a mix, not trusted as rain.
      if(f.kind==='rain'&&_wb!=null&&_wb<=PT_WB_SNOW_C)return{kind:'mix',why:f.src+' reports '+f.wx+' but the wet-bulb is '+_wb.toFixed(1)+' °C',source:'station'};
      return{kind:f.kind,why:f.src+' reports '+f.wx,source:'station'};
    }
    // 2. wet-bulb from the measured air
    const t=Number(c.temperature_2m);
    const dew=c._directDewC!=null?Number(c._directDewC):(c.dew_point_2m!=null?Number(c.dew_point_2m):null);
    const rh=dew!=null&&Number.isFinite(dew)?rhFromDew(t,dew):Number(c.relative_humidity_2m);
    if(Number.isFinite(t)){
      if(t>=PT_WARM_C)return{kind:'rain',why:'air above '+PT_WARM_C+' °C',source:'temperature'};
      const wb=wetBulbC(t,rh);
      if(wb!=null){
        const k=wb<=PT_WB_SNOW_C?'snow':wb<=PT_WB_MIX_C?'mix':'rain';
        return{kind:k,why:'wet-bulb '+wb.toFixed(1)+' °C',source:'wet-bulb',wetBulbC:wb};
      }
    }
    // 3. model weather code
    const k=kindFromCode(c.weather_code);
    if(k)return{kind:k,why:'model weather code '+c.weather_code,source:'model'};
    return{kind:'rain',why:'default',source:'default'};
  }
  // Wording for each kind. "Rain Clock" is a feature name and is left alone.
  const PT_WORDS={
    snow:{rain:'snow',Rain:'Snow',RAIN:'SNOW',raining:'snowing',Raining:'Snowing',RAINING:'SNOWING',icon:'🌨'},
    mix:{rain:'rain/snow',Rain:'Rain/snow',RAIN:'RAIN/SNOW',raining:'mixed rain and snow falling',Raining:'Rain and snow falling',RAINING:'RAIN & SNOW',icon:'🌨'},
    ice:{rain:'freezing rain',Rain:'Freezing rain',RAIN:'FREEZING RAIN',raining:'freezing rain falling',Raining:'Freezing rain falling',RAINING:'FREEZING RAIN',icon:'🧊'}
  };
  function ptypeText(str,kind){
    const W=PT_WORDS[kind];if(!W||!str)return str;
    return String(str).replace(/\b(RAINING|Raining|raining|RAIN|Rain|rain)\b(?!\s*Clock|\s*clock|\s*CLOCK)/g,m=>W[m]||m).replace(/🌧️?|🌦️?/g,W.icon);
  }
  // Rewrite the visible TEXT under a container (never attributes, ids or classes).
  function ptypeApply(root,kind){
    if(!root||!PT_WORDS[kind])return;
    const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
    for(const n of nodes){const v=n.nodeValue;if(v&&/rain|🌧|🌦/i.test(v)){const r=ptypeText(v,kind);if(r!==v)n.nodeValue=r}}
  }
  // Snow is far weaker on radar than rain: with the NWS snow Z-S relation
  // Z = 75·S^2 (S = melted snowfall, mm/h), light snow of ~0.5 mm/h is ~13 dBZ
  // and 1 mm/h ~19 dBZ — under the 25 dBZ rain floor, so falling snow was
  // ignored (Dec 17: RainViewer painted snow over the lodge, the scan had no
  // zones there). When snow or a mix is falling or due, precipitation counts
  // from 15 dBZ. To keep cold clear nights' ground clutter out, it needs
  // evidence of precipitation: a station reporting it, or the model / Pirate
  // Weather expecting precipitation now. 15 dBZ is APP TUNING (~0.6 mm/h).
  const PT_SNOW_FLOOR_DBZ=15;
  function snowFloorDbz(){
    const k=precipKindNow();
    if(k.kind!=='snow'&&k.kind!=='mix')return null;
    if(k.source==='station')return PT_SNOW_FLOOR_DBZ;
    const S_=typeof S!=='undefined'?S:{};
    const c=(S_._lastWeatherData&&S_._lastWeatherData.current)||{};
    const pw=S_._pirate&&S_._pirate.data&&S_._pirate.data.currently;
    const modelPrecip=kindFromCode(c.weather_code)!=null||(pw&&Number(pw.precipIntensity)>=0.001);
    let soon=false;
    try{const h=S_._hourlyData;if(h&&Array.isArray(h.time)){const i=h.time.findIndex(t=>new Date(t).getTime()>Date.now()-3600000);
      for(let j=i;j>=0&&j<i+2&&j<h.time.length;j++)if(kindFromCode(h.weather_code&&h.weather_code[j])!=null)soon=true}}catch(e){}
    return modelPrecip||soon?PT_SNOW_FLOOR_DBZ:null;
  }
  const api={wetBulbC,rhFromDew,kindFromWx,kindFromCode,precipKindNow,ptypeText,ptypeApply,snowFloorDbz,wxCredible,mixHint,PT_SNOW_FLOOR_DBZ};
  if(typeof window!=='undefined')Object.assign(window,api);
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();
