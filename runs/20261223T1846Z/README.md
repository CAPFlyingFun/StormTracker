# StormTracker play-test

- target: **branch** (http://127.0.0.1:38809/StormTracker/)
- started: 2026-12-23T18:45:28.090Z
- note: SPC watches

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":43618,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":26.85,"dir":199.99999999999997,"gustKmh":50.004000000000005,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1798051542976,"lat":30.4056538,"lon":-87.2327284},"wind":[26.85,199.99999999999997],"cur":{"t":23.6,"feels":23.600000000000005,"rh":92,"p":1002.9,"cloud":100,"gust":50.004000000000005,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":52.7162,"modelFields":[],"at":1798051542977}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 53 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":9530,"version":"StormTracker v8.42"}`
- seconds to data: 23
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- log: [SPC] Mesoscale discussions: 3
- log: [SPC] Mesoscale discussions: 3
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":43618,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":26.85,"dir":199.99999999999997,"gustKmh":50.004000000000005,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1798051542976,"lat":30.4056538,"lon":-87.2327284},"wind":[26.85,199.99999999999997],"cur":{"t":23.6,"feels":23.600000000000005,"rh":92,"p":1002.9,"cloud":100,"gust":50.004000000000005,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":52.7162,"modelFields":[],"at":1798051542977}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 53 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":9530,"version":"StormTracker v8.42"}
- log: [SW] [["tornado","742","AL, KY, MS, TN",false],["tornado","741","AL, FL, GA, GM",true],["tornado","740","AM, FL, GA, SC",false],["tornado","739","LA, MS",false]] badge 4

**Console errors (12)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:38809' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:38809' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:38809' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:38809' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:38809' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:38809' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (9)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-sw.png](222-w-main-st-pensacola-fl-phone-sw.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51410324062 · ref claude/storm-tracker-lightning-api-ogdk1k @ 7050590d9e2606d119b3d301467c19a2b98b5706
