// =====================================================
// StormTracker — radar-shared.js
// Phase 1 consolidation: the ONE pure, framework-free module that both the
// browser app (docs/js/*) and the Node scanner (scanner/detect.js) derive from,
// so radar pixel→dBZ decoding, the master reflectivity palette, geo math and
// tile math are defined exactly once.
//
// Loads FIRST in index.html (before core.js) as a plain global-scope <script
// defer> — every symbol below becomes a global the rest of docs/js can use by
// name. It ALSO exports the same symbols for CommonJS (Node) via the guarded
// module.exports at the bottom, WITHOUT breaking its validity as a browser
// script. Do NOT add DOM / localStorage / window access here: this file must
// stay pure so it runs identically in the browser and under Node.
// =====================================================

// ---------------------------------------------------------------------------
// Geo math (miles). haversine returns great-circle distance in MILES (R=3959);
// bearingDeg returns initial bearing 0–360°; degToDir maps a heading to a
// 16-point compass abbreviation.
// ---------------------------------------------------------------------------
function haversine(lat1,lon1,lat2,lon2){const R=3959,dLat=(lat2-lat1)*Math.PI/180,dLon=(lon2-lon1)*Math.PI/180;const a=Math.sin(dLat/2)**2+Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;return R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a))}
function bearingDeg(lat1,lon1,lat2,lon2){const dLon=(lon2-lon1)*Math.PI/180;const y=Math.sin(dLon)*Math.cos(lat2*Math.PI/180);const x=Math.cos(lat1*Math.PI/180)*Math.sin(lat2*Math.PI/180)-Math.sin(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.cos(dLon);return((Math.atan2(y,x)*180/Math.PI)+360)%360}
function degToDir(d){const dirs=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];return dirs[Math.round(d/22.5)%16]}

// ---------------------------------------------------------------------------
// Watch-direction hint. Given a steering movement {direction, speed} (heading
// storms travel TOWARD, degrees / mph), the side to WATCH is the reciprocal —
// the direction new development would arrive FROM. Shared so the in-app copy
// (Rain Clock, System Briefing) and the push scanner say the same thing.
// Returns null when steering is missing or too weak to trust (same 2 mph floor
// every other steering consumer uses).
// ---------------------------------------------------------------------------
function watchDirHint(mv){
  if(!mv||!(mv.speed>=2)||mv.direction==null)return null;
  const fromDeg=(mv.direction+180)%360;
  const from=degToDir(fromDeg);
  const toward=degToDir(mv.direction);
  const fromLabel=`${from} (${Math.round(fromDeg)%360}\u00B0)`;
  const towardLabel=`${toward} (${Math.round(mv.direction)%360}\u00B0)`;
  const spd=Math.round(mv.speed);
  return {
    fromDeg, from, toward, speed:spd,
    text:`Keep an eye to the ${fromLabel} — storms are steering ${towardLabel} @ ${spd} mph, so that's the side new development would arrive from.`,
    short:`\uD83D\uDC40 Watch the ${fromLabel} — storms track ${towardLabel} @ ${spd} mph`
  };
}

