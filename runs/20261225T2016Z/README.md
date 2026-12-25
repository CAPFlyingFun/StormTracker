# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-25T20:15:54.169Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.bb8404`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":17,"maxDbz":34,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR + MET Norway · ⏳ Open-Meteo","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":15.75,"dir":270,"gustKmh":25.928,"src":"KAJR","distMi":7.959496767899916,"at":1798229772322,"lat":34.607286,"lon":-83.506403},"wind":[15.75,270],"cur":{"t":5.65,"feels":2.4557570442400904,"rh":24,"p":1024.8,"cloud":0,"gust":25.928,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.20186666666667,"modelFields":[],"at":1798229772322}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | MET Norway · downloaded under 1m · valid from 2026-12-25 15:00 · model run time not provided · estimated: condition estimated from cloud cover","stormCount":8,"version":"StormTracker v8.67"}`
- seconds to data: 19
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] rain itself (NEXRAD mosaic): not measured (not used) · winds not loaded yet
- log: [LineMotion] frames: too little rain to measure (1/3 bins)
- log: [LineMotion] frames: too little rain to measure (1/3 bins)
- log: [LineMotion] frames: too little rain to measure (3/1 bins)
- log: [LineMotion] frames: too little rain to measure (3/1 bins)
- log: [LineMotion] frames: too little rain to measure (3/3 bins)
- log: [LineMotion] frames: too little rain to measure (2/3 bins)
- log: [LineMotion] frames (NEXRAD mosaic): no clear movement (144°/0@50b, 350°/0@49b, 203°/1@48b, 155°/1@48b, 15°/2@56b, 150°/1@51b), not measured
- log: [Corfidi] mean 118°/60mph · LLJ 117°/23 · downwind(LINE) 118°/96 · upwind 119°/36
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":17,"maxDbz":34,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR + MET Norway · ⏳ Open-Meteo","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":15.75,"dir":270,"gustKmh":25.928,"src":"KAJR","distMi":7.959496767899916,"at":1798229772322,"lat":34.607286,"lon":-83.506403},"wind":[15.75,270],"cur":{"t":5.65,"feels":2.4557570442400904,"rh":24,"p":1024.8,"cloud":0,"gust":25.928,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.20186666666667,"modelFields":[],"at":1798229772322}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | MET Norway · downloaded under 1m · valid from 2026-12-25 15:00 · model run time not provided · estimated: condition estimated from cloud cover","stormCount":8,"version":"StormTracker v8.67"}
- scan dump a: 17 pts
- log: [STcmp] {"T":"42.2°","FL":"36.4 °F","RH":"24%","DP":"7.9 °F","W":"9.8 mph","D":"W (270°)","G":"16.1 mph","TD":"10 DAYS swipe ← · tap a day Today 12/25 ☀️ 💧0% 42° 29° NWS "}
- log: [STal] {"AL":[],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 2 cells further out: ⚪ 2 distant (48+ mi)."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":14,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3002 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR + MET Norway · ⏳ Open-Meteo","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (18)**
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
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (14)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temperature_unit → {"reason":"Daily API request limit exceeded. Please try again tomorrow.","error":true}`
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temperature_unit → {"error":true,"reason":"Daily API request limit exceeded. Please try again tomorrow."}`
- `429 https://api.open-meteo.com/v1/forecast?latitude=34.607&longitude=-83.506&hourly=temperature_2m,dew_point_2m,pressure_msl,wind_speed_10m,wind_direction_10m,precipitation&past_hours=12&forecast_hours=72&wind_speed_unit=mph&timezone=GMT → {"error":true,"reason":"Daily API request limit exceeded. Please try again tomorrow."}`
- `429 https://api.open-meteo.com/v1/forecast?latitude=44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,43.407,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,42.307,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,41.207,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,40.107,4 → {"reason":"Daily API request limit exceeded. Please try again tomorrow.","error":true}`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51842073521 · ref claude/storm-tracker-lightning-api-ogdk1k @ 8e2c65b8db860a3afe69c42905c23d860951e35d
