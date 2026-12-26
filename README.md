# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-26T13:34:25.911Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?[query hidden]`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.bab1b0`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## home (private) · phone

- state: `{"lat":30.5,"lon":-87.4,"name":null,"scanRadius":200,"rawScanPts":100,"maxDbz":36,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KNPA [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":14.815999999999999,"dir":50,"gustKmh":14.815999999999999,"src":"KPNS+KNPA","distMi":12.1244530356991,"at":1798292081713,"lat":30.5,"lon":-87.4},"wind":[14.815999999999999,50],"cur":{"t":3.4,"feels":-0.17662880471305561,"rh":68,"p":1031.2,"cloud":0,"gust":14.815999999999999,"obs":{"src":"KPNS+KNPA","distMi":12.1244530356991,"ageMin":38.68683333333333,"modelFields":[],"at":1798292081713}},"hero":"Clear | Measured · KPNS+KNPA · 12 mi · 39 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-26 08:00 · model run time not provided","stormCount":56,"version":"StormTracker v8.69"}`
- seconds to data: 18
- tapped suggestion: [home], Pensacola
- log: [Corfidi] mean 71°/33mph · LLJ 29°/5 · downwind(LINE) 74°/62 · upwind 77°/29
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] rain itself (NEXRAD mosaic): not measured (not used)
- log: [LineMotion] frames: too little rain to measure (30/17 bins)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] frames: too little rain to measure (10/61 bins)
- log: [LineMotion] frames: too little rain to measure (6/65 bins)
- log: [LineMotion] frames: rain jumped 116→375 bins, pair skipped
- log: [LineMotion] frames: rain jumped 55→351 bins, pair skipped
- log: [LineMotion] frames (NEXRAD mosaic): no clear movement (270°/2@238b, 235°/9@270b), not measured
- state {"lat":30.5,"lon":-87.4,"name":null,"scanRadius":200,"rawScanPts":100,"maxDbz":36,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KNPA [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":14.815999999999999,"dir":50,"gustKmh":14.815999999999999,"src":"KPNS+KNPA","distMi":12.1244530356991,"at":1798292081713,"lat":30.5,"lon":-87.4},"wind":[14.815999999999999,50],"cur":{"t":3.4,"feels":-0.17662880471305561,"rh":68,"p":1031.2,"cloud":0,"gust":14.815999999999999,"obs":{"src":"KPNS+KNPA","distMi":12.1244530356991,"ageMin":38.68683333333333,"modelFields":[],"at":1798292081713}},"hero":"Clear | Measured · KPNS+KNPA · 12 mi · 39 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-26 08:00 · model run time not provided","stormCount":56,"version":"StormTracker v8.69"}
- scan dump a: 100 pts
- log: [STcmp] {"T":"38.1°","FL":"31.7 °F","RH":"68%","DP":"28.4 °F","W":"9.2 mph","D":"NE (50°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/26 🌤️ 💧20% 57° 45° NW"}
- log: [STal] {"AL":[],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 20 cells further out: 🔵 5 tracking (12-48 mi) · ⚪ 15 distant (48+ mi)."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":14,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3351 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KPNS+AWC·KNPA [GFS+HRRR]","obs":true,"sfc":"KPNS+KNPA"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (7)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`

![home-phone-10-weather.png](home-phone-10-weather.png)
![home-phone-20-sonar-200mi.png](home-phone-20-sonar-200mi.png)
![home-phone-stcmp.png](home-phone-stcmp.png)
![home-phone-21-sonar-card.png](home-phone-21-sonar-card.png)
![home-phone-10-storms.png](home-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51955074431 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d8703b543c5b0544c489db0e77f3885ed30cb89
