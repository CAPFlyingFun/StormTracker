# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-29T21:21:38.818Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.9c80f1`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":210,"maxDbz":38,"radarSource":"nexrad","wxSource":"NWS·K18A+AWC·KAJR + MET Norway · ⏳ Open-Meteo","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":13.89,"dir":310,"gustKmh":29.632,"src":"K18A+KAJR","distMi":28.246073545374337,"at":1798579317798,"lat":34.607286,"lon":-83.506403},"wind":[13.89,310],"cur":{"t":6.6,"feels":3.9018660792902438,"rh":55,"p":1015.3,"cloud":100,"gust":29.632,"obs":{"src":"K18A+KAJR","distMi":28.246073545374337,"ageMin":66.96328333333334,"modelFields":[],"at":1798579317798}},"hero":"Overcast | Measured · K18A+KAJR · 28 mi · 67 min ago | MET Norway · downloaded under 1m · valid from 2026-12-29 16:00 · model run time not provided · estimated: condition estimated from cloud cover","stormCount":87,"version":"StormTracker v8.73"}`
- seconds to data: 38
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 104°/75mph · LLJ 134°/34 · downwind(LINE) 96°/122 · upwind 84°/49
- log: [Pirate] next hour: No precipitation for the hour. · cache hit
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] rain itself (RainViewer): not measured (not used)
- log: [LineMotion] frames: too little rain to measure (2/1 bins)
- log: [LineMotion] frames: too little rain to measure (4/5 bins)
- log: [LineMotion] frames: too little rain to measure (2/2 bins)
- log: [LineMotion] frames: too little rain to measure (1/4 bins)
- log: [LineMotion] frames: too little rain to measure (1/2 bins)
- log: [LineMotion] frames: too little rain to measure (0/1 bins)
- log: [LineMotion] frames (RainViewer): 94°/24mph median of 3 x 20-min pairs (94°/24@286b, 91°/43@277b, 114°/26@286b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":210,"maxDbz":38,"radarSource":"nexrad","wxSource":"NWS·K18A+AWC·KAJR + MET Norway · ⏳ Open-Meteo","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":13.89,"dir":310,"gustKmh":29.632,"src":"K18A+KAJR","distMi":28.246073545374337,"at":1798579317798,"lat":34.607286,"lon":-83.506403},"wind":[13.89,310],"cur":{"t":6.6,"feels":3.9018660792902438,"rh":55,"p":1015.3,"cloud":100,"gust":29.632,"obs":{"src":"K18A+KAJR","distMi":28.246073545374337,"ageMin":66.96328333333334,"modelFields":[],"at":1798579317798}},"hero":"Overcast | Measured · K18A+KAJR · 28 mi · 67 min ago | MET Norway · downloaded under 1m · valid from 2026-12-29 16:00 · model run time not provided · estimated: condition estimated from cloud cover","stormCount":87,"version":"StormTracker v8.73"}
- scan dump a: 210 pts
- log: [STcmp] {"T":"43.9°","FL":"39.0 °F","RH":"55%","DP":"28.8 °F","W":"8.6 mph","D":"NW (310°)","G":"18.4 mph","TD":"10 DAYS swipe ← · tap a day Today 12/29 🌤️ 💧0% 44° 26° NWS"}
- log: [STal] {"AL":[],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 58 cells further out: ⚪ 58 distant (48+ mi)."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":19,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":15}
- sonar card text saved (3512 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·K18A+AWC·KAJR + MET Norway · ⏳ Open-Meteo","obs":true,"sfc":"K18A+KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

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
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temperature_unit → {"error":true,"reason":"Daily API request limit exceeded. Please try again tomorrow."}`
- `429 https://api.open-meteo.com/v1/forecast?latitude=44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,4 → {"error":true,"reason":"Daily API request limit exceeded. Please try again tomorrow."}`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-29T19:56:57Z&end=2026-12-29T21:21:57Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-29T21:02:49Z&end=2026-12-29T21:22:49Z`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52616408505 · ref claude/storm-tracker-lightning-api-ogdk1k @ 7b9afc65271677932c351bb2a75c525070a134f0
