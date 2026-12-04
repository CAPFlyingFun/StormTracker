# StormTracker play-test

- target: **branch** (http://127.0.0.1:43221/StormTracker/)
- started: 2026-12-04T16:14:26.076Z
- note: velocity layer: which MOB velocity products IEM serves

## API checks

- **200** `https://mesonet.agron.iastate.edu/json/radar.py?operation=products&radar=MOB&start=2026-12-04T14:44Z&end=2026-12-04T16:14Z`
  → `{"products": [{"id": "N0B", "name": "Base Reflectivity (Super Res)"}, {"id": "N0S", "name": "Storm Relative Radial Velocity"}], "generated_at": "2026-12-04T16:14:26Z"}`
- **200** `https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=MOB&product=N0S&start=2026-12-04T14:44Z&end=2026-12-04T16:14Z`
  → `{"scans": [{"ts": "2026-12-04T14:50Z"}, {"ts": "2026-12-04T14:56Z"}, {"ts": "2026-12-04T15:03Z"}, {"ts": "2026-12-04T15:10Z"}, {"ts": "2026-12-04T15:17Z"}, {"ts": "2026-12-04T15:24Z"}, {"ts": "2026-12-04T15:30Z"}, {"ts": "2026-12-04T15:36Z"}, {"ts": "2026-12-04T15:43Z"}, {"ts": "2026-12-04T15:50Z"},`
- **200** `https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=MOB&product=N0U&start=2026-12-04T14:44Z&end=2026-12-04T16:14Z`
  → `{"scans": [], "generated_at": "2026-12-04T16:14:26Z"}`

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":5494,"maxDbz":55,"radarSource":"nexrad","stormCount":2184,"version":"StormTracker v7.69"}`
- seconds to data: 19
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":5494,"maxDbz":55,"radarSource":"nexrad","stormCount":2184,"version":"StormTracker v7.69"}
- tab radar: {"active":"radar","vis":"page-radar","w":393,"desk":false}

**Console errors (17)**
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22' from origin 'http://127.0.0.1:43221' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:43221' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:43221' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:43221' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22' from origin 'http://127.0.0.1:43221' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:43221' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:43221' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:43221' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (11)**
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-radar.png](pensacola-fl-phone-10-radar.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/47373639833 · ref ST-Claude-Work @ 6f436c20c51825aff4bb5906eaea49fe3e3c5519
