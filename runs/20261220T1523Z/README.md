# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-20T15:21:14.625Z
- note: frame diag

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.7d40d7`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":10,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":10.182,"dir":80,"gustKmh":10.182,"src":"KPNS","distMi":5.698362849591524,"at":1797780093073,"lat":30.4056538,"lon":-87.2327284},"wind":[10.182,80],"cur":{"t":6.85,"feels":4.846802137859878,"rh":66,"p":1023.1,"cloud":0,"gust":10.182,"obs":{"src":"KPNS","distMi":5.698362849591524,"ageMin":28.551183333333334,"modelFields":[],"at":1797780093073}},"hero":"Clear | Measured · KPNS · 6 mi · 29 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 10:00 · model run time not provided","stormCount":3,"version":"StormTracker v8.27"}`
- seconds to data: 25
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (12/31 bins)
- log: [LineMotion] frames: too little rain to measure (3/29 bins)
- log: [LineMotion] frames: 82°/52mph median of 3 x 20-min pairs (82°/52, 84°/52, 80°/42)
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":10,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":10.182,"dir":80,"gustKmh":10.182,"src":"KPNS","distMi":5.698362849591524,"at":1797780093073,"lat":30.4056538,"lon":-87.2327284},"wind":[10.182,80],"cur":{"t":6.85,"feels":4.846802137859878,"rh":66,"p":1023.1,"cloud":0,"gust":10.182,"obs":{"src":"KPNS","distMi":5.698362849591524,"ageMin":28.551183333333334,"modelFields":[],"at":1797780093073}},"hero":"Clear | Measured · KPNS · 6 mi · 29 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 10:00 · model run time not provided","stormCount":3,"version":"StormTracker v8.27"}
- scan dump a: 10 pts
- log: [FrameDiag] PNS tiles@32,52 (px>=20/>=30 per tile): 13:20 ERR,ERR,ERR,ERR | 13:30 ERR,ERR,ERR,ERR | 13:40 ERR,ERR,ERR,ERR | 13:50 ERR,ERR,ERR,ERR | 14:00 ERR,ERR,ERR,ERR | 14:10 ERR,ERR,ERR,ERR | 14:20 ERR,ERR,ERR,ERR | 14:30 ERR,ERR,ERR,ER
- log: [FrameDiag] LODGE tiles@33,50 (px>=20/>=30 per tile): 13:20 ERR,ERR,ERR,ERR | 13:30 ERR,ERR,ERR,ERR | 13:40 ERR,ERR,ERR,ERR | 13:50 ERR,ERR,ERR,ERR | 14:00 ERR,ERR,ERR,ERR | 14:10 ERR,ERR,ERR,ERR | 14:20 ERR,ERR,ERR,ERR | 14:30 ERR,ERR,ERR,
- sonar card text saved (3441 chars)

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-diag.png](222-w-main-st-pensacola-fl-phone-diag.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50643114920 · ref claude/storm-tracker-lightning-api-ogdk1k @ 789fc67d8d6499d6c06a794d2a5a0f69fc1901ad
