# StormTracker play-test

- target: **branch** (http://127.0.0.1:34141/StormTracker/)
- started: 2026-12-14T19:14:57.370Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.76fd60`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4077671,"lon":-87.218953,"scanRadius":200,"rawScanPts":64246,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":10.192,"dir":125,"gustKmh":10.192,"src":"KPNS","distMi":5.218045628527067,"at":1797275713724,"lat":30.4077671,"lon":-87.218953},"wind":[10.192,125],"cur":{"t":19.7,"feels":19.699999999999996,"rh":95,"p":1004.5,"cloud":100,"gust":10.192,"obs":{"src":"KPNS","distMi":5.218045628527067,"ageMin":65.2287,"modelFields":[],"at":1797275713724}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KPNS · 5 mi · 65 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-14 14:00 · model run time not provided","stormCount":11552,"version":"StormTracker v8.09"}`
- seconds to data: 32
- tapped suggestion: Pensacola Inspection Services Pensacola, Florida
- radar scan finished
- log: [Pirate] next hour: Drizzle starting in 15 min, ending 28 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0001 0.0002 0.0003 0.0005 0.0006 0.0008 0.0009 0.0011 0.0013 0.0016 0.0018 0.0021 0.0024 0.0027 0.0030 0.0027 
- startup screen gone
- log: [LineMotion] frames: 63°/40mph median of 6 x 20-min pairs (66°/41, 67°/34, 64°/41, 64°/42, 60°/40, 59°/35)
- state {"lat":30.4077671,"lon":-87.218953,"scanRadius":200,"rawScanPts":64246,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":10.192,"dir":125,"gustKmh":10.192,"src":"KPNS","distMi":5.218045628527067,"at":1797275713724,"lat":30.4077671,"lon":-87.218953},"wind":[10.192,125],"cur":{"t":19.7,"feels":19.699999999999996,"rh":95,"p":1004.5,"cloud":100,"gust":10.192,"obs":{"src":"KPNS","distMi":5.218045628527067,"ageMin":65.2287,"modelFields":[],"at":1797275713724}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KPNS · 5 mi · 65 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-14 14:00 · model run time not provided","stormCount":11552,"version":"StormTracker v8.09"}
- scan dump a: 64246 pts
- sonar card text saved (3658 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","obs":true,"sfc":"KPNS"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":42,"inboundN":12,"directN":18,"directMax":42,"windows":"0-24m/42dBZ/5c 47-50m/25dBZ/1c 58-63m/25dBZ/2c 66-73m/25dBZ/2c 90-93m/25dBZ/1c 132-142m/30dBZ/4c 145-151m/30dBZ/3c"}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:34141' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:34141' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:34141' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:34141' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:34141' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:34141' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'http://127.0.0.1:34141' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (14)**
- `FAIL net::ERR_ABORTED https://nominatim.openstreetmap.org/search?format=json&q=222%20W%20Main%20St%2C%20Pensacola%2C%20FL&limit=5&addressdetails=1`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7190,29.9078,-86.7190,30.9078&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)
![222-w-main-st-pensacola-fl-phone-10-storms.png](222-w-main-st-pensacola-fl-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49370113654 · ref claude/storm-tracker-lightning-api-ogdk1k @ 20f8e199b00e30590291230c83ceb7826b0736e4
