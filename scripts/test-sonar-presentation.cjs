// Offline responsive presentation check. Fixture values never enter app source.
// Run with the docs workflow on port 5000:
// node scripts/test-sonar-presentation.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');

(async () => {
  const source = fs.readFileSync('docs/js/weather.js', 'utf8');
  const start = source.indexOf('    <div class="card" style="margin-top:8px;padding:8px" id="mini-sonar-card">');
  const end = source.indexOf("    ${order.map(", start);
  assert.ok(start >= 0 && end > start);
  const card = source.slice(start, end);
  const nixBrowser = fs.readdirSync('/nix/store').filter(n => n.includes('playwright-chromium'))
    .map(n => '/nix/store/' + n + '/chrome-linux/chrome').find(p => fs.existsSync(p));
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || nixBrowser,
    headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });
  try {
    fs.mkdirSync('generated-artifacts/sonar-polish', { recursive: true });
    const sizes = [[320, 568], [375, 667], [430, 932], [932, 430], [1440, 900]];
    for (const [width, height] of sizes) {
      const page = await browser.newPage({ viewport: { width, height } });
      await page.route('**/*', route => {
        const url = new URL(route.request().url());
        if(url.pathname.endsWith('/js/init.js'))return route.fulfill({contentType:'application/javascript',body:'// App startup disabled in offline fixture.'});
        return ['127.0.0.1', 'localhost', process.env.REPLIT_DEV_DOMAIN].includes(url.hostname)
          ? route.continue() : route.abort();
      });
      await page.goto('http://' + (process.env.REPLIT_DEV_DOMAIN || '127.0.0.1:5000') + '/', { waitUntil: 'load' });
      await page.evaluate(({ card }) => {
        // Use real production rendering and CSS with deterministic model outputs.
        document.querySelector('.container').innerHTML =
          '<section id="page-weather" class="section-page visible"><div id="rain-clock"></div>' + card + '</section>';
        S.lat = 30.4; S.lon = -87.2; S.scanRadius = 200; S.scanTime = Date.now();
        S._rawScanPts = []; S.storms = []; S.radarMetric = false;
        S._radarAgeMs = 120000; S.radarSource = 'nexrad';
        S.stormMovement = { direction: 66, speed: 45 };
        S._upperWindDir = 246; S._upperWindSpd = 74;
        S._aloftData = [{ p: 1000, isSfc: true, dir: 254, spd: 13, rawMs: 3.6 }];
        S._rainClockData = {
          ready: true, radarReady: true, forecastReady: false, fcReady: false,
          span: 720, minutes: Array(721).fill(0), cells: [],
          windows: [{ startMin: 20, endMin: 36, cells: [{ dist: 20, bearing: 245, centerMin: 25 }] }],
          nearest: { mi: 3, brg: 145, dir: 'SE' },
        };
        _sonarCfg.showTimeRing = true; _sonarCfg.arrowPlace = 'outside';
        getSteeringMv = () => ({ direction: 66, speed: 45 });
        lineMotionBest = () => ({ direction: 74, speed: 38, source: 'radar', training: true });
        lineArrivalEstimate = () => ({ arrival: { etaMin: 1, fromDeg: 199 }, minDbz: 20, source: 'radar' });
        getStormLifecycleOverview = () => ({
          summary: { status: 'insufficient_data', reason: 'Need three comparable radar scans.', scanCount: 1, spanMs: 0, confidence: 'not rated' },
          airflow: null,
        });
        _frontModelData = () => ({
          _sourceLabel: 'Fixture forecast', _ageMs: 60000, _downloadAgeMs: 60000,
          times: [Date.now(), Date.now() + 72 * 3600000],
        });
        frontPassages = () => ({ events: [{ type: 'cold', t: Date.now() + 5 * 3600000, windTo: 251, windAfterMph: 7, dTdF: -15 }], horizonH: 72 });
        drawMiniSonar(); _syncStormScope();
      }, { card });
      const geometry = await page.evaluate(() => {
        const card = document.querySelector('#mini-sonar-card');
        const wrap = document.querySelector('#mini-sonar-wrap').getBoundingClientRect();
        const info = document.querySelector('#mini-sonar-rc-info').getBoundingClientRect();
        return {
          cardWidth: card.clientWidth, cardScroll: card.scrollWidth,
          wrap: { x: wrap.x, y: wrap.y, width: wrap.width, bottom: wrap.bottom },
          info: { x: info.x, y: info.y },
          top: document.querySelector('#mini-sonar-key-top').getBoundingClientRect().bottom,
          canvas: document.querySelector('#mini-sonar-canvas').getBoundingClientRect().toJSON(),
          bottom: document.querySelector('#mini-sonar-key-bottom').getBoundingClientRect().y,
        };
      });
      assert.ok(geometry.cardScroll <= geometry.cardWidth + 2, `${width}: horizontal card overflow`);
      assert.ok(geometry.top <= geometry.canvas.y + 1, `${width}: upper indicators overlap dial`);
      assert.ok(geometry.bottom >= geometry.canvas.bottom - 1, `${width}: lower indicators overlap dial`);
      assert.ok(Math.abs(geometry.canvas.width - geometry.canvas.height) <= 1, `${width}: dial aspect ratio changed`);
      const beside = geometry.info.x > geometry.wrap.x + geometry.wrap.width - 2;
      assert.ok(beside || geometry.info.y >= geometry.wrap.bottom - 1, `${width}: summary overlaps dial`);
      const disclosure = page.locator('.sonar-technical');
      assert.equal(await disclosure.evaluate(el => el.open), false);
      await disclosure.locator('summary').click();
      await page.evaluate(() => { S._radarAgeMs += 60000; _syncStormScope(); });
      assert.equal(await disclosure.evaluate(el => el.open), true, 'Disclosure closed during refresh');
      assert.match(await disclosure.innerText(), /Confidence: not rated/);
      await disclosure.locator('summary').click();
      // Capture the complete fixture without the fixed shell clipping its top.
      await page.addStyleTag({content: 'html,body{height:auto!important;overflow:visible!important}body{display:block!important}.container{height:auto!important;overflow:visible!important;max-height:none!important}.app-header,.bottom-nav,.powered-by,#ai-fab{display:none!important}'});
      await page.locator('#mini-sonar-card').screenshot({ path: `generated-artifacts/sonar-polish/${width}x${height}.png` });
      console.log(`PASS ${width}x${height}: ${beside ? 'side-by-side' : 'stacked'}, dial ${Math.round(geometry.canvas.width)}px, disclosure retained across update`);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
