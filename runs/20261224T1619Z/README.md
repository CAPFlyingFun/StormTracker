# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T16:18:09.168Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.cfaf03`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":19564,"maxDbz":52,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR + MET Norway · ⏳ Open-Meteo","pill":"🌧️ inbound","inboundMax":28,"directMax":28,"sfcObs":{"kmh":16.668,"dir":260,"gustKmh":16.668,"src":"KAJR","distMi":7.813215884847895,"at":1798129106832,"lat":34.607286,"lon":-83.506403},"wind":[16.668,260],"cur":{"t":8.35,"feels":5.682462063232458,"rh":91,"p":1010.9,"cloud":44,"gust":16.668,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":63.445816666666666,"modelFields":[],"at":1798129106832}},"hero":"Partly Cloudy | Measured · KTOC+KAJR · 12 mi · 64 min ago | MET Norway · downloaded under 1m · valid from 2026-12-24 11:00 · model run time not provided · estimated: condition estimated from cloud cover","stormCount":5514,"version":"StormTracker v8.56"}`
- seconds to data: 31
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/91mph · LLJ 76°/39 · downwind(LINE) 38°/149 · upwind 26°/60
- log: [Pirate] next hour: Light rain ending in 32 min. · cache miss
- log: [Pirate] minutes in/h: 0.0234 0.0254 0.0275 0.0263 0.0252 0.0241 0.0231 0.0221 0.0212 0.0203 0.0194 0.0186 0.0178 0.0173 0.0168 0.0164 0.0159 0.0154 0.0150 0.0146 0.0142 0.0138 0.0134 0.0107 0.0086 0.0068 0.0055 0.0044 0.0035 0.0026 0.0014 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] rain itself (RainViewer): 37°/80mph from 166 blocks, confidence 0.79
- log: [LineMotion] frames (RainViewer): 31°/84mph median of 6 x 20-min pairs (30°/94@1548b, 32°/81@1895b, 32°/86@2244b, 33°/78@2480b, 30°/82@2583b, 29°/85@3001b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 4 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":19564,"maxDbz":52,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR + MET Norway · ⏳ Open-Meteo","pill":"🌧️ inbound","inboundMax":28,"directMax":28,"sfcObs":{"kmh":16.668,"dir":260,"gustKmh":16.668,"src":"KAJR","distMi":7.813215884847895,"at":1798129106832,"lat":34.607286,"lon":-83.506403},"wind":[16.668,260],"cur":{"t":8.35,"feels":5.682462063232458,"rh":91,"p":1010.9,"cloud":44,"gust":16.668,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":63.445816666666666,"modelFields":[],"at":1798129106832}},"hero":"Partly Cloudy | Measured · KTOC+KAJR · 12 mi · 64 min ago | MET Norway · downloaded under 1m · valid from 2026-12-24 11:00 · model run time not provided · estimated: condition estimated from cloud cover","stormCount":5514,"version":"StormTracker v8.56"}
- scan dump a: 19564 pts
- log: [STcmp] {"T":"47.0°","FL":"42.2 °F","RH":"91%","DP":"44.6 °F","W":"10.4 mph","D":"W (260°)","G":"None reported","TD":"10 DAYS swipe ← · tap a day Today 12/24 ☁️ 💧8% 47° 31° NWS "}
- log: [STal] {"AL":[],"BAR":"🌧️ Moderate rain heading your way from the SW (223°) at 65 mph. Strongest 32 dBZ. First cell center ETA ⏱️0m:29s (~10:19 AM). Might want to grab an u"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":13,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4165 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR + MET Norway · ⏳ Open-Meteo","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":28,"inboundN":5,"directN":5,"directMax":28,"windows":"0-2m/26dBZ/1c 4-14m/28dBZ/4c"}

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

**Failed requests (11)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607&longitude=-83.506&hourly=temperature_2m,dew_point_2m,pressure_msl,wind_speed_10m,wind_direction_10m,precipitation&past_hours=12&forecast_hours=72&wind_speed_unit=mph&timezone=GMT → {"reason":"Daily API request limit exceeded. Please try again tomorrow.","error":true}`
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temperature_unit → {"error":true,"reason":"Daily API request limit exceeded. Please try again tomorrow."}`
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temperature_unit → {"reason":"Daily API request limit exceeded. Please try again tomorrow.","error":true}`
- `429 https://api.open-meteo.com/v1/forecast?latitude=44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,4 → {"reason":"Daily API request limit exceeded. Please try again tomorrow.","error":true}`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-24T14:53:26Z&end=2026-12-24T16:18:26Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51623097148 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
