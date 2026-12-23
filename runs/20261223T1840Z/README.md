# StormTracker play-test

- target: **branch** (http://127.0.0.1:40157/StormTracker/)
- started: 2026-12-23T18:39:49.722Z
- note: failed NWS alerts

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":19188,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🟢 10 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":26.85,"dir":199.99999999999997,"gustKmh":50.004000000000005,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1798051211386,"lat":30.4056538,"lon":-87.2327284},"wind":[26.85,199.99999999999997],"cur":{"t":23.6,"feels":23.600000000000005,"rh":92,"p":1002.9,"cloud":100,"gust":50.004000000000005,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":47.13473333333334,"modelFields":[],"at":1798051211386}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 47 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":7560,"version":"StormTracker v8.42"}`
- seconds to data: 25
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":19188,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🟢 10 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":26.85,"dir":199.99999999999997,"gustKmh":50.004000000000005,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1798051211386,"lat":30.4056538,"lon":-87.2327284},"wind":[26.85,199.99999999999997],"cur":{"t":23.6,"feels":23.600000000000005,"rh":92,"p":1002.9,"cloud":100,"gust":50.004000000000005,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":47.13473333333334,"modelFields":[],"at":1798051211386}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 47 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":7560,"version":"StormTracker v8.42"}
- log: [AF] normal state=ok alerts=["Tornado Watch","Rip Current Statement","High Surf Advisory","Flood Watch"] bar=🌪️ NWS: Tornado Watch — in effect — ends in 5h:19m:31s│🌊 NWS: Flood Watch — in effect — ends in 11h:19m:31s│🔵 NWS: High Surf Ad
- log: [AF] failed, kept state=failed alerts=["Tornado Watch","Rip Current Statement","High Surf Advisory","Flood Watch"] bar=🌪️ NWS: Tornado Watch — in effect — ends in 5h:19m:30s│⚠️ Couldn't load NWS alerts — a watch or warning could be in effe
- log: [AF] badge 4
- log: [AF] failed, none state=failed alerts=[] bar=⚠️ Couldn't load NWS alerts — a watch or warning could be in effect. Trying again.│⛈️ SPC: 15% severe-storm chance Today (Slight)│
- log: [AF] badge ?

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:40157' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:40157' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:40157' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:40157' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:40157' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:40157' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-af-kept.png](222-w-main-st-pensacola-fl-phone-af-kept.png)
![222-w-main-st-pensacola-fl-phone-af-none.png](222-w-main-st-pensacola-fl-phone-af-none.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51409210291 · ref claude/storm-tracker-lightning-api-ogdk1k @ 48c5214416b5790eb61fe0385f10e6228d4599ec
