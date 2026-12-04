# StormTracker play-test

- target: **branch** (http://127.0.0.1:46453/StormTracker/)
- started: 2026-12-04T10:07:40.766Z
- note: accuracy watch 2026-12-05 00:00-09:00 CST: hourly snapshot (baseline retake)

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":13311,"maxDbz":55,"radarSource":"nexrad","stormCount":4951,"version":"StormTracker v7.65"}`
- seconds to data: 25
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- log: [LineMotion] frames: 60°/7mph r=0.9 over 50min (1013 bins)
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":13311,"maxDbz":55,"radarSource":"nexrad","stormCount":4951,"version":"StormTracker v7.65"}
- log: [Fronts] meteogram failed: customer-api.open-meteo.com HTTP 401
- log: [Fronts] pressure grid failed: customer-api.open-meteo.com HTTP 401
- log: [Fronts] meteogram failed: customer-api.open-meteo.com HTTP 401
- log: [Fronts] pressure grid failed: customer-api.open-meteo.com HTTP 401
- no meteogram
- scan dump a: 13311 pts
- log: [Fronts] meteogram failed: customer-api.open-meteo.com HTTP 401
- log: [Fronts] pressure grid failed: customer-api.open-meteo.com HTTP 401
- tab radar: {"active":"radar","vis":"page-radar","w":393,"desk":false}
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}

**Console errors (29)**
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22' from origin 'http://127.0.0.1:46453' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:46453' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:46453' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:46453' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22' from origin 'http://127.0.0.1:46453' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 401 (Unauthorized)`
- `Failed to load resource: the server responded with a status of 401 (Unauthorized)`
- `Failed to load resource: the server responded with a status of 401 (Unauthorized)`
- `Failed to load resource: the server responded with a status of 401 (Unauthorized)`
- `Failed to load resource: the server responded with a status of 401 (Unauthorized)`
- `Failed to load resource: net::ERR_TIMED_OUT`
- `Failed to load resource: net::ERR_TIMED_OUT`
- `Failed to load resource: the server responded with a status of 401 (Unauthorized)`
- `Failed to load resource: the server responded with a status of 401 (Unauthorized)`
- `Failed to load resource: the server responded with a status of 401 (Unauthorized)`
- `Failed to load resource: net::ERR_TIMED_OUT`
- `Failed to load resource: net::ERR_TIMED_OUT`
- `Failed to load resource: the server responded with a status of 401 (Unauthorized)`

