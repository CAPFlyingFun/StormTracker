# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T18:32:44.009Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.caf9cd`
- **500** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `<!DOCTYPE html> <html lang="en"> <head> <meta charset="UTF-8" /> <meta name="robots" content="noindex,nofollow,noarchive" /> <title>An Error Occurred: Internal Server Error</title> <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 128 128%22><text y`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":28906,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":8.256,"dir":65,"gustKmh":8.256,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798050800940,"lat":34.607286,"lon":-83.506403},"wind":[8.256,65],"cur":{"t":12.85,"feels":12.849999999999998,"rh":100,"p":1008.2,"cloud":100,"gust":8.256,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":58.03126666666667,"modelFields":[],"at":1798050800941}},"hero":"Light–moderate rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 58 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":9636,"version":"StormTracker v8.41"}`
- seconds to data: 33
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 30°/48mph · LLJ 24°/24 · downwind(LINE) 32°/73 · upwind 36°/24
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0615 0.0633 0.0651 0.0670 0.0690 0.0710 0.0730 0.0752 0.0720 0.0690 0.0660 0.0633 0.0606 0.0580 0.0556 0.0532 0.0510 0.0488 0.0510 0.0532 0.0556 0.0580 0.0606 0.0633 0.0660 0.0690 0.0720 0.0752 0.0725 0.0700 0.0675 
- radar scan finished
- log: [ltg] WarPulse (shared): 29 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 39°/42mph median of 6 x 20-min pairs (39°/42@3840b, 43°/43@4170b, 42°/40@4233b, 37°/44@4271b, 39°/43@4340b, 35°/41@4607b)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":28906,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":8.256,"dir":65,"gustKmh":8.256,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798050800940,"lat":34.607286,"lon":-83.506403},"wind":[8.256,65],"cur":{"t":12.85,"feels":12.849999999999998,"rh":100,"p":1008.2,"cloud":100,"gust":8.256,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":58.03126666666667,"modelFields":[],"at":1798050800941}},"hero":"Light–moderate rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 58 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":9636,"version":"StormTracker v8.41"}
- scan dump a: 28906 pts
- log: [STcmp] {"T":"55.1°","FL":"55.1 °F","RH":"100%","DP":"55.1 °F","W":"5.1 mph","D":"ENE (65°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌧️ 💧100% 57° 46° m"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"🌊 NWS: Flood Watch — in effect — ends in 23h:26m:20s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 10:00 AM –"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":43,"lastNewAlert":null,"scanEveryMin":5}
- sonar card text saved (4078 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":42,"inboundN":12,"directN":57,"directMax":42,"windows":"0-43m/42dBZ/29c 47-65m/35dBZ/10c 67-78m/25dBZ/4c 292-320m/30dBZ/9c 322-329m/25dBZ/2c"}

**Console errors (10)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://api.weather.gov/gridpoints/GSP/25,28' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (9)**
- `FAIL net::ERR_FAILED https://api.weather.gov/gridpoints/GSP/25,28`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28/forecast`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28/forecast`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51407762464 · ref claude/storm-tracker-lightning-api-ogdk1k @ fbb4d0c3a8dfb83a0ebd13250f5cfc2faf1c3ae1
