# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T18:00:12.374Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.2e3cad`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":72774,"maxDbz":55,"radarSource":"nexrad","wxSource":"AWC·KAJR [GFS+HRRR]","pill":"🚨 12 inbound","inboundMax":55,"directMax":55,"sfcObs":{"kmh":12.964,"dir":80,"gustKmh":12.964,"src":"KAJR","distMi":7.813215884847895,"at":1798048851638,"lat":34.607286,"lon":-83.506403},"wind":[12.964,80],"cur":{"t":13.6,"feels":13.599999999999998,"rh":99,"p":1008.5,"cloud":100,"gust":12.964,"obs":{"src":"KAJR","distMi":7.813215884847895,"ageMin":5.53875,"modelFields":[],"at":1798048851638}},"hero":"Light Rain | Measured · KAJR · 8 mi · 6 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":12005,"version":"StormTracker v8.41"}`
- seconds to data: 32
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 29°/48mph · LLJ 10°/29 · downwind(LINE) 36°/70 · upwind 53°/23
- radar scan finished
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0134 0.0134 0.0134 0.0134 0.0134 0.0134 0.0134 0.0134 0.0134 0.0134 0.0134 0.0137 0.0140 0.0143 0.0146 0.0149 0.0152 0.0155 0.0159 0.0162 0.0166 0.0176 0.0186 0.0197 0.0209 0.0221 0.0234 0.0248 0.0263 0.0279 0.0295 
- log: [ltg] WarPulse (shared): 43 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 47°/38mph median of 6 x 20-min pairs (42°/42@4394b, 42°/40@4483b, 39°/39@4773b, 52°/35@4966b, 85°/33@4977b, 83°/30@5059b)
- log: [LINE] warning motions unavailable: signal timed out
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":72774,"maxDbz":55,"radarSource":"nexrad","wxSource":"AWC·KAJR [GFS+HRRR]","pill":"🚨 12 inbound","inboundMax":55,"directMax":55,"sfcObs":{"kmh":12.964,"dir":80,"gustKmh":12.964,"src":"KAJR","distMi":7.813215884847895,"at":1798048851638,"lat":34.607286,"lon":-83.506403},"wind":[12.964,80],"cur":{"t":13.6,"feels":13.599999999999998,"rh":99,"p":1008.5,"cloud":100,"gust":12.964,"obs":{"src":"KAJR","distMi":7.813215884847895,"ageMin":5.53875,"modelFields":[],"at":1798048851638}},"hero":"Light Rain | Measured · KAJR · 8 mi · 6 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":12005,"version":"StormTracker v8.41"}
- scan dump a: 72774 pts
- log: [STcmp] {"T":"56.5°","FL":"56.5 °F","RH":"99%","DP":"56.3 °F","W":"8.1 mph","D":"E (80°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌧️ 💧100% 57° 46° m"}
- log: [STal] {"AL":[],"BAR":"⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 10:00 AM – Tomorrow 6:00 AM (Slight)"}
- sonar card text saved (4407 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🚨 12 inbound","inboundMax":55,"inboundN":12,"directN":104,"directMax":55,"windows":"10-108m/42dBZ/51c 271-339m/55dBZ/53c"}

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://api.weather.gov/stations/KTOC/observations/latest' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://api.weather.gov/stations/KGVL/observations/latest' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (17)**
- `FAIL net::ERR_ABORTED https://api.weather.gov/products/types/AFD/locations/GSP`
- `FAIL net::ERR_ABORTED https://api.weather.gov/stations/KAJR/observations/latest`
- `FAIL net::ERR_ABORTED https://api.weather.gov/alerts/active?point=34.6073,-83.5064`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28/forecast`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28`
- `FAIL net::ERR_FAILED https://api.weather.gov/stations/KTOC/observations/latest`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://api.weather.gov/alerts/active?event=Severe%20Thunderstorm%20Warning%2CTornado%20Warning%2CSpecial%20Marine%20Warning%2CSpecial%20Weather%20Statement`
- `FAIL net::ERR_ABORTED https://api.weather.gov/stations/K18A/observations/latest`
- `FAIL net::ERR_FAILED https://api.weather.gov/stations/KGVL/observations/latest`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28/forecast`
- `FAIL net::ERR_ABORTED https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51401023363 · ref claude/storm-tracker-lightning-api-ogdk1k @ 67990181070ea2947a4019107ae08e2ade63d107
