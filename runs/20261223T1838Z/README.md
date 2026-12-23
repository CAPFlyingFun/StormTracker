# StormTracker play-test

- target: **branch** (http://127.0.0.1:40135/StormTracker/)
- started: 2026-12-23T18:37:22.800Z
- note: failed NWS alerts

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":41696,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":26.85,"dir":199.99999999999997,"gustKmh":50.004000000000005,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1798051070700,"lat":30.4056538,"lon":-87.2327284},"wind":[26.85,199.99999999999997],"cur":{"t":23.6,"feels":23.600000000000005,"rh":92,"p":1002.9,"cloud":100,"gust":50.004000000000005,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":44.62075,"modelFields":[],"at":1798051070700}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":8939,"version":"StormTracker v8.42"}`
- seconds to data: 31
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":41696,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":26.85,"dir":199.99999999999997,"gustKmh":50.004000000000005,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1798051070700,"lat":30.4056538,"lon":-87.2327284},"wind":[26.85,199.99999999999997],"cur":{"t":23.6,"feels":23.600000000000005,"rh":92,"p":1002.9,"cloud":100,"gust":50.004000000000005,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":44.62075,"modelFields":[],"at":1798051070700}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":8939,"version":"StormTracker v8.42"}
- log: [AF] normal state=ok alerts=["Tornado Watch","Rip Current Statement","High Surf Advisory","Flood Watch"] bar=🌪️ NWS: Tornado Watch — in effect — ends in 5h:21m:53s│🌊 NWS: Flood Watch — in effect — ends in 11h:21m:53s│🔵 NWS: High Surf Ad
- log: [AF] failed, kept state=failed alerts=["Tornado Watch","Rip Current Statement","High Surf Advisory","Flood Watch"] bar=🌪️ NWS: Tornado Watch — in effect — ends in 5h:21m:52s│⚠️ Couldn't load NWS alerts — a watch or warning could be in effe
- log: [AF] failed, none state=failed alerts=[] bar=⚠️ Couldn't load NWS alerts — a watch or warning could be in effect. Trying again.│🌧️ 12 rain areas moving toward you (45 dBZ). E
- log: [AF] recovered state=ok alerts=["Tornado Watch","Rip Current Statement","High Surf Advisory","Flood Watch"] bar=🌪️ NWS: Tornado Watch — in effect — ends in 5h:21m:44s│🌊 NWS: Flood Watch — in effect — ends in 11h:21m:44s│🔵 NWS: High Surf 

**Console errors (7)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:40135' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:40135' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:40135' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (9)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/MOB/83,56/forecast`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/MOB/83,56`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/2/query?geometry=-87.2327284,30.4056538&geometryType=esriGeometry`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-af-kept.png](222-w-main-st-pensacola-fl-phone-af-kept.png)
![222-w-main-st-pensacola-fl-phone-af-none.png](222-w-main-st-pensacola-fl-phone-af-none.png)
![222-w-main-st-pensacola-fl-phone-af-back.png](222-w-main-st-pensacola-fl-phone-af-back.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51408693399 · ref claude/storm-tracker-lightning-api-ogdk1k @ 187d9df07db6b299265deacc21dad436a497f4df
