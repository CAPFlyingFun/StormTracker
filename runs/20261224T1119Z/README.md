# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T11:17:49.489Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.2e53c3`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":17503,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":15.661999999999999,"dir":250,"gustKmh":15.661999999999999,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798111111079,"lat":34.607286,"lon":-83.506403},"wind":[15.661999999999999,250],"cur":{"t":10.6,"feels":10.6,"rh":86,"p":1007.05,"cloud":100,"gust":15.661999999999999,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":23.285816666666665,"modelFields":[],"at":1798111111079}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 23 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 06:00 · model run time not provided","stormCount":4747,"version":"StormTracker v8.55"}`
- seconds to data: 33
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/91mph · LLJ 50°/35 · downwind(LINE) 46°/147 · upwind 44°/56
- log: [Pirate] next hour: Drizzle ending in 2 min, returning 21 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0007 0.0003 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0005 0.0013 0.0025 0.0034 0.0042 0.0052 0.0065 0.0081 
- log: [LineMotion] rain itself (NEXRAD mosaic): 38°/79mph from 144 blocks, confidence 0.83 (not used)
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 41°/64mph median of 3 x 20-min pairs (82°/15@2419b, 41°/64@2441b, 39°/73@2676b)
- log: [ltg] WarPulse (shared): 6 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":17503,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":15.661999999999999,"dir":250,"gustKmh":15.661999999999999,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798111111079,"lat":34.607286,"lon":-83.506403},"wind":[15.661999999999999,250],"cur":{"t":10.6,"feels":10.6,"rh":86,"p":1007.05,"cloud":100,"gust":15.661999999999999,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":23.285816666666665,"modelFields":[],"at":1798111111079}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 23 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 06:00 · model run time not provided","stormCount":4747,"version":"StormTracker v8.55"}
- scan dump a: 17503 pts
- log: [STcmp] {"T":"51.1°","FL":"51.1 °F","RH":"86%","DP":"46.9 °F","W":"9.7 mph","D":"WSW (250°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ 💧8% 62° 31° NWS "}
- log: [STal] {"AL":[],"BAR":"🌧️ Light rain heading your way from the SW (223°) at 72 mph. Strongest 26 dBZ. Possible ETA ~6:36 AM (may shift). Might want to grab an umbrella! ☂️ "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":28,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4223 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KGVL+KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (9)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (8)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/climo/reports/261224_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51573677747 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