**Failed requests (46)**
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `404 https://www.spc.noaa.gov/climo/reports/261204_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,w`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,w`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=wind_speed_10m%2Cwind_direction_10m%2Cwind_speed_925hPa%2Cwind_direction`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=wind_speed_10m%2Cwind_direction_10m%2Cwind_speed_925hPa%2Cwind_direction_925hPa%2Cwind_speed_850hPa%2Cwind_direction_850hPa%2Cwind_speed_700hPa%2Cwind_direction_700hPa%2Cwind_speed_500hPa%2Cwind_direction_500hPa%2Cwind_speed_300hPa%2Cwind_direction_300hPa&wind_speed_unit=ms&forecast_days=1&timezone=auto → {"error":true,"reason":"API key required. Please add &apikey= to the URL."}`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&daily=precipitation_sum&past_days=30&forecast_days=0&timezone=auto`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421&longitude=-87.217&hourly=temperature_2m,dew_point_2m,pressure_msl,wind_speed_10m,wind_direction_10m,preci`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=30.421&longitude=-87.217&hourly=temperature_2m,dew_point_2m,pressure_msl,wind_speed_10m,wind_direction_10m,precipitation&past_hours=12&forecast_hours=72&wind_speed_unit=mph&timezone=GMT → {"error":true,"reason":"API key required. Please add &apikey= to the URL."}`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/elevation?latitude=30.0713,30.0713,30.0713,30.0713,30.0713,30.0713,30.0713,30.0713,30.0713,30.1588,30.1588,30.1588,30.1588,30.1588`
- `FAIL net::ERR_ABORTED https://rucsoundings.noaa.gov/get_soundings.cgi?data_source=GFS&latest=latest&n_hrs=1&fcst_len=shortest&airport=30.4213,-87.2169&start=latest&text=Ascii%20text%`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921 → {"error":true,"reason":"API key required. Please add &apikey= to the URL."}`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,w`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,w`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,w`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,w`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temper → {"reason":"API key required. Please add &apikey= to the URL.","error":true}`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temper → {"error":true,"reason":"API key required. Please add &apikey= to the URL."}`
- `FAIL net::ERR_TIMED_OUT https://api.open-meteo.com/v1/forecast?latitude=40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,`
- `FAIL net::ERR_TIMED_OUT https://api.open-meteo.com/v1/forecast?latitude=30.421&longitude=-87.217&hourly=temperature_2m,dew_point_2m,pressure_msl,wind_speed_10m,wind_direction_10m,preci`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=wind_speed_10m%2Cwind_direction_10m%2Cwind_speed_925hPa%2Cwind_direction`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=30.421&longitude=-87.217&hourly=temperature_2m,dew_point_2m,pressure_msl,wind_speed_10m,wind_direction_10m,precipitation&past_hours=12&forecast_hours=72&wind_speed_unit=mph&timezone=GMT → {"error":true,"reason":"API key required. Please add &apikey= to the URL."}`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921 → {"error":true,"reason":"API key required. Please add &apikey= to the URL."}`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=wind_speed_10m%2Cwind_direction_10m%2Cwind_speed_925hPa%2Cwind_direction_925hPa%2Cwind_speed_850hPa%2Cwind_direction_850hPa%2Cwind_speed_700hPa%2Cwind_direction_700hPa%2Cwind_speed_500hPa%2Cwind_direction_500hPa%2Cwind_speed_300hPa%2Cwind_direction_300hPa&wind_speed_unit=ms&forecast_days=1&timezone=auto → {"error":true,"reason":"API key required. Please add &apikey= to the URL."}`
- `FAIL net::ERR_ABORTED https://rucsoundings.noaa.gov/get_soundings.cgi?data_source=GFS&latest=latest&n_hrs=1&fcst_len=shortest&airport=30.4213,-87.2169&start=latest&text=Ascii%20text%`
- `FAIL net::ERR_TIMED_OUT https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,w`
- `FAIL net::ERR_TIMED_OUT https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,w`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temper → {"reason":"API key required. Please add &apikey= to the URL.","error":true}`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility,is_day,cape,lifted_index,convective_inhibition,uv_index,freezing_level_height&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max&temper → {"reason":"API key required. Please add &apikey= to the URL.","error":true}`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=wind_speed_10m%2Cwind_direction_10m%2Cwind_speed_925hPa%2Cwind_direction`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=wind_speed_10m%2Cwind_direction_10m%2Cwind_speed_925hPa%2Cwind_direction_925hPa%2Cwind_speed_850hPa%2Cwind_direction_850hPa%2Cwind_speed_700hPa%2Cwind_direction_700hPa%2Cwind_speed_500hPa%2Cwind_direction_500hPa%2Cwind_speed_300hPa%2Cwind_direction_300hPa&wind_speed_unit=ms&forecast_days=1&timezone=auto → {"error":true,"reason":"API key required. Please add &apikey= to the URL."}`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421&longitude=-87.217&hourly=temperature_2m,dew_point_2m,pressure_msl,wind_speed_10m,wind_direction_10m,preci`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=30.421&longitude=-87.217&hourly=temperature_2m,dew_point_2m,pressure_msl,wind_speed_10m,wind_direction_10m,precipitation&past_hours=12&forecast_hours=72&wind_speed_unit=mph&timezone=GMT → {"reason":"API key required. Please add &apikey= to the URL.","error":true}`
- `FAIL net::ERR_ABORTED https://rucsoundings.noaa.gov/get_soundings.cgi?data_source=GFS&latest=latest&n_hrs=1&fcst_len=shortest&airport=30.4213,-87.2169&start=latest&text=Ascii%20text%`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,w`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=30.421309&longitude=-87.2169149&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,w`
- `401 https://customer-api.open-meteo.com/v1/forecast?latitude=40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,40.321,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,39.221,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,38.121,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,37.021,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921,35.921 → {"reason":"API key required. Please add &apikey= to the URL.","error":true}`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-20-sonar-120mi.png](pensacola-fl-phone-20-sonar-120mi.png)
![pensacola-fl-phone-10-radar.png](pensacola-fl-phone-10-radar.png)
![pensacola-fl-phone-10-storms.png](pensacola-fl-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/47312925102 · ref ST-Claude-Work @ e42476e4780ae5a357705a23130b9fe29275063c
