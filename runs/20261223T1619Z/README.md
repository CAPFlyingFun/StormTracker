# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T16:18:24.008Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.430c90`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":82156,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":8.33,"dir":95,"gustKmh":8.33,"src":"KAJR","distMi":7.959496767899916,"at":1798042715166,"lat":34.607286,"lon":-83.506403},"wind":[8.33,95],"cur":{"t":12.3,"feels":12.3,"rh":95,"p":1010.6,"cloud":100,"gust":8.33,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":63.581466666666664,"modelFields":[],"at":1798042715166}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 64 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 11:00 · model run time not provided","stormCount":13763,"version":"StormTracker v8.40"}`
- seconds to data: 27
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] frames (NEXRAD mosaic): 40°/37mph median of 6 x 20-min pairs (39°/39@5362b, 40°/38@5481b, 41°/38@5225b, 46°/31@5364b, 45°/30@5415b, 31°/32@5360b)
- log: [Corfidi] mean 38°/51mph · LLJ 5°/20 · downwind(LINE) 46°/86 · upwind 56°/36
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0548 0.0597 0.0651 0.0656 0.0660 0.0665 0.0670 0.0675 0.0680 0.0685 0.0690 0.0695 0.0700 0.0705 0.0710 0.0715 0.0720 0.0725 0.0730 0.0736 0.0741 0.0746 0.0752 0.0757 0.0763 0.0768 0.0774 0.0779 0.0785 0.0791 0.0796 
- log: [ltg] WarPulse (shared): 5 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":82156,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":8.33,"dir":95,"gustKmh":8.33,"src":"KAJR","distMi":7.959496767899916,"at":1798042715166,"lat":34.607286,"lon":-83.506403},"wind":[8.33,95],"cur":{"t":12.3,"feels":12.3,"rh":95,"p":1010.6,"cloud":100,"gust":8.33,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":63.581466666666664,"modelFields":[],"at":1798042715166}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 64 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 11:00 · model run time not provided","stormCount":13763,"version":"StormTracker v8.40"}
- scan dump a: 82156 pts
- log: [STcmp] {"T":"54.1°","FL":"54.1 °F","RH":"95%","DP":"52.7 °F","W":"5.2 mph","D":"E (95°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 60° 46° N"}
- sonar card text saved (4143 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟢 12 inbound","inboundMax":35,"inboundN":12,"directN":107,"directMax":35,"windows":"0-164m/35dBZ/60c 167-191m/35dBZ/10c 193-206m/30dBZ/5c 209-222m/30dBZ/5c 224-233m/25dBZ/3c 235-238m/25dBZ/1c 240-248m/25dBZ/3c 291-327m/35dBZ/18c 329-336m/30dBZ/2c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (5)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51379682037 · ref claude/storm-tracker-lightning-api-ogdk1k @ e2e7a89b7f5cd863759421f346e93a9242cec7f2
