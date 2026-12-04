# StormTracker play-test

- target: **branch** (http://127.0.0.1:35733/StormTracker/)
- started: 2026-12-04T16:37:36.951Z
- note: v7.70 velocity layer check on the branch build

## Forest, MS · phone

- state: `{"lat":32.3645888,"lon":-89.4742348,"scanRadius":200,"rawScanPts":5390,"maxDbz":55,"radarSource":"nexrad","stormCount":1962,"version":"StormTracker v7.69"}`
- seconds to data: 23
- tapped suggestion: Forest Mississippi, United States
- radar scan finished
- startup screen gone
- state {"lat":32.3645888,"lon":-89.4742348,"scanRadius":200,"rawScanPts":5390,"maxDbz":55,"radarSource":"nexrad","stormCount":1962,"version":"StormTracker v7.69"}
- tab radar: {"active":"radar","vis":"page-radar","w":393,"desk":false}
- velocity: KDGX storm-relative velocity · 10:31 AM (7 min ago) toward radar away Bright red beside bright green = rotation. Only near the radar site; NWS warnings rule. · tiles 9 loaded 9

**Console errors (17)**
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=31.36,-90.47,33.36,-88.47' from origin 'http://127.0.0.1:35733' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:35733' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:35733' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:35733' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=31.36,-90.47,33.36,-88.47' from origin 'http://127.0.0.1:35733' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:35733' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:35733' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:35733' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `FAIL net::ERR_ABORTED https://nominatim.openstreetmap.org/search?format=json&q=Forest%2C%20MS&limit=5&addressdetails=1`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=31.36,-90.47,33.36,-88.47`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=31.36,-90.47,33.36,-88.47`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![forest-ms-phone-00-landing.png](forest-ms-phone-00-landing.png)
![forest-ms-phone-01-suggestions.png](forest-ms-phone-01-suggestions.png)
![forest-ms-phone-11-radar-velocity.png](forest-ms-phone-11-radar-velocity.png)
![forest-ms-phone-12-radar-velocity-z9.png](forest-ms-phone-12-radar-velocity-z9.png)
![forest-ms-phone-10-radar.png](forest-ms-phone-10-radar.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/47378021796 · ref ST-Claude-Work @ 38985481df530ac200b9b20e2e2a29d781cc078c
