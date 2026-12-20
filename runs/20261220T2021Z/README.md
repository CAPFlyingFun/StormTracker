# StormTracker play-test

- target: **branch** (http://127.0.0.1:39417/StormTracker/)
- started: 2026-12-20T20:18:47.371Z
- note: v8.31 + lodge clutter map

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.d4f92f`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":117,"maxDbz":35,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":12.91,"dir":70,"gustKmh":12.91,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797797948562,"lat":30.4056538,"lon":-87.2327284},"wind":[12.91,70],"cur":{"t":12.75,"feels":12.750000000000002,"rh":55,"p":1020.4000000000001,"cloud":100,"gust":12.91,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":83.07093333333333,"modelFields":[],"at":1797797948562}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 83 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 15:00 · model run time not provided","stormCount":71,"version":"StormTracker v8.31"}`
- seconds to data: 22
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- log: [LineMotion] frames: too little rain to measure (8/19 bins)
- log: [LineMotion] frames: too little rain to measure (7/8 bins)
- log: [LineMotion] frames: too little rain to measure (1/8 bins)
- log: [LineMotion] frames: too little rain to measure (2/7 bins)
- log: [LineMotion] frames: too little rain to measure (3/1 bins)
- log: [LineMotion] frames: too little rain to measure (1/2 bins)
- log: [LineMotion] frames (NEXRAD mosaic): 72°/41mph median of 6 x 20-min pairs (360°/17, 13°/12, 72°/43, 74°/55, 75°/38, 76°/49)
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":117,"maxDbz":35,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":12.91,"dir":70,"gustKmh":12.91,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797797948562,"lat":30.4056538,"lon":-87.2327284},"wind":[12.91,70],"cur":{"t":12.75,"feels":12.750000000000002,"rh":55,"p":1020.4000000000001,"cloud":100,"gust":12.91,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":83.07093333333333,"modelFields":[],"at":1797797948562}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 83 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 15:00 · model run time not provided","stormCount":71,"version":"StormTracker v8.31"}
- scan dump a: 117 pts
- log: [Clutter] frames=9 px>=20 per frame=24,29,21,20,23,19,19,18,27 persistent(all frames)=0 top 0.2deg cells 
- log: [Clutter] lodge LINE v8.31 => not measured
- log: [LineMotion] frames: too little rain to measure (8/19 bins)
- log: [LineMotion] frames: too little rain to measure (7/8 bins)
- log: [LineMotion] frames: too little rain to measure (1/8 bins)
- log: [LineMotion] frames: too little rain to measure (2/7 bins)
- log: [LineMotion] frames: too little rain to measure (3/1 bins)
- log: [LineMotion] frames: too little rain to measure (1/2 bins)
- log: [LineMotion] frames (NEXRAD mosaic): 72°/41mph median of 6 x 20-min pairs (360°/17, 13°/12, 72°/43, 74°/55, 75°/38, 76°/49)
- log: [Clutter] PNS LINE v8.31 => 72°/41 pairs=6
- sonar card text saved (3510 chars)

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:39417' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:39417' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:39417' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:39417' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:39417' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:39417' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-clutter.png](222-w-main-st-pensacola-fl-phone-clutter.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50674918152 · ref claude/storm-tracker-lightning-api-ogdk1k @ 23a766b911a9114d1400d8cea9bfe3dae9ffc77f
