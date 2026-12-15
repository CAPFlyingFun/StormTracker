# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-15T02:48:50.321Z
- note: lightning source check

## API checks

- **200** `https://stormtracker-proxy.joshua-622.workers.dev/lightning?since_minutes=15&limit=500&min_lat=27.521&max_lat=33.319&min_lon=-90.581&max_lon=-83.859`
  → `{"count":0,"since_utc":"2026-12-15 02:33:51.377807","flashes":[]}`
- **200** `https://stormtracker-proxy.joshua-622.workers.dev/glm?since_minutes=15&limit=500&min_lat=27.521&max_lat=33.319&min_lon=-90.581&max_lon=-83.859`
  → `{"source":"glm","sat":"GOES19","updated":1797302470,"granules":47,"flashes":[]}`

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":4342,"maxDbz":45,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.264,"dir":254.99999999999997,"gustKmh":9.264,"src":"KPNS","distMi":4.308727498134383,"at":1797302948606,"lat":30.421309,"lon":-87.2169149},"wind":[9.264,254.99999999999997],"cur":{"t":18.95,"feels":18.950000000000003,"rh":96,"p":1006.5,"cloud":100,"gust":9.264,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":32.14341666666667,"modelFields":[],"at":1797302948607}},"hero":"Overcast | Measured · KPNS · 4 mi · 32 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-14 21:00 · model run time not provided","stormCount":2444,"version":"StormTracker v8.18"}`
- seconds to data: 18
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- log: [Corfidi] mean 46°/65mph · LLJ 48°/15 · downwind(LINE) 45°/114 · upwind 45°/50
- startup screen gone
- log: [Pirate] next hour: Overcast for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames: 47°/27mph median of 6 x 20-min pairs (44°/25, 47°/29, 51°/29, 50°/31, 47°/25, 47°/25)
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":4342,"maxDbz":45,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.264,"dir":254.99999999999997,"gustKmh":9.264,"src":"KPNS","distMi":4.308727498134383,"at":1797302948606,"lat":30.421309,"lon":-87.2169149},"wind":[9.264,254.99999999999997],"cur":{"t":18.95,"feels":18.950000000000003,"rh":96,"p":1006.5,"cloud":100,"gust":9.264,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":32.14341666666667,"modelFields":[],"at":1797302948607}},"hero":"Overcast | Measured · KPNS · 4 mi · 32 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-14 21:00 · model run time not provided","stormCount":2444,"version":"StormTracker v8.18"}
- scan dump a: 4342 pts
- sonar card text saved (4099 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","obs":true,"sfc":"KPNS"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (9)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)
![pensacola-fl-phone-10-storms.png](pensacola-fl-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49449827225 · ref claude/storm-tracker-lightning-api-ogdk1k @ 0644efdb728289817b37ccf125be6fae3521570a
