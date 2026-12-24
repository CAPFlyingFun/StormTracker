# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T09:17:44.644Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.2754a5`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":24827,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"⚠️ 4 inbound","inboundMax":43,"directMax":43,"sfcObs":{"kmh":13.888000000000002,"dir":224.99999999999997,"gustKmh":13.888000000000002,"src":"KAJR","distMi":7.959496767899916,"at":1798103880797,"lat":34.607286,"lon":-83.506403},"wind":[13.888000000000002,224.99999999999997],"cur":{"t":16.299999999999997,"feels":16.299999999999997,"rh":99,"p":1005.2,"cloud":100,"gust":13.888000000000002,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":63.01036666666667,"modelFields":[],"at":1798103880797}},"hero":"Rain | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 04:00 · model run time not provided","stormCount":6509,"version":"StormTracker v8.55"}`
- seconds to data: 22
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 47°/88mph · LLJ 51°/33 · downwind(LINE) 46°/142 · upwind 44°/54
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 52 min, returning 1 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0690 0.0746 0.0808 0.0656 0.0532 0.0432 0.0351 0.0285 0.0231 0.0187 0.0152 0.0124 0.0100 0.0111 0.0123 0.0136 0.0150 0.0166 0.0183 0.0203 0.0224 0.0248 0.0275 0.0231 0.0194 0.0164 0.0138 0.0116 0.0097 0.0082 0.0069 
- log: [LineMotion] rain itself (NEXRAD mosaic): 41°/80mph from 218 blocks, confidence 0.81 (not used)
- log: [ltg] WarPulse (shared): 14 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 41°/73mph median of 2 x 20-min pairs (40°/74@3881b, 43°/72@4210b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":24827,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"⚠️ 4 inbound","inboundMax":43,"directMax":43,"sfcObs":{"kmh":13.888000000000002,"dir":224.99999999999997,"gustKmh":13.888000000000002,"src":"KAJR","distMi":7.959496767899916,"at":1798103880797,"lat":34.607286,"lon":-83.506403},"wind":[13.888000000000002,224.99999999999997],"cur":{"t":16.299999999999997,"feels":16.299999999999997,"rh":99,"p":1005.2,"cloud":100,"gust":13.888000000000002,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":63.01036666666667,"modelFields":[],"at":1798103880797}},"hero":"Rain | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 04:00 · model run time not provided","stormCount":6509,"version":"StormTracker v8.55"}
- scan dump a: 24827 pts
- log: [STcmp] {"T":"61.3°","FL":"61.3 °F","RH":"99%","DP":"61.2 °F","W":"8.6 mph","D":"SW (225°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌦️ 💧20% 62° 31° NW"}
- log: [STal] {"AL":[],"BAR":"🌧️ Moderate rain heading your way from the SW (223°) at 70 mph. Strongest 39 dBZ. First cell center ETA ⏱️8m:24s (~3:27 AM). Might want to grab an um"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":11,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4185 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"⚠️ 4 inbound","inboundMax":43,"inboundN":12,"directN":61,"directMax":43,"windows":"7-14m/33dBZ/5c 69-145m/43dBZ/56c"}

**Console errors (17)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Failed to load resource: the server responded with a status of 404 ()`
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
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (11)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/climo/reports/261224_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51553818844 · ref claude/storm-tracker-lightning-api-ogdk1k @ d51dc65b63334bbe586a621c5dbe8999db58e4d8
