# StormTracker play-test

- target: **branch** (http://127.0.0.1:40537/StormTracker/)
- started: 2026-12-13T01:14:13.021Z
- note: wind speed check: app vs KPNS obs, Open-Meteo, LIX/TLH 00Z soundings

## API checks

- **200** `https://api.weather.gov/stations/KPNS/observations?limit=6`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`
- **200** `https://api.open-meteo.com/v1/forecast?latitude=30.42&longitude=-87.22&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m,wind_speed_850hPa,wind_direction_850hPa,wind_speed_700hPa,wind_direction_700hPa,wind_speed_500hPa,wind_direction_500hPa,wind_speed_300hPa,wind_direction_300hPa&wind_speed_unit=mph&timezone=America/Chicago&past_hours=2&forecast_hours=3`
  → `{"latitude":30.416992,"longitude":-87.22882,"generationtime_ms":0.21195411682128906,"utc_offset_seconds":-21600,"timezone":"America/Chicago","timezone_abbreviation":"GMT-6","elevation":21.0,"hourly_units":{"time":"iso8601","wind_speed_10m":"mp/h","wind_direction_10m":"°","wind_gusts_10m":"mp/h","win`
- **200** `https://weather.uwyo.edu/wsgi/sounding?datetime=2026-12-13%2000:00:00&id=72233&src=UNKNOWN&type=TEXT:LIST`
  → `<!DOCTYPE html> <HTML> <HEAD> <TITLE>Wyoming Weather Web</TITLE> <link rel="stylesheet" href="/resources/weather.css" type="text/css"> </HEAD> <BODY> <link rel="stylesheet" href="/resources/weather.css" type="text/css"> <div id="masthead"> <table style="min-width:1005px; max-width:2400px;" width="10`
- **404** `https://weather.uwyo.edu/wsgi/sounding?datetime=2026-12-13%2000:00:00&id=72214&src=UNKNOWN&type=TEXT:LIST`
  → `Unable to retrieve the data for 72214 at 2026-12-13 00:00:00. `

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":23579,"maxDbz":55,"radarSource":"nexrad","stormCount":4269,"version":"StormTracker v7.94"}`
- seconds to data: 17
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":23579,"maxDbz":55,"radarSource":"nexrad","stormCount":4269,"version":"StormTracker v7.94"}
- scan dump a: 23579 pts
- sonar card text saved (3627 chars)

**Console errors (19)**
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22' from origin 'http://127.0.0.1:40537' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:40537' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:40537' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:40537' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22' from origin 'http://127.0.0.1:40537' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:40537' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:40537' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:40537' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 408 ()`
- `Failed to load resource: the server responded with a status of 408 ()`

**Failed requests (15)**
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `408 https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss → Oops... Request Timeout.`
- `408 https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss → Oops... Request Timeout.`
- `FAIL net::ERR_ABORTED https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49049955078 · ref claude/storm-tracker-lightning-api-ogdk1k @ 2a41ef305e95645debe0cb97f1261921f84d8738
