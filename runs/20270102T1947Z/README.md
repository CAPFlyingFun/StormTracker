# StormTracker play-test

- target: **branch** (http://127.0.0.1:42689/StormTracker/)
- started: 2027-01-02T19:45:50.280Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.85877b`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## Montgomery, AL · phone

- state: `{"lat":32.3777111,"lon":-86.3090775,"scanRadius":200,"rawScanPts":769,"maxDbz":44,"radarSource":"nexrad","wxSource":"NWS·KMGM+AWC·KMGM [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":29,"directMax":29,"sfcObs":{"kmh":9.256,"dir":250,"gustKmh":9.256,"src":"KMGM","distMi":7.874339073830522,"at":1798919179188,"lat":32.3777111,"lon":-86.3090775},"wind":[9.256,250],"cur":{"t":13.95,"feels":13.95,"rh":94,"p":1020.1,"cloud":100,"gust":9.256,"obs":{"src":"KMGM","distMi":7.874339073830522,"ageMin":26.073966666666667,"modelFields":[],"at":1798919179189}},"hero":"Light Rain, Mist | Measured · KMGM · 8 mi · 26 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-02 14:00 · model run time not provided","stormCount":276,"version":"StormTracker v8.84"}`
- seconds to data: 31
- tapped suggestion: Montgomery Montgomery County, Alabama
- log: [LineMotion] rain itself (NEXRAD mosaic): 112°/21mph from 50 blocks, confidence 0.9 · winds not loaded yet
- log: [Corfidi] mean 118°/42mph · LLJ 104°/27 · downwind(LINE) 125°/58 · upwind 140°/17
- log: [LineMotion] frames (NEXRAD mosaic): 116°/24mph median of 6 x 20-min pairs (113°/25@200b, 114°/25@209b, 117°/26@245b, 117°/23@269b, 121°/22@246b, 123°/25@254b)
- radar scan finished
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: Drizzle ending in 4 min. · cache miss
- log: [Pirate] minutes in/h: 0.0019 0.0012 0.0007 0.0003 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- state {"lat":32.3777111,"lon":-86.3090775,"scanRadius":200,"rawScanPts":769,"maxDbz":44,"radarSource":"nexrad","wxSource":"NWS·KMGM+AWC·KMGM [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":29,"directMax":29,"sfcObs":{"kmh":9.256,"dir":250,"gustKmh":9.256,"src":"KMGM","distMi":7.874339073830522,"at":1798919179188,"lat":32.3777111,"lon":-86.3090775},"wind":[9.256,250],"cur":{"t":13.95,"feels":13.95,"rh":94,"p":1020.1,"cloud":100,"gust":9.256,"obs":{"src":"KMGM","distMi":7.874339073830522,"ageMin":26.073966666666667,"modelFields":[],"at":1798919179189}},"hero":"Light Rain, Mist | Measured · KMGM · 8 mi · 26 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-02 14:00 · model run time not provided","stormCount":276,"version":"StormTracker v8.84"}
- scan dump a: 769 pts
- log: [STcmp] {"T":"57.1°","FL":"57.1 °F","RH":"94%","DP":"55.4 °F","W":"5.8 mph","D":"WSW (250°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 1/2 🌦️ 💧60% 63° 53° NWS "}
- log: [STal] {"AL":[],"BAR":"🌦️ Light precipitation approaching — moderate rain inbound (31 dBZ max). First cell center ETA ⏱️1h:12m:18s (~2:59 PM). Nothing severe, but stay dry!"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":21,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":10}
- sonar card text saved (3937 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KMGM+AWC·KMGM [GFS+HRRR]","obs":true,"sfc":"KMGM"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":29,"inboundN":1,"directN":1,"directMax":29,"windows":"71-75m/29dBZ/1c"}

**Console errors (9)**
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:42689' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:42689' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:42689' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=31.38,-87.31,33.38,-85.31' from origin 'http://127.0.0.1:42689' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (7)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=31.38,-87.31,33.38,-85.31`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=31.38,-87.31,33.38,-85.31`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-86.8091,31.8777,-85.8091,32.8777&parameterCd=00065&siteStatus=active&siteType=ST`

![montgomery-al-phone-00-landing.png](montgomery-al-phone-00-landing.png)
![montgomery-al-phone-01-suggestions.png](montgomery-al-phone-01-suggestions.png)
![montgomery-al-phone-10-weather.png](montgomery-al-phone-10-weather.png)
![montgomery-al-phone-20-sonar-200mi.png](montgomery-al-phone-20-sonar-200mi.png)
![montgomery-al-phone-stcmp.png](montgomery-al-phone-stcmp.png)
![montgomery-al-phone-21-sonar-card.png](montgomery-al-phone-21-sonar-card.png)
![montgomery-al-phone-10-storms.png](montgomery-al-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/53348603645 · ref claude/storm-tracker-lightning-api-ogdk1k @ 99ca7d3a671f9cb708790c2dee4e16b14a9cda40
