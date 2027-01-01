// v8.81: Iowa State moved its radar service to iem.weather.im on Dec 31 2026. The old address only
// redirects, and the redirect came without a CORS header, so every NEXRAD image failed in the app.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const dir = new URL('../js/', import.meta.url);
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => [f, fs.readFileSync(new URL(f, dir), 'utf8')]);
files.push(['scanner/detect.js', fs.readFileSync(new URL('../../scanner/detect.js', import.meta.url), 'utf8')]);
test('nothing asks the old NEXRAD address', () => {
  for (const [f, s] of files) assert.ok(!s.includes('https://mesonet.agron.iastate.edu'), f);
});
test('the scan, map, outer area, frames, velocity and alert scanner all use the new one', () => {
  for (const f of ['radar.js', 'hexfar.js', 'motion.js', 'velocity.js', 'scanner/detect.js'])
    assert.ok(files.find(x => x[0] === f)[1].includes('https://iem.weather.im/cache/tile.py/1.0.0/'), f);
});
