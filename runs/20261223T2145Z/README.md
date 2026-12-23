# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T21:44:09.740Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.c2f790`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":59827,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR + MET Norway · ⏳ Open-Meteo","pill":"🚨 2 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":10.192,"dir":65,"gustKmh":10.192,"src":"KAJR","distMi":7.959496767899916,"at":1798062267019,"lat":34.607286,"lon":-83.506403},"wind":[10.192,65],"cur":{"t":14.6,"feels":14.600000000000001,"rh":99,"p":1004.8,"cloud":100,"gust":10.192,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":69.44583333333334,"modelFields":[],"at":1798062267019}},"hero":"Fog | Measured · KAJR · 8 mi · 70 min ago | MET Norway · downloaded under 1m · valid from 2026-12-23 16:00 · model run time not provided · estimated: condition estimated from cloud cover","stormCount":10541,"version":"StormTracker v8.46"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 44°/59mph · LLJ 355°/27 · downwind(LINE) 56°/102 · upwind 71°/46
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [ltg] WarPulse (shared): 118 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 63°/46mph median of 6 x 20-min pairs (61°/48@4231b, 67°/37@4291b, 82°/37@4435b, 58°/52@4358b, 64°/45@4094b, 64°/49@3874b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":59827,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR + MET Norway · ⏳ Open-Meteo","pill":"🚨 2 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":10.192,"dir":65,"gustKmh":10.192,"src":"KAJR","distMi":7.959496767899916,"at":1798062267019,"lat":34.607286,"lon":-83.506403},"wind":[10.192,65],"cur":{"t":14.6,"feels":14.600000000000001,"rh":99,"p":1004.8,"cloud":100,"gust":10.192,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":69.44583333333334,"modelFields":[],"at":1798062267019}},"hero":"Fog | Measured · KAJR · 8 mi · 70 min ago | MET Norway · downloaded under 1m · valid from 2026-12-23 16:00 · model run time not provided · estimated: condition estimated from cloud cover","stormCount":10541,"version":"StormTracker v8.46"}
- scan dump a: 59827 pts
- log: [STcmp] {"T":"58.3°","FL":"58.3 °F","RH":"99%","DP":"58.1 °F","W":"6.3 mph","D":"ENE (65°)","G":"None reported","TD":"10 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 62° 57° N"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"⚠️ NWS: Flood Watch in effect│🌧️ Moderate rain moving toward you (35 dBZ). ETA ⏱️1h:22m:33s (~5:07 PM). · 🟡 318 near-miss (6-12 mi) · 🔵 1483 tracki"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":58,"lastNewAlert":"2026-12-23T21:34:56.777Z","scanEveryMin":5}
- sonar card text saved (3819 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR + MET Norway · ⏳ Open-Meteo","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🚨 2 inbound","inboundMax":42,"inboundN":12,"directN":69,"directMax":42,"windows":"81-86m/25dBZ/2c 107-116m/25dBZ/4c 127-176m/42dBZ/37c 179-184m/25dBZ/2c 192-209m/42dBZ/7c 218-249m/42dBZ/17c"}

**Console errors (12)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Failed to load resource: the server responded with a status of 429 (Too Many Requests)`
- `Failed to load resource: the server responded with a status of 429 (Too Many Requests)`
- `Failed to load resource: the server responded with a status of 429 (Too Many Requests)`
- `Failed to load resource: the server responded with a status of 429 (Too Many Requests)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607&longitude=-83.506&hourly=temperature_2m,dew_point_2m,pressure_msl,wind_speed_10m,wind_direction_10m,precipitation&past_hours=12&forecast_hours=72&wind_speed_unit=mph&timezone=GMT → {"reason":"Daily API request limit exceeded. Please try again tomorrow.","error":true}`
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temperature_unit → {"error":true,"reason":"Daily API request limit exceeded. Please try again tomorrow."}`
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temperature_unit → {"reason":"Daily API request limit exceeded. Please try again tomorrow.","error":true}`
- `429 https://api.open-meteo.com/v1/forecast?latitude=44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,4 → {"error":true,"reason":"Daily API request limit exceeded. Please try again tomorrow."}`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/1/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPo`
- `FAIL net::ERR_ABORTED https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/3/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPo`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51445120021 · ref claude/storm-tracker-lightning-api-ogdk1k @ 811fdf3cecd4133e266fc2ac1a97d32e78575bad
