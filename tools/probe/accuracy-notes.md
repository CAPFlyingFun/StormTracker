## Owner notes (from phone screenshots)
- 23:10 → 23:50: SURFACE "Gradient 28 mph easing" became "Gradient 37 mph easing". Cause: the trend compares now vs the LAST grid hour (+24 h), so it says "easing" while the next hours tighten. Fix after the watch: trend over the next 3-6 h ("building (next 6 h)", optional "peaks ~X ≈ time").
- 23:10: "LINE ≈ 04:39 from the SW" was driven by two isolated cells SW of the user; by 23:50 the strip read "LINE PASSES ~5 MI SE" (cells moved/faded). Track in scorecard.
- 00:01 Radar and Storms screenshots both showed the Weather tab (play-test tab switch silently failed after moving to the runner's Chrome). Fixed 00:06: tabs are tapped via the bottom bar and the visible page is logged.
- 01:38: CELLS steering source switched aloft → radar frames (30°/32); DIRECT count fell 9 → 0. Supports the steering-source-flip explanation for DIRECT on/off. Rain Clock strip also showed 'FORECAST 1:36 AM (1 MIN)' (a forecast time already reached) beside 'LINE ETA ~34 H'.
- 03:08: Rain Clock arrival jumped 3:32 AM (02:37) → 5:46 AM / 97 mi SSW, while the Storms tab still had a near-direct cell 21 mi out with ETA 3:45 AM — the two surfaces disagree; check at 03:30/04:00 which was right.
- 03:37: first rain within 5 mi (max 30 dBZ) — arrival between 03:08 and 03:37. Predictions: 02:08 → 3:24, 02:37 → 3:32, Storms tab 03:08 → ~3:45 (all within ~15 min); Rain Clock at 03:08 said 5:46 (wrong). At 03:37 the Rain Clock still reads 'RAIN 6:44 AM · 107 MI SSW' while rain is 5 mi away — check whether the strip ignores rain within a few miles / overhead.
- 05:08: light rain within 2 mi (25 dBZ) — earlier than the 04:09/04:37 Rain Clock calls (7:07 / 7:03); likely new development near the user rather than the tracked cells. Strip says 'LINE APPROACHING · LINE ≈ 5:08 AM' (= now) and 'FORECAST 5:07 AM (1 MIN)' — again a 'now' time shown as upcoming.

## Status after the Dec 4 watch (owner is observing for a few days before more changes)
- Live on main: v7.66–v7.71 (Rain Clock local priority, one arrival clock per storm, ETA labels,
  steady headline hold, ticker/footer/dial agreement, storm-relative velocity layer, forecast tile wording).
- On ST-Claude-Work, NOT pushed (owner holding to observe): v7.72 — line ETA capped at 12 h
  ("LINE 155 MI NW, NEARLY STALLED" when closing < 5 mph or > 12 h), model forecast shown by the hour (~02:00).
- Still open: gradient trend over the next 3–6 h; back-to-back (~10 min) scan test to measure real
  Direct/Nearby flips before per-storm smoothing or update notifications; velocity loop (animation).
- Ground truth so far: 8:40–8:52 AM heavy rain at the owner's home (tornado-warned storm, Beulah polygon);
  rain within ~5 mi around 10:59 AM line-edge call not yet confirmed.
