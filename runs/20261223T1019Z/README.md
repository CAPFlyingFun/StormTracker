# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T10:18:09.736Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.bfaade`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":46632,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR + MET Norway · ⏳ Open-Meteo","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":8.41,"dir":60,"gustKmh":14.816,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798021112988,"lat":34.607286,"lon":-83.506403},"wind":[8.41,60],"cur":{"t":9.65,"feels":8.524275274466156,"rh":100,"p":1013.6,"cloud":100,"gust":14.816,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":23.547583333333332,"modelFields":[],"at":1798021112988}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 24 min ago | MET Norway · downloaded under 1m · valid from 2026-12-23 05:00 · model run time not provided · estimated: condition estimated from cloud cover","stormCount":8477,"version":"StormTracker v8.39"}`
- seconds to data: 22
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 19°/49mph · LLJ 334°/48 · downwind(LINE) 47°/72 · upwind 85°/37
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.1888 0.1770 0.1659 0.1578 0.1500 0.1426 0.1356 0.1290 0.1226 0.1166 0.1109 0.1054 0.1003 0.1032 0.1062 0.1093 0.1125 0.1158 0.1192 0.1226 0.1262 0.1299 0.1337 0.1468 0.1612 0.1770 0.1944 0.2134 0.2343 0.2573 0.2826 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 23°/41mph median of 6 x 20-min pairs (21°/44@4340b, 26°/43@4417b, 26°/43@4262b, 24°/39@4053b, 20°/37@3954b, 24°/41@3710b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":46632,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR + MET Norway · ⏳ Open-Meteo","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":8.41,"dir":60,"gustKmh":14.816,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798021112988,"lat":34.607286,"lon":-83.506403},"wind":[8.41,60],"cur":{"t":9.65,"feels":8.524275274466156,"rh":100,"p":1013.6,"cloud":100,"gust":14.816,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":23.547583333333332,"modelFields":[],"at":1798021112988}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 24 min ago | MET Norway · downloaded under 1m · valid from 2026-12-23 05:00 · model run time not provided · estimated: condition estimated from cloud cover","stormCount":8477,"version":"StormTracker v8.39"}
- scan dump a: 46632 pts
- log: [STcmp] {"T":"49.4°","FL":"47.3 °F","RH":"100%","DP":"49.4 °F","W":"5.2 mph","D":"ENE (60°)","G":"9.2 mph","TD":"10 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 62° 48° N"}
- sonar card text saved (3753 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR + MET Norway · ⏳ Open-Meteo","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":45,"inboundN":12,"directN":94,"directMax":45,"windows":"0-140m/45dBZ/72c 141-144m/25dBZ/1c 227-240m/25dBZ/6c 244-252m/25dBZ/4c"}

**Console errors (18)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 429 (Too Many Requests)`
- `Failed to load resource: the server responded with a status of 429 (Too Many Requests)`
- `Failed to load resource: the server responded with a status of 429 (Too Many Requests)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (13)**
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607&longitude=-83.506&hourly=temperature_2m,dew_point_2m,pressure_msl,wind_speed_10m,wind_direction_10m,precipitation&past_hours=12&forecast_hours=72&wind_speed_unit=mph&timezone=GMT → {"reason":"Daily API request limit exceeded. Please try again tomorrow.","error":true}`
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temperature_unit → {"error":true,"reason":"Daily API request limit exceeded. Please try again tomorrow."}`
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temperature_unit → {"reason":"Daily API request limit exceeded. Please try again tomorrow.","error":true}`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/climo/reports/261223_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51307440723 · ref claude/storm-tracker-lightning-api-ogdk1k @ b1b21ecb3db10d9725164d397287dbaf0ad89f42
