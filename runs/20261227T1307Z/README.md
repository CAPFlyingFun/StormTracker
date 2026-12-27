# StormTracker play-test

- target: **branch** (http://127.0.0.1:40487/StormTracker/)
- started: 2026-12-27T13:06:37.644Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.3cde11`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":17854,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":22.222,"dir":290,"gustKmh":50.04,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1798376822005,"lat":30.4056538,"lon":-87.2327284},"wind":[22.222,290],"cur":{"t":12.8,"feels":12.799999999999999,"rh":93,"p":1019.7,"cloud":100,"gust":50.04,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":47.00375,"modelFields":[],"at":1798376822005}},"hero":"Light Rain | Measured · KNPA+KPNS · 6 mi · 47 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 08:00 · model run time not provided","stormCount":5105,"version":"StormTracker v8.72"}`
- seconds to data: 23
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- log: [Corfidi] mean 80°/68mph · LLJ 75°/43 · downwind(LINE) 82°/93 · upwind 88°/25
- log: [Pirate] next hour: Light rain starting in 24 min. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0009 0.0026 0.0039 0.0054 0.0075 0.0105 0.0146 
- log: [LineMotion] rain itself (NEXRAD mosaic): 59°/46mph from 91 blocks, confidence 0.71
- radar scan finished
- startup screen gone
- log: [LineMotion] only patchy rain left (91 blocks): 94°/37 mph is the area changing shape; using the rain itself
- log: [LineMotion] frames (NEXRAD mosaic): 59°/46mph (rain itself), pairs were median of 6 x 20-min pairs (90°/46@2491b, 97°/36@2509b, 99°/31@2567b, 90°/40@2429b, 92°/38@2425b, 96°/36@2450b)
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":17854,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":22.222,"dir":290,"gustKmh":50.04,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1798376822005,"lat":30.4056538,"lon":-87.2327284},"wind":[22.222,290],"cur":{"t":12.8,"feels":12.799999999999999,"rh":93,"p":1019.7,"cloud":100,"gust":50.04,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":47.00375,"modelFields":[],"at":1798376822005}},"hero":"Light Rain | Measured · KNPA+KPNS · 6 mi · 47 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 08:00 · model run time not provided","stormCount":5105,"version":"StormTracker v8.72"}
- scan dump a: 17854 pts
- log: [STcmp] {"T":"55.0°","FL":"55.0 °F","RH":"93%","DP":"53.1 °F","W":"13.8 mph","D":"WNW (290°)","G":"31.1 mph","TD":"16 DAYS swipe ← · tap a day Today 12/27 ⛈️ 💧100% 64° 43° NW"}
- log: [STal] {"AL":[],"BAR":"🌦️ Light precipitation approaching — moderate rain inbound (35 dBZ max). First cell center ETA ⏱️16m:29s (~7:24 AM). Nothing severe, but stay dry! 💧"}
- log: [STaw] {"err":"TypeError"}
- sonar card text saved (4708 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","obs":true,"sfc":"KNPA+KPNS"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":35,"inboundN":8,"directN":8,"directMax":35,"windows":"15-20m/28dBZ/2c 37-46m/35dBZ/4c 48-51m/28dBZ/1c 73-76m/29dBZ/1c"}

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:40487' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:40487' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:40487' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:40487' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:40487' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:40487' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: net::ERR_CONNECTION_CLOSED`

**Failed requests (12)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_CONNECTION_CLOSED https://stormtracker-proxy.joshua-622.workers.dev/alert-watch`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-stcmp.png](222-w-main-st-pensacola-fl-phone-stcmp.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)
![222-w-main-st-pensacola-fl-phone-10-storms.png](222-w-main-st-pensacola-fl-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52112963712 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