// ---------------------------------------------------------------------------
// Web-Mercator tile math (Slippy map). lon/lat → integer tile X/Y at zoom z.
// ---------------------------------------------------------------------------
function lonToTileX(lon,z){return Math.floor((lon+180)/360*Math.pow(2,z))}
function latToTileY(lat,z){const r=lat*Math.PI/180;return Math.floor((1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*Math.pow(2,z))}

// Master radar reflectivity palette — drives radar tiles, sonar, storm cells,
// 3D view, legend and AI [!dbz] tags. Stepped in 5 dBZ increments. Within each
// color family it goes light→deep (so deeper = stronger); the hue only shifts at
// a band boundary: blue (≤20) → green → yellow → orange → red → magenta → pink
// (extreme). Colors are kept vivid (never near-black) because radar tiles draw at
// low opacity and very dark shades turn muddy/gray on the map.
const DBZ_SCALE=[
  {min:0,  color:'#004488',label:'Below threshold',         cls:'trace',    opacity:0.10},
  {min:5,  color:'#A8E5FF',label:'Sprinkles',               cls:'sprinkles',opacity:0.12},
  {min:15, color:'#7FC4FF',label:'Drizzle',                 cls:'drizzle',  opacity:0.16},
  {min:20, color:'#2E7BF0',label:'Light rain',              cls:'light',    opacity:0.22},
  {min:25, color:'#7BF06B',label:'Light–moderate rain',     cls:'light2',   opacity:0.26},
  {min:30, color:'#28D028',label:'Moderate rain',           cls:'moderate', opacity:0.30},
  {min:35, color:'#15A523',label:'Moderate–heavy rain',     cls:'moderate2',opacity:0.35},
  {min:40, color:'#FCE300',label:'Heavy rain',              cls:'heavy',    opacity:0.40},
  {min:45, color:'#FF9D00',label:'Very heavy rain',         cls:'intense',  opacity:0.46},
  {min:50, color:'#FF3B23',label:'Intense',                 cls:'mod-severe',opacity:0.52},
  {min:55, color:'#D11226',label:'Severe',                  cls:'severe',   opacity:0.56},
  {min:60, color:'#E81DE8',label:'Severe, hail possible',   cls:'severe2',  opacity:0.59},
  {min:65, color:'#FF8FE0',label:'Extreme, hail likely',    cls:'extreme',  opacity:0.62}
];

// ---------------------------------------------------------------------------
// Pixel → dBZ converters. pixelToDbz is a generic HSV-hue fallback; nexradToDbz
// / rvToDbz decode the two radar tile sources (IEM NEXRAD N0Q and RainViewer's
// Universal Blue scheme) to true reflectivity on the same dBZ scale.
// ---------------------------------------------------------------------------
function pixelToDbz(r,g,b,a){
  if(a<30)return 0;
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;
  if(d===0||d/mx<0.15)return 0;
  let h;
  if(mx===r)h=60*((g-b)/d%6);
  else if(mx===g)h=60*((b-r)/d+2);
  else h=60*((r-g)/d+4);
  if(h<0)h+=360;
  if(h>=170&&h<=250)return 15;
  if(h>=80&&h<170)return 25;
  if(h>=40&&h<80)return 35;
  if(h>=20&&h<40)return 45;
  if(h<20||h>=340)return 55;
  if(h>=250&&h<340)return 70;
  return 0;
}
const NEXRAD_PAL=[
  {dbz:5,r:100,g:210,b:230},{dbz:5,r:136,g:221,b:238},
  {dbz:10,r:54,g:186,b:229},{dbz:10,r:0,g:100,b:150},
  {dbz:15,r:0,g:160,b:230},{dbz:15,r:0,g:136,b:191},
  {dbz:15,r:0,g:145,b:202},{dbz:15,r:0,g:163,b:224},
  {dbz:20,r:0,g:127,b:180},{dbz:20,r:0,g:112,b:163},
  {dbz:20,r:0,g:215,b:130},{dbz:20,r:0,g:145,b:65},
  {dbz:25,r:0,g:78,b:120},{dbz:25,r:0,g:74,b:112},
  {dbz:25,r:0,g:81,b:128},{dbz:25,r:0,g:85,b:136},
  {dbz:25,r:0,g:110,b:33},{dbz:30,r:0,g:75,b:0},
  {dbz:35,r:255,g:255,b:33},{dbz:35,r:255,g:238,b:0},
  {dbz:42,r:255,g:115,b:0},
  {dbz:45,r:255,g:0,b:0},{dbz:55,r:150,g:0,b:0},
  {dbz:55,r:175,g:0,b:150},
  {dbz:60,r:230,g:100,b:230}
];
// v8.52: the exact NEXRAD (IEM N0Q) shades, 0.5 dBZ apart. The short list above
// had gaps: yellow-green (35-40 dBZ) and white/pink (60+) read as no rain at all,
// gold as 35, orange as 42, red as 45 (owner, Dec 23: "I see yellow, but it's not
// registering as yellow"). Values checked against IEM's 5-dBZ map of the same
// minute: the area above each of 25/30/35/40/45/50/55 agrees within one shade.
// [strength of the first shade, then shades getting weaker by 0.5]
const NEXRAD_RAMP=[
  [54.5,'177,0,0 184,0,0 191,0,0 198,0,0 205,0,0 213,0,0 227,0,0 234,0,0 241,0,0 248,0,0 255,0,0 255,128,0 255,133,0 255,138,0 255,143,0 255,148,0 255,153,0 255,162,0 255,167,0 255,172,0 255,177,0 255,182,0 255,187,0 255,192,0 255,196,0 255,201,0 255,206,0 255,211,0 255,216,0 255,226,0 234,210,4 214,199,4 193,189,5 173,178,5 152,168,6 132,157,6 111,146,7 91,136,7 70,125,8 50,115,8'],
  [59,'113,0,0 120,0,0 127,0,0 134,0,0 141,0,0 148,0,0 155,0,0 163,0,0 170,0,0'],
  [34.5,'9,94,9 8,98,10 8,102,11 9,107,11 9,111,12 9,115,12 10,119,13 10,128,14'],
  [30,'11,132,14 11,136,15 12,145,16 12,149,16 12,153,17 13,158,17 13,162,18 13,166,18 14,171,19 14,175,19 14,179,20 15,183,20 15,188,21 16,196,22 16,200,22 16,205,23 17,209,23 17,213,24 53,214,91 60,214,109 67,214,126 75,214,144 82,214,162 89,214,179 104,214,215 111,214,232 106,208,228 103,201,224 101,194,220 98,187,216 96,180,212 94,173,207 91,166,203 89,159,199 86,153,195 81,139,187 79,132,182 77,125,178 74,118,174 72,111,170 69,104,166 67,97,162 67,94,159 65,91,158 71,97,160 75,100,161 79,103,162 87,109,164 91,112,166 95,115,167 99,118,168']
];
let _nexLut=null;
function nexradRampDbz(r,g,b){
  if(!_nexLut){
    _nexLut=new Map();
    for(const[top,list]of NEXRAD_RAMP)list.split(' ').forEach((c,i)=>{const p=c.split(',');_nexLut.set(p[0]<<16|p[1]<<8|p[2],Math.max(5,Math.floor(top-i*0.5)))});
    for(let w=255;w>=190;w--)_nexLut.set(255<<16|w<<8|255,60+Math.floor((255-w)/22));   // white to pink: 60 dBZ and up
  }
  const v=_nexLut.get(r<<16|g<<8|b);
  return v===undefined?null:v;
}
function nexradToDbz(r,g,b,a){
  if(a<30)return 0;
  const exact=nexradRampDbz(r,g,b);if(exact!==null)return exact;   // else a scaled or foreign shade: nearest below
  if(r+g+b<40)return 0;
  if(r>220&&g>220&&b>220)return 0;
  let best=0,bestD=1e9;
  for(const p of NEXRAD_PAL){
    const d=(r-p.r)**2+(g-p.g)**2+(b-p.b)**2;
    if(d<bestD){bestD=d;best=p.dbz}
  }
  if(bestD>5000)return 0;
  return best;
}
const RV_UB=[
  {dbz:10,r:0xce,g:0xc0,b:0x87},{dbz:12,r:0xd6,g:0xc8,b:0x8f},
  {dbz:14,r:0xde,g:0xd0,b:0x97},{dbz:15,r:0x88,g:0xdd,b:0xee},
  {dbz:16,r:0x6c,g:0xd1,b:0xeb},{dbz:17,r:0x51,g:0xc5,b:0xe8},
  {dbz:18,r:0x36,g:0xba,b:0xe5},{dbz:19,r:0x1b,g:0xae,b:0xe2},
  {dbz:20,r:0x00,g:0xa3,b:0xe0},{dbz:22,r:0x00,g:0x91,b:0xca},
  {dbz:25,r:0x00,g:0x77,b:0xaa},{dbz:27,r:0x00,g:0x69,b:0x9c},
  {dbz:30,r:0x00,g:0x55,b:0x88},{dbz:32,r:0x00,g:0x4e,b:0x78},
  {dbz:34,r:0x00,g:0x47,b:0x68},{dbz:35,r:0xff,g:0xee,b:0x00},
  {dbz:37,r:0xff,g:0xd2,b:0x00},{dbz:39,r:0xff,g:0xb7,b:0x00},
  {dbz:40,r:0xff,g:0xaa,b:0x00},{dbz:42,r:0xff,g:0x95,b:0x00},
  {dbz:44,r:0xff,g:0x81,b:0x00},{dbz:45,r:0xff,g:0x44,b:0x00},
  {dbz:47,r:0xe6,g:0x28,b:0x00},{dbz:48,r:0xd9,g:0x1b,b:0x00},
  {dbz:50,r:0xc1,g:0x00,b:0x00},{dbz:52,r:0x8f,g:0x00,b:0x00},
  {dbz:54,r:0x5d,g:0x00,b:0x00},{dbz:55,r:0xff,g:0xaa,b:0xff},
  {dbz:57,r:0xff,g:0x95,b:0xff},{dbz:60,r:0xff,g:0x77,b:0xff},
  {dbz:63,r:0xff,g:0x58,b:0xff},{dbz:65,r:0xff,g:0xff,b:0xff},
  {dbz:10,r:0xbf,g:0xff,b:0xff},{dbz:15,r:0x9f,g:0xdf,b:0xff},
  {dbz:20,r:0x7f,g:0xbf,b:0xff},{dbz:25,r:0x5f,g:0x9f,b:0xff},
  {dbz:30,r:0x4f,g:0x8f,b:0xff},{dbz:35,r:0x3f,g:0x7f,b:0xff},
  {dbz:40,r:0x2f,g:0x6f,b:0xff},{dbz:45,r:0x1f,g:0x5f,b:0xff},
  {dbz:50,r:0x0f,g:0x4f,b:0xff},{dbz:55,r:0x00,g:0x3f,b:0xff}
];
// v8.53: RainViewer's own published table for this scheme (Universal Blue, one
// shade per dBZ; owner sent it Dec 23). The rules in rvToDbz below ran low: 40-42
// came out as 39, 30 as 28, 34 as 31, and faint beige (about 0 dBZ) as 12.
const RV_RAIN_HEX='636159 66635a 69665c 6c685d 6f6b5f 726e61 757062 787364 7c7565 7f7867 827b69 857d6a 88806c 8b826d 8e856f 928871 9e9375 aa9e79 b6a97e c2b482 cec087 d2c48b d6c88f dacc93 ded097 88ddee 6cd1eb 51c5e8 36bae5 1baee2 00a3e0 009ad5 0091ca 0088bf 007fb4 0077aa 0070a3 00699c 006295 005b8e 005588 005180 004e78 004a70 004768 ffee00 ffe000 ffd200 ffc500 ffb700 ffaa00 ff9f00 ff9500 ff8b00 ff8100 ff4400 f23600 e62800 d91b00 cd0d00 c10000 a80000 8f0000 760000 5d0000 ffaaff ff9fff ff95ff ff8bff ff81ff ff77ff ff6cff ff62ff ff58ff ff4eff ffffff'.split(' ');   // -10 to 65 dBZ
const RV_SNOW_HEX='ceffff cdffff ccffff cbffff cbffff caffff c9ffff c8ffff c7ffff c7ffff c6ffff c5ffff c4ffff c3ffff c3ffff c2ffff c1ffff c0ffff bfffff bfffff b8f8ff b2f2ff abebff a5e5ff 9fdfff 98d8ff 92d2ff 8bcbff 85c5ff 7fbfff 78b8ff 72b2ff 6babff 65a5ff 5f9fff 5b9bff 5898ff 5595ff 5292ff 4f8fff 4b8bff 4888ff 4585ff 4282ff 3f7fff 3b7bff 3878ff 3575ff 3272ff 2f6fff 2b6bff 2868ff 2565ff 2262ff 1f5fff 1b5bff 1858ff 1555ff 1252ff 0f4fff 0c4bff 0948ff 0645ff 0242ff 003fff 003bff 0038ff 0035ff 0032ff 002fff 002bff 0028ff 0025ff 0022ff 001fff 001bff 0018ff 0015ff 0012ff 000fff 000cff 0009ff 0006ff 0002ff 0000ff'.split(' ');   // -9 to 75 dBZ
const RV_RAIN_A='14 19 1e 24 29 2e 34 39 3e 44 49 4e 54 59 5e 64 6e 78 82 8c 96 a0 aa b4 be'.split(' ');   // see-through shades: opacity, -10 to 14 dBZ
const RV_SNOW_A='0c 19 26 33 3f 4c 59 66 72 7f 8c 99 a5 b2 bf cc d8 e5 f2'.split(' ');   // -9 to 9 dBZ
let _rvLut=null;
function rvTableDbz(r,g,b,a){
  if(!_rvLut){
    _rvLut={full:new Map(),rain:new Map(),snow:new Map()};
    RV_SNOW_HEX.forEach((h,i)=>{if(i>=19)_rvLut.full.set(parseInt(h,16),i-9)});
    RV_RAIN_HEX.forEach((h,i)=>{if(i>=25)_rvLut.full.set(parseInt(h,16),i-10)});
    _rvLut.full.set(0x00ff00,75);
    RV_RAIN_A.forEach((h,i)=>_rvLut.rain.set(parseInt(h,16),[i-10,parseInt(RV_RAIN_HEX[i],16)]));
    RV_SNOW_A.forEach((h,i)=>_rvLut.snow.set(parseInt(h,16),[i-9,parseInt(RV_SNOW_HEX[i],16)]));
  }
  let v;
  if(a===255)v=_rvLut.full.get(r<<16|g<<8|b);
  else{   // opacity names the shade; the colour only has to be close (browsers round see-through pixels)
    const e=_rvLut[r>g?'rain':'snow'].get(a);
    if(e&&Math.abs((e[1]>>16)-r)<=8&&Math.abs((e[1]>>8&255)-g)<=8&&Math.abs((e[1]&255)-b)<=8)v=e[0];
  }
  return v===undefined?null:v<5?0:v;   // under 5 dBZ is not rain, same as NEXRAD
}
function rvToDbz(r,g,b,a){
  if(a>0){const t=rvTableDbz(r,g,b,a);if(t!==null)return t}   // else a blended shade: the older rules
  if(a<20)return 0;
  let raw=0;
  if(r<10&&g>200&&b<10)raw=75;
  else if(r>240&&g>240&&b>240)raw=65;
  else if(r>200&&b>200&&g<r){
    raw=g>160?55:g>130?57:g>100?59:g>80?61:63;
  }
  else if(r>200&&g>60&&b<30){
    if(g>200)raw=35;else if(g>170)raw=37;else if(g>140)raw=39;
    else if(g>120)raw=40;else if(g>100)raw=42;else if(g>80)raw=44;
    else raw=45;
  }
  else if(r>80&&g<70&&b<30&&a>200){
    if(r>240)raw=45;else if(r>220)raw=47;else if(r>200)raw=48;
    else if(r>180)raw=50;else if(r>130)raw=52;else raw=54;
  }
  else if(b>150&&r<180&&g>150){
    if(r>120)raw=15;else if(g>200)raw=16;else if(g>180)raw=17;
    else raw=18;
  }
  else if(r<10&&g<180&&b>80){
    if(g>150)raw=20;else if(g>120)raw=22;else if(g>100)raw=25;
    else if(g>80)raw=28;else raw=30+Math.min(4,Math.floor((88-g)/10));
  }
  else if(a<150&&r>80&&g>70&&b>50&&r<230){
    raw=Math.min(14,Math.max(8,Math.round((a-20)/15)+8));
  }
  else if(b>200&&g>100&&r<150){
    if(g>200)raw=10;else if(g>160)raw=15;else if(g>100)raw=20;
    else raw=30;
  }
  else{
    let best=0,bestD=1e9;
    for(const p of RV_UB){
      const d=(r-p.r)**2+(g-p.g)**2+(b-p.b)**2;
      if(d<bestD){bestD=d;best=p.dbz}
    }
    raw=bestD<6000?best:0;
  }
  if(raw<=0)return 0;
  // v4.75: removed the legacy intensity "boost" multiplier (raw×1.10–1.29) that
  // pushed RainViewer dBZ up to ~15 dBZ above the NEXRAD scale (raw 50 read as
  // 65). The RV_UB palette + heuristic branches already decode the Universal
  // Blue scheme to true dBZ, so the raw value is returned directly so RainViewer
  // and NEXRAD report on the same scale. Clamp only to the 75 dBZ ceiling.
  return Math.min(75,raw);
}

// ---------------------------------------------------------------------------
// v6.56 shared thresholds — single source of truth for numbers BOTH the client
// and the scanner must agree on. These previously lived (and drifted) in
// per-side copies: the scanner's scan floor was still 15 after the client
// moved to 25 in v5.54, and the scanner sampled "overhead" at 2 mi while the
// client used 1.5 — together one cause of the false "rain now" push.
// ---------------------------------------------------------------------------
// App-wide rain/scan floor (dBZ). Rain DISPLAYS use the user setting
// getRainFloorDbz() (core.js), which defaults to this.
const STORM_MIN_DBZ=25;
// "Over you" radius (mi): a live echo within this of the user's spot counts as
// overhead — the same 1.5 the X-TRK direct tier and overhead poll use.
const OVERHEAD_MI=1.5;
// Below this storm speed (mph) motion is UNCERTAIN — never project ETAs or
// pass-durations from it. Same bar as the client's "motion uncertain" wording
// (storms.js mv.speed>=2). A 1-2 mph vector once stretched a clutter blob into
// "rain now, ends in an hour".
const MOTION_MIN_MPH=2;
// v6.83: corrupted-tile detector. The IEM NEXRAD composite (and occasionally
// RainViewer) sometimes serves a garbled scan — huge tile-aligned blocks of
// uniform extreme dBZ, typically when one radar site feeds junk into the
// composite (seen live 2026-08-19: KEVX contaminating the sector east of
// Pensacola with solid 60+ dBZ while the real Level-II picture was scattered
// storms). Physics is the tell: genuine extreme cores (giant hail, eyewalls)
// are small fractions of a tile's echo area; corruption paints 60+ dBZ across
// a large share of it, often as one repeated palette value. pts = one tile's
// decoded sample points [{dbz},...]. Pure and shared so the app scan and the
// push scanner reject the same garbage — a corrupt tile otherwise becomes
// false storms, false ≥48 dBZ lightning estimates, and false push alerts.
function radarTileCorrupt(pts){
  if(!pts||pts.length<300)return false;              // too little echo to judge
  let extreme=0;const valCounts=new Map();
  for(const p of pts){
    if(p.dbz>=60){
      extreme++;
      valCounts.set(p.dbz,(valCounts.get(p.dbz)||0)+1);
    }
  }
  if(extreme<120)return false;                       // real cores stay far below this
  if(extreme/pts.length>0.40)return true;            // a wall of extreme dBZ
  let top=0;for(const n of valCounts.values())if(n>top)top=n;
  return top>=150&&top/pts.length>0.30;              // one repeated extreme value
}
// Clutter screen, 3 branches — the client's isClutterOnly (radar.js) hoisted
// here verbatim so the scanner can reject the same clutter scans the app hides.
function isClutterCells(cells){
  if(!cells||!cells.length)return false;
  const sig=cells.filter(s=>s.dbz>=31);
  if(sig.length>0)return false;
  const low=cells.filter(s=>s.dbz<22);
  if(low.length===cells.length&&cells.length<=12)return true;
  return cells.length<=8;
}

// v8.66: FALSE ECHOES on clear, calm mornings. Cold still air near the ground bends the
// radar beam down and it returns the ground as weak scattered specks: home, Dec 25 2026,
// 28 °F, calm, clear, dry forecast, yet the app said "SNOW MAY ARRIVE 9:39 AM". Two
// tests must BOTH pass, and any missing reading means the echoes are kept.
//  1. Sky: EVERY nearby station report that is fresh says clear, near calm, no weather;
//     nothing in the forecast for the next hours; no lightning nearby.
//  2. Echoes within 60 mi: all under 40 dBZ, few and scattered. Scatter = occupied
//     4-mi squares touching each occupied square. Saved scans: that morning 1.6-1.8;
//     real light rain or snow 2.9-6 over 37+ squares.
// v8.73: the same cold air also lights up a tight ring of ground around a radar SITE
// (home, Dec 29 2026: 46 of 47 echoes within 25 mi of the Mobile radar, clear and calm,
// yet the app said "CELL CENTER ETA 8:18 AM"). Such a bunch, centred on the site and
// small, no longer counts as a real patch. Rain is seldom centred on a radar, and any
// echo of 40+ dBZ or a real patch away from the site still keeps everything.
// "Few clouds" (18%) also passes the sky test since v8.73: same morning, 22 min later.
// v8.75, Dec 30 2026, clear and 0% rain at both places: home had a 6 mph wind, just over the
// old 5 mph limit ("CELL CENTER ETA 10:51 AM"); the lodge had nothing within 60 mi, so specks
// at 61+ mi were never judged ("CELL CENTER ETA 9:13 AM", next to the Huntsville radar). So a
// fully clear sky may now have up to 8 mph (7 kt), and the same field test is also tried at 130 mi.
// Replayed from 8 mi away, the same echoes passed as rain: a tight clump over the mountains (5 to 7
// squares) was all that lay inside 60 mi. So a clump of up to 8 squares, 30+ mi off, counts as ground too.
// The limits are APP TUNING from those saved scans.
const FE_LIGHT_WIND_KMH=13,FE_GUST_KMH=20,FE_CLEAR_PCT=10,FE_FAR_MI=130,FE_CLUMP_BINS=8,FE_CLUMP_MI=30;
const FE_RADIUS_MI=60,FE_MAX_DBZ=40,FE_BIN_MI=4,FE_MAX_BINS=60,FE_MAX_TOUCH=2.2,FE_WIND_KMH=8,FE_STATION_MI=30,FE_AGE_MIN=90,FE_CLOUD_PCT=20;
// v8.79, Dec 31 2026: one dot turned all of this off. Home, 2:20 AM, clear and calm: 53 dBZ on a
// 1-mi dot 24 mi off, and the card read "RAIN NEARBY" for specks around it. So a strong
// echo with almost nothing around it is ground too: every strong echo within 10 mi lies within 5 mi
// of it, and 10 mi around it holds at most 6 occupied 2-mi squares. In 1,145 saved scans fewer than 1 in 100
// strong cores of real rain (49 of 6,426) are that bare. Within 10 mi of you, from 60 dBZ, or
// with more than 4 such dots, everything is still kept. APP TUNING from those scans.
const FE_DOT_MI=5,FE_DOT_ROUND_MI=10,FE_DOT_BIN_MI=2,FE_DOT_BINS=6,FE_DOT_NEAR_MI=10,FE_DOT_MAX_DBZ=60,FE_DOT_MAX=4;
const FE_SITE_MI=25,FE_SITE_CENTRE_MI=10,FE_SITE_BINS=20;
// v8.82, Jan 1 2027, clear, calm and dry: at 7:00 AM that ring had grown to 305 echoes in 32 squares around
// the Mobile radar (and 41 around Eglin's), with one of 42 dBZ in it, and "rain" and "lightning" alerts went
// out. What gives such a BLOOM away is its edge: the disc within 25 mi of the radar is full and the ring from
// 25 to 45 mi around it is all but empty, while rain carries on. In the saved scans, 484 of 513 rain groups
// centred on a radar reach 11+ squares of that ring. A bloom is dropped whole when at most 1 echo in 20 of it is
// 40+ dBZ and none is 50+ or strong within 10 mi of you. APP TUNING from those scans.
const FE_BLOOM_RING_MI=45,FE_BLOOM_RING_BINS=10,FE_BLOOM_RING_PART=0.25,FE_BLOOM_CENTRE_MI=12,FE_BLOOM_STRONG_PART=0.05,FE_BLOOM_MAX_DBZ=50,FE_BLOOM_MIN=8,FE_BLOOM_SMALL_MI=7;
const RADAR_SITES=[
    {id:'BMX',lat:33.172,lon:-86.770},{id:'EOX',lat:31.460,lon:-85.459},
    {id:'MOB',lat:30.679,lon:-88.240},{id:'EVX',lat:30.565,lon:-85.921},
    {id:'TLH',lat:30.397,lon:-84.329},{id:'JAX',lat:30.485,lon:-81.702},
    {id:'LIX',lat:30.337,lon:-89.825},{id:'SHV',lat:32.451,lon:-93.841},
    {id:'POE',lat:31.156,lon:-92.976},{id:'LCH',lat:30.125,lon:-93.216},
    {id:'HGX',lat:29.472,lon:-95.079},{id:'CRP',lat:27.784,lon:-97.511},
    {id:'EWX',lat:29.704,lon:-98.029},{id:'SJT',lat:31.371,lon:-100.492},
    {id:'MAF',lat:31.943,lon:-102.189},{id:'LBB',lat:33.654,lon:-101.814},
    {id:'AMA',lat:35.233,lon:-101.709},{id:'FDR',lat:34.362,lon:-98.977},
    {id:'TLX',lat:35.333,lon:-97.278},{id:'INX',lat:36.175,lon:-95.564},
    {id:'SGF',lat:37.235,lon:-93.400},{id:'LSX',lat:38.699,lon:-90.683},
    {id:'EAX',lat:38.810,lon:-94.264},{id:'ICT',lat:37.655,lon:-97.443},
    {id:'DDC',lat:37.761,lon:-99.969},{id:'GLD',lat:39.367,lon:-101.700},
    {id:'UEX',lat:40.321,lon:-98.442},{id:'OAX',lat:41.320,lon:-96.367},
    {id:'ABR',lat:45.456,lon:-98.413},{id:'MPX',lat:44.849,lon:-93.565},
    {id:'DMX',lat:41.731,lon:-93.723},{id:'DVN',lat:41.612,lon:-90.581},
    {id:'LOT',lat:41.604,lon:-88.085},{id:'MKX',lat:42.968,lon:-88.551},
    {id:'GRB',lat:44.498,lon:-88.111},{id:'ARX',lat:43.823,lon:-91.191},
    {id:'DLH',lat:46.837,lon:-92.210},{id:'FGF',lat:47.528,lon:-97.093},
    {id:'BIS',lat:46.771,lon:-100.760},{id:'MBX',lat:48.393,lon:-100.865},
    {id:'GGW',lat:48.206,lon:-106.625},{id:'TFX',lat:47.460,lon:-111.385},
    {id:'MSX',lat:47.041,lon:-113.986},{id:'SFX',lat:43.106,lon:-112.686},
    {id:'CBX',lat:43.491,lon:-116.236},{id:'MTX',lat:41.263,lon:-112.448},
    {id:'GJX',lat:39.062,lon:-108.214},{id:'PUX',lat:38.460,lon:-104.181},
    {id:'FTG',lat:39.787,lon:-104.546},{id:'CYS',lat:41.152,lon:-104.806},
    {id:'RIW',lat:43.066,lon:-108.477},{id:'UNR',lat:44.125,lon:-105.100},
    {id:'ABX',lat:35.150,lon:-106.824},{id:'FDX',lat:34.635,lon:-103.630},
    {id:'EPZ',lat:31.873,lon:-106.698},{id:'HDX',lat:33.076,lon:-106.120},
    {id:'PHX',lat:33.422,lon:-112.166},{id:'IWA',lat:33.289,lon:-111.670},
    {id:'EMX',lat:31.894,lon:-110.630},{id:'YUX',lat:32.495,lon:-114.657},
    {id:'FSX',lat:34.574,lon:-111.198},{id:'TWX',lat:38.997,lon:-96.232},
    {id:'FWS',lat:32.573,lon:-97.303},{id:'DFX',lat:29.273,lon:-100.281},
    {id:'GRK',lat:30.722,lon:-97.383},{id:'DYX',lat:32.538,lon:-99.254},
    {id:'ATX',lat:48.195,lon:-122.496},{id:'LGX',lat:47.117,lon:-124.107},
    {id:'OTX',lat:47.681,lon:-117.627},{id:'PDT',lat:45.691,lon:-118.853},
    {id:'RTX',lat:45.715,lon:-122.965},{id:'MAX',lat:42.081,lon:-122.717},
    {id:'RGX',lat:39.754,lon:-119.462},{id:'ESX',lat:35.701,lon:-114.891},
    {id:'VBX',lat:34.836,lon:-120.397},{id:'HNX',lat:36.314,lon:-119.632},
    {id:'DAX',lat:38.501,lon:-121.678},{id:'MUX',lat:37.155,lon:-121.898},
    {id:'SOX',lat:33.818,lon:-117.636},{id:'NKX',lat:32.919,lon:-117.042},
    {id:'VTX',lat:34.412,lon:-119.179},{id:'BRO',lat:25.916,lon:-97.419},
    {id:'DTX',lat:42.700,lon:-83.472},{id:'APX',lat:44.907,lon:-84.720},
    {id:'GRR',lat:42.894,lon:-85.545},{id:'IWX',lat:41.359,lon:-85.700},
    {id:'IND',lat:39.708,lon:-86.280},{id:'VWX',lat:38.260,lon:-87.724},
    {id:'ILX',lat:40.151,lon:-89.337},{id:'CLE',lat:41.413,lon:-81.860},
    {id:'ILN',lat:39.420,lon:-83.822},{id:'JKL',lat:37.591,lon:-83.313},
    {id:'LMK',lat:38.178,lon:-85.791},{id:'HPX',lat:36.737,lon:-87.285},
    {id:'OHX',lat:36.247,lon:-86.563},{id:'MRX',lat:36.169,lon:-83.402},
    {id:'HTX',lat:34.931,lon:-86.084},{id:'GWX',lat:33.897,lon:-88.329},
    {id:'DGX',lat:32.280,lon:-89.984},{id:'JAN',lat:32.318,lon:-90.080},
    {id:'FFC',lat:33.363,lon:-84.566},{id:'GSP',lat:34.883,lon:-82.220},
    {id:'CLX',lat:32.656,lon:-81.042},{id:'CAE',lat:33.949,lon:-81.119},
    {id:'RAX',lat:35.665,lon:-78.490},{id:'MHX',lat:34.776,lon:-76.876},
    {id:'LTX',lat:33.989,lon:-78.429},{id:'AKQ',lat:36.984,lon:-77.007},
    {id:'LWX',lat:38.975,lon:-77.478},{id:'DOX',lat:38.826,lon:-75.440},
    {id:'PHI',lat:39.947,lon:-75.078},{id:'DIX',lat:39.947,lon:-74.411},
    {id:'OKX',lat:40.866,lon:-72.864},{id:'BOX',lat:41.956,lon:-71.137},
    {id:'ENX',lat:42.586,lon:-74.064},{id:'BGM',lat:42.200,lon:-75.985},
    {id:'BUF',lat:42.949,lon:-78.737},{id:'TYX',lat:43.756,lon:-75.680},
    {id:'GYX',lat:43.891,lon:-70.257},{id:'CXX',lat:44.511,lon:-73.166},
    {id:'CBW',lat:46.039,lon:-67.806},{id:'MLB',lat:28.113,lon:-80.654},
    {id:'AMX',lat:25.611,lon:-80.413},{id:'TBW',lat:27.706,lon:-82.402},
    {id:'BYX',lat:24.597,lon:-81.703},{id:'KEY',lat:24.553,lon:-81.781},
    {id:'TAE',lat:30.397,lon:-84.329},{id:'VAX',lat:30.890,lon:-83.002},
    {id:'JGX',lat:32.675,lon:-83.351},{id:'NQA',lat:35.345,lon:-89.873},
    {id:'LZK',lat:34.836,lon:-92.262},{id:'SRX',lat:35.290,lon:-94.362},
    {id:'KJK',lat:30.632,lon:-91.220}
  ];
// weather words that go with a clear, still morning (ground fog included); any other word keeps the echoes
const FE_CALM_WX=/^(clear|sunny|fair|mostly clear|mostly sunny|haze|mist|fog|fog\/mist|shallow fog|patches of fog|(VC|MI|BC|PR|FZ)?(BR|FG|HZ))$/i;
// stations: [{cloudPct,windKmh,gustKmh,wx,ageMin,dist}]; dry: true only when the forecast is known and dry
function falseEchoSky(stations,dry,lightning){
  if(dry!==true||lightning)return false;
  const near=(stations||[]).filter(s=>s&&s.dist!=null&&s.dist<=FE_STATION_MI&&s.ageMin!=null&&s.ageMin<=FE_AGE_MIN);
  if(near.some(s=>s.wx&&!FE_CALM_WX.test(String(s.wx).trim())))return false;
  if(near.some(s=>s.cloudPct>FE_CLOUD_PCT||s.gustKmh>FE_GUST_KMH))return false;
  // calm, or a light wind when every cloud report says fully clear
  const wind=Math.max(0,...near.map(s=>s.windKmh||0));
  if(wind>FE_LIGHT_WIND_KMH||(wind>FE_WIND_KMH&&near.some(s=>s.cloudPct>FE_CLEAR_PCT)))return false;
  return near.some(s=>s.cloudPct!=null&&s.windKmh!=null);
}
// v8.82: 10-19 dBZ right over you is often not rain at all: home, Jan 1 2027, three "Drizzle right over
// you" alerts in a dry night, the sky test off because one airport saw scattered clouds (44%).
// So for THAT alert only, clouds up to half the sky and a light wind still count as dry.
const FE_DRIZ_CLOUD_PCT=50,FE_DRIZ_WX=/^(partly (cloudy|sunny)|(a )?few clouds|scattered clouds)$/i;
function falseDrizzle(stations,dry){
  if(dry!==true)return false;
  const near=(stations||[]).filter(s=>s&&s.dist!=null&&s.dist<=FE_STATION_MI&&s.ageMin!=null&&s.ageMin<=FE_AGE_MIN);
  const wx=s=>String(s.wx||'').trim();
  if(near.some(s=>(wx(s)&&!FE_CALM_WX.test(wx(s))&&!FE_DRIZ_WX.test(wx(s)))||s.cloudPct>FE_DRIZ_CLOUD_PCT||s.gustKmh>FE_GUST_KMH||s.windKmh>FE_LIGHT_WIND_KMH))return false;
  return near.some(s=>s.cloudPct!=null&&s.windKmh!=null);
}
// q: every echo as {x,y,dbz} in miles from you; strong: those of 40+ dBZ inside the circle judged
function _feOnlyDots(strong,q){
  const heads=[];
  for(const s of strong){
    if(s.dbz>=FE_DOT_MAX_DBZ||Math.hypot(s.x,s.y)<FE_DOT_NEAR_MI)return false;
    const sq=new Set();
    for(const p of q){
      const dx=p.x-s.x,dy=p.y-s.y;
      if(Math.abs(dx)>FE_DOT_ROUND_MI||Math.abs(dy)>FE_DOT_ROUND_MI)continue;
      const d=Math.hypot(dx,dy);if(d>FE_DOT_ROUND_MI)continue;
      if(p.dbz>=FE_MAX_DBZ&&d>FE_DOT_MI)return false;
      sq.add(Math.floor(dx/FE_DOT_BIN_MI)+','+Math.floor(dy/FE_DOT_BIN_MI));
      if(sq.size>FE_DOT_BINS)return false;
    }
    if(!heads.some(h=>Math.hypot(h.x-s.x,h.y-s.y)<=FE_DOT_MI)&&heads.push(s)>FE_DOT_MAX)return false;
  }
  return true;
}
// the echoes left once every bloom around a radar site is taken out
function _feNoBlooms(pts,lat,lon){
  const near=new Map();
  for(const p of pts)for(const r of RADAR_SITES){
    if(Math.abs(r.lat-p.lat)>0.7||Math.abs(r.lon-p.lng)>1.1)continue;
    const d=haversine(r.lat,r.lon,p.lat,p.lng);if(d>FE_BLOOM_RING_MI)continue;
    const g=near.get(r)||{n:0,lat:0,lng:0,strong:0,out:false,bins:new Set(),ring:new Set(),pts:[]};near.set(r,g);
    const k=Math.floor((p.lat-r.lat)*69/FE_BIN_MI)+','+Math.floor((p.lng-r.lon)*69*Math.cos(r.lat*Math.PI/180)/FE_BIN_MI);
    if(d>FE_SITE_MI){g.ring.add(k);continue}
    g.n++;g.lat+=p.lat;g.lng+=p.lng;g.bins.add(k);g.pts.push(p);
    if(p.dbz>=FE_MAX_DBZ){g.strong++;if(p.dbz>=FE_BLOOM_MAX_DBZ||haversine(lat,lon,p.lat,p.lng)<FE_DOT_NEAR_MI)g.out=true}
  }
  const drop=new Set();
  for(const [r,g] of near){
    if(g.out||g.n<FE_BLOOM_MIN||g.strong>g.n*FE_BLOOM_STRONG_PART||g.ring.size>Math.min(FE_BLOOM_RING_BINS,g.bins.size*FE_BLOOM_RING_PART))continue;
    // a small group with a strong echo in it can also be a compact storm: it must sit on the radar itself
    // (saved scans: ground 2 and 6 mi from it, real rain 13 mi and more)
    const max=g.strong&&g.bins.size<=FE_SITE_BINS?FE_BLOOM_SMALL_MI:FE_BLOOM_CENTRE_MI;
    if(haversine(r.lat,r.lon,g.lat/g.n,g.lng/g.n)<=max)for(const p of g.pts)drop.add(p);
  }
  return drop.size?pts.filter(p=>!drop.has(p)):pts;
}
function falseEchoField(pts,lat,lon,radiusMi=FE_RADIUS_MI,maxBins=FE_MAX_BINS){
  pts=_feNoBlooms(pts||[],lat,lon);
  const kx=69*Math.cos(lat*Math.PI/180),bins=new Set(),atSite=new Map(),strong=[];
  for(const p of pts||[]){
    const y=(p.lat-lat)*69,x=(p.lng-lon)*kx;
    if(Math.hypot(x,y)>radiusMi)continue;
    if(p.dbz>=FE_MAX_DBZ)strong.push({x,y,dbz:p.dbz});
    const k=Math.floor(y/FE_BIN_MI)+','+Math.floor(x/FE_BIN_MI);
    bins.add(k);
    if(bins.size>maxBins)return false;
    let site=null,best=FE_SITE_MI;
    for(const r of RADAR_SITES){if(Math.abs(r.lat-p.lat)>0.5||Math.abs(r.lon-p.lng)>1)continue;const d=haversine(r.lat,r.lon,p.lat,p.lng);if(d<=best){best=d;site=r}}
    if(site){const g=atSite.get(site)||{n:0,lat:0,lng:0,bins:new Set()};g.n++;g.lat+=p.lat;g.lng+=p.lng;g.bins.add(k);atSite.set(site,g)}
  }
  if(strong.length&&!_feOnlyDots(strong,pts.map(p=>({x:(p.lng-lon)*kx,y:(p.lat-lat)*69,dbz:p.dbz}))))return false;
  for(const [r,g] of atSite)if(g.bins.size<=FE_SITE_BINS&&haversine(r.lat,r.lon,g.lat/g.n,g.lng/g.n)<=FE_SITE_CENTRE_MI)for(const k of g.bins)bins.delete(k);
  let touch=0,close=false;
  for(const k of bins){const [y,x]=k.split(',').map(Number);if(Math.hypot((y+.5)*FE_BIN_MI,(x+.5)*FE_BIN_MI)<FE_CLUMP_MI)close=true}
  if(bins.size<=FE_CLUMP_BINS&&!close)return true;
  for(const k of bins){const [y,x]=k.split(',').map(Number);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if((i||j)&&bins.has((y+i)+','+(x+j)))touch++}
  return !bins.size||touch/bins.size<=FE_MAX_TOUCH;
}
// How far out the echoes read as false: 0 = keep them all; 60 mi; 130 mi; or the whole scan
// when everything beyond is the same thin scatter (Dec 25: such specks at 67 mi still gave a
// "projected rain pass"). Any real rain farther out breaks the scatter and is kept.
function falseEchoReach(pts,lat,lon){
  if(!falseEchoField(pts,lat,lon))return 0;
  if(falseEchoField(pts,lat,lon,Infinity,FE_MAX_BINS*2))return Infinity;
  return falseEchoField(pts,lat,lon,FE_FAR_MI,FE_MAX_BINS*2)?FE_FAR_MI:FE_RADIUS_MI;
}

// v8.79: weak rain more than 6 h away gets no arrival time while the hourly forecast is known and
// dry until 2 h past it (lodge, Dec 31 2026: four 25-29 dBZ specks 167 mi off read "CELL CENTER
// ETA 1:31 PM", 8 h ahead on a 0% day). The echoes stay on the radar. The bar has used the same
// 6 h since v8.77. h: {time,precipitation,precipitation_probability}. APP TUNING.
const FAR_WEAK_MIN=360,FAR_WEAK_PAST_MIN=120,FAR_WEAK_CAP_MIN=1200;
function dryThrough(h,nowMs,untilMs){
  if(!h||!Array.isArray(h.time))return false;
  let last=0;
  for(let i=0;i<h.time.length;i++){
    const t=new Date(h.time[i]).getTime();if(!(t>nowMs-3600000)||t>untilMs)continue;
    const r=h.precipitation&&h.precipitation[i],pr=h.precipitation_probability&&h.precipitation_probability[i];
    if(r==null||r>0||pr==null||pr>20)return false;
    last=t;
  }
  return last>=untilMs-3600000;
}
function farWeakArrival(dbz,etaMin,h,nowMs){
  return dbz<FE_MAX_DBZ&&etaMin!=null&&etaMin>FAR_WEAK_MIN
    &&dryThrough(h,nowMs,nowMs+Math.min(etaMin+FAR_WEAK_PAST_MIN,FAR_WEAK_CAP_MIN)*60000);
}

// Intensity BANDS (light/moderate/heavy/severe) — v6.58: the value-identical
// tables in thresholds.js (_ALERT_BAND_DEFS) and scanner/scan.js (BAND_DEFS)
// collapse to this ONE definition. The client decorates it with UI-only fields
// (range text, colors); the scanner uses it as-is.
const ALERT_BAND_DEFS=[
  {key:'light',label:'Light',min:20,max:29,defOn:true,defMin:10},
  {key:'moderate',label:'Moderate',min:30,max:44,defOn:true,defMin:5},
  {key:'heavy',label:'Heavy',min:45,max:54,defOn:true,defMin:5},
  {key:'severe',label:'Severe',min:55,max:9999,defOn:true,defMin:5}
];
const BAND_CADENCE_OPTS=[0,5,10,15,30,45,60];
function bandForDbz(dbz){
  if(dbz==null||dbz<20)return null;
  for(const b of ALERT_BAND_DEFS){if(dbz>=b.min&&dbz<=b.max)return b.key}
  return null;
}
// X-TRK "direct hit" half-width (mi) — core.js XTRK_TIERS' direct tier and the
// scanner's push gate (scan.js) read this same number.
const XTRK_DIRECT_MI=1.5;

// One entry per NWS event name. api.weather.gov/alerts/active?point= can return
// SEVERAL products for the same event at once: consecutive-day heat warnings
// (today's and tomorrow's are both "active" once the later one's effective time
// has begun), or a point that falls inside two overlapping zones. To the user
// that is one threat, so collapse to a single entry and keep whichever one runs
// LATEST — its window then covers the whole stretch. Accepts either the
// scanner's flat shape {event, ends} or a raw NWS GeoJSON feature
// {properties:{event, ends|expires}}, so both consumers call it unchanged.
function _nwsProps(a){return(a&&a.properties)||a||{}}
function _nwsEndMs(a){const p=_nwsProps(a);const t=Date.parse(p.ends||p.expires||'');return isFinite(t)?t:-Infinity}
function dedupeNwsAlerts(list){
  if(!Array.isArray(list))return[];
  if(list.length<2)return list.slice();
  const best=new Map(),order=[];
  for(const a of list){
    const k=_nwsProps(a).event||'';
    if(!k){order.push(a);continue}       // unnamed: never collapsed, kept as-is
    if(!best.has(k)){best.set(k,a);order.push(k);continue}
    if(_nwsEndMs(a)>_nwsEndMs(best.get(k)))best.set(k,a);
  }
  return order.map(o=>(typeof o==='string')?best.get(o):o);
}

// Guarded CommonJS export — no-op in the browser (module is undefined), so the
// file stays a valid global-scope script. Node (scanner/detect.js via
// createRequire) picks up every shared symbol here.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    haversine, bearingDeg, degToDir, watchDirHint,
    lonToTileX, latToTileY,
    DBZ_SCALE, pixelToDbz,
    NEXRAD_PAL, NEXRAD_RAMP, nexradRampDbz, nexradToDbz,
    RV_UB, RV_RAIN_HEX, RV_SNOW_HEX, rvTableDbz, rvToDbz,
    STORM_MIN_DBZ, OVERHEAD_MI, MOTION_MIN_MPH, isClutterCells, radarTileCorrupt,
    falseEchoSky, falseEchoField, falseEchoReach, falseDrizzle, FE_RADIUS_MI, RADAR_SITES, dryThrough, farWeakArrival,
    ALERT_BAND_DEFS, BAND_CADENCE_OPTS, bandForDbz, XTRK_DIRECT_MI,
    dedupeNwsAlerts
  };
}
