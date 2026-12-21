# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-21T16:24:38.231Z
- note: scan fallback check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.b12d27`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"","inboundMax":null,"directMax":null,"sfcObs":{"kmh":11.161999999999999,"dir":75,"gustKmh":11.161999999999999,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797870292882,"lat":30.4056538,"lon":-87.2327284},"wind":[11.161999999999999,75],"cur":{"t":13.9,"feels":13.900000000000002,"rh":69,"p":1021.65,"cloud":75,"gust":11.161999999999999,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":88.79598333333334,"modelFields":[],"at":1797870292882}},"hero":"Mostly Cloudy | Measured · KNPA+KPNS · 6 mi · 89 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 11:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.32"}`
- seconds to data: 22
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- log: [RADAR] NOAA probe rejected https://opengeo.ncep.noaa.gov/geoserver/conus/conus_bref_qcd/ows: palette is not the NEXRAD ramp (40% of pixels recognised)
- log: [RADAR] NOAA probe rejected https://opengeo.ncep.noaa.gov/geoserver/conus/ows: palette is not the NEXRAD ramp (40% of pixels recognised)
- log: [RADAR] NOAA probe rejected https://opengeo.ncep.noaa.gov/geoserver/ows: palette is not the NEXRAD ramp (40% of pixels recognised)
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"","inboundMax":null,"directMax":null,"sfcObs":{"kmh":11.161999999999999,"dir":75,"gustKmh":11.161999999999999,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797870292882,"lat":30.4056538,"lon":-87.2327284},"wind":[11.161999999999999,75],"cur":{"t":13.9,"feels":13.900000000000002,"rh":69,"p":1021.65,"cloud":75,"gust":11.161999999999999,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":88.79598333333334,"modelFields":[],"at":1797870292882}},"hero":"Mostly Cloudy | Measured · KNPA+KPNS · 6 mi · 89 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 11:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.32"}
- scan dump a: 0 pts
- log: [ScanState] src=nexrad raw=0 benched=false noaaReady=false
- sonar card text saved (2011 chars)

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (6)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-21T14:59:47Z&end=2026-12-21T16:24:47Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-st.png](222-w-main-st-pensacola-fl-phone-st.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50845482076 · ref claude/storm-tracker-lightning-api-ogdk1k @ 872102ee217470232628a2da876de8d408722785
