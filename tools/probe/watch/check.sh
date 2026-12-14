#!/bin/bash
# One monitoring check: optional wait (seconds), run the Live Play-Test against
# the live site at Pensacola, save the outputs and print a one-line JSON summary.
# usage: tools/probe/watch/check.sh [delaySeconds]   (needs `gh` with repo access)
# PLACE=@home (default) uses the HOME_ADDRESS Actions secret; PLACE="Pensacola, FL" for the city
REPO=$(cd "$(dirname "$0")/../../.." && pwd)
OUT=${WATCH_OUT:-/tmp/st-watch}; mkdir -p "$OUT"
PLACE=${PLACE:-@home}
if [ "$PLACE" = "@home" ]; then TAG=home; else TAG=$(echo "$PLACE" | tr 'A-Z' 'a-z' | sed 's/[^a-z0-9]\+/-/g;s/^-//;s/-$//'); fi
export TAG
cd "$REPO"
[ -n "$1" ] && sleep "$1"
prev=$(gh api "repos/CAPFlyingFun/StormTracker/actions/workflows/playtest.yml/runs?per_page=1" --jq '.workflow_runs[0].id')
gh api -X POST repos/CAPFlyingFun/StormTracker/actions/workflows/playtest.yml/dispatches -f ref=claude/storm-tracker-lightning-api-ogdk1k -f 'inputs[target]=live' -f "inputs[places]=$PLACE" -f 'inputs[zooms]=200' || exit 2
for i in $(seq 1 60); do
  sleep 20
  r=$(gh api "repos/CAPFlyingFun/StormTracker/actions/workflows/playtest.yml/runs?per_page=1" --jq '.workflow_runs[0]|"\(.id) \(.status) \(.conclusion)"')
  id=${r%% *}; [ "$id" != "$prev" ] && echo "$r" | grep -q completed && break
done
git fetch -q origin render-probe
D=$OUT/$(date -u +%Y%m%dT%H%MZ); mkdir -p "$D"
for f in README.md $TAG-phone-scan-a.json $TAG-phone-sonar-card.txt fetch-0.json fetch-1.json; do git show origin/render-probe:$f > "$D/$f" 2>/dev/null; done
python3 -I "$REPO/tools/probe/watch/summ.py" "$D" | tee -a "$OUT/log.txt"
