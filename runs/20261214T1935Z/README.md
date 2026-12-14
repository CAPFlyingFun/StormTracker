# StormTracker play-test

- target: **branch** (http://127.0.0.1:37355/StormTracker/)
- started: 2026-12-14T19:34:54.696Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.a8d0ed`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":28999,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":15.687999999999999,"dir":145,"gustKmh":15.687999999999999,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797276914340,"lat":30.4056538,"lon":-87.2327284},"wind":[15.687999999999999,145],"cur":{"t":20.299999999999997,"feels":22.27740984800889,"rh":98,"p":1004,"cloud":100,"gust":15.687999999999999,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":39.238566666666664,"modelFields":[],"at":1797276914340}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KNPA+KPNS · 6 mi · 39 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-14 14:00 · model run time not provided","stormCount":9541,"version":"StormTracker v8.11"}`
- seconds to data: 22
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- log: [Corfidi] mean 42°/63mph · LLJ 67°/15 · downwind(LINE) 39°/114 · upwind 35°/51
- log: [LINE] CELLS blended with NWS Special Marine Warning (Mobile AL) 87° 35 mph · 47 mi · 22 min old · share 7% · base 51° 53 mph → 53° 52 mph
- log: [Pirate] next hour: Drizzle starting in 1 min, ending 28 min later. · cache hit
- log: [Pirate] minutes in/h: 0.0000 0.0001 0.0002 0.0003 0.0005 0.0006 0.0008 0.0009 0.0011 0.0013 0.0016 0.0018 0.0021 0.0024 0.0027 0.0030 0.0027 0.0024 0.0021 0.0018 0.0016 0.0013 0.0011 0.0009 0.0008 0.0006 0.0005 0.0003 0.0002 0.0001 0.0000 
- startup screen gone
- log: [LineMotion] frames: 64°/40mph median of 6 x 20-min pairs (68°/33, 62°/39, 65°/41, 65°/40, 64°/40, 63°/41)
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":28999,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":15.687999999999999,"dir":145,"gustKmh":15.687999999999999,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797276914340,"lat":30.4056538,"lon":-87.2327284},"wind":[15.687999999999999,145],"cur":{"t":20.299999999999997,"feels":22.27740984800889,"rh":98,"p":1004,"cloud":100,"gust":15.687999999999999,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":39.238566666666664,"modelFields":[],"at":1797276914340}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KNPA+KPNS · 6 mi · 39 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-14 14:00 · model run time not provided","stormCount":9541,"version":"StormTracker v8.11"}
- scan dump a: 28999 pts
- sonar card text saved (3716 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","obs":true,"sfc":"KNPA+KPNS"}
- storms tab: {"pill":"🟢 12 inbound","inboundMax":35,"inboundN":12,"directN":12,"directMax":35,"windows":"0-26m/35dBZ/2c 88-92m/25dBZ/2c 110-121m/25dBZ/5c 123-132m/35dBZ/3c"}

**Console errors (14)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:37355' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:37355' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:37355' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:37355' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:37355' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:37355' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)
![222-w-main-st-pensacola-fl-phone-10-storms.png](222-w-main-st-pensacola-fl-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49374227304 · ref claude/storm-tracker-lightning-api-ogdk1k @ f4ee7e9fd79b60cc3b74d2e7e0b19f005d40ea62
