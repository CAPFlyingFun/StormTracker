# StormTracker play-test

- target: **branch** (http://127.0.0.1:42763/StormTracker/)
- started: 2026-12-05T02:29:59.823Z
- note: v7.72 check: stalled line wording + hourly forecast label

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":353,"maxDbz":55,"radarSource":"nexrad","stormCount":238,"version":"StormTracker v7.71"}`
- seconds to data: 23
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":353,"maxDbz":55,"radarSource":"nexrad","stormCount":238,"version":"StormTracker v7.71"}
- scan dump a: 353 pts

**Console errors (11)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:42763' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:42763' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:42763' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22' from origin 'http://127.0.0.1:42763' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22' from origin 'http://127.0.0.1:42763' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (7)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/47467856216 · ref ST-Claude-Work @ 9ecfceaa56efe1148aa34f8c8792aecdc3d9bcad
