import json,sys,os,math,re
D=sys.argv[1];out={'t':os.path.basename(D)};TAG=os.environ.get('TAG','pensacola-fl')
def L(f):
    try:return json.load(open(os.path.join(D,f)))
    except Exception:return None
s=L(TAG+'-phone-scan-a.json') or {}
ln=s.get('line') or {};st=s.get('steering') or {}
out['LINE']=f"{ln.get('speed')}mph→{ln.get('direction')}° {ln.get('source')} {ln.get('method') or ''} pairs={ln.get('pairs')}"
out['CELLS']=f"{st.get('speed')}mph→{st.get('direction')}° {st.get('source')}"
pts=s.get('pts') or []
lat,lon=s.get('lat'),s.get('lon')
def dist(p):return math.hypot((p[0]-lat)*69,(p[1]-lon)*69.17*math.cos(math.radians(lat)))
near=[dist(p) for p in pts if p[2]>=25] if lat else []
out['rain25_within']={k:sum(1 for d in near if d<=k) for k in (10,30,60)}
out['nearest25mi']=round(min(near),1) if near else None
card=open(os.path.join(D,TAG+'-phone-sonar-card.txt')).read() if os.path.exists(os.path.join(D,TAG+'-phone-sonar-card.txt')) else ''
card=re.sub(r'RAIN/(?:SNOW|MIX)|SNOW/RAIN|\bSNOW\b(?= (?:NOW|NEARBY|MAY|POSSIBLE|CURRENTLY))','RAIN',card)   # v8.25 snow / mix wording
# snow / mix / freezing rain wording replaces RAIN and RAINING (docs/js/ptype.js)
_pt=r'(?:RAIN & SNOW|RAIN/SNOW|SNOWING|SNOW|FREEZING RAIN|RAINING|RAIN)'
m=re.search(r'\n('+_pt+r' NOW[^\n]*|'+_pt+r' (?:NEARBY|MAY ARRIVE|POSSIBLE)[^\n]*|NO '+_pt+r' CURRENTLY TRACKED TOWARD YOU|FORECAST '+_pt+r'[^\n]*|RAINING NOW[^\n]*|RAIN NEARBY[^\n]*|RAIN MAY ARRIVE[^\n]*|CELL CENTER ETA[^\n]*|CELL PASSING[^\n]*|RAIN POSSIBLE[^\n]*|NO RAIN CURRENTLY TRACKED TOWARD YOU|DETERMINING STORM MOTION|📡 RADAR DATA UNAVAILABLE|RADAR DATA UNAVAILABLE|FORECAST RAIN[^\n]*)\n([^\n]*)',card)
out['headline']=(m.group(1)+' '+m.group(2)).strip() if m else None
sf=re.search(r'SURFACE\n([^\n]+)\n(?:Gusts [^\n]+\n)?(?:To: [^\n]+\nFrom: ([^\n]+)\n)?((?:Measured|Model)[^\n]*)',card)
out['SURFACE']=' '.join(g for g in sf.groups() if g) if sf else None
ob=L('fetch-1.json')
try:
    p=ob['properties'];v=lambda k:p[k]['value']
    out['KPNS']=f"{p['timestamp'][11:16]}Z from {v('windDirection')} {round(v('windSpeed')/1.609) if v('windSpeed') is not None else None}mph"
except Exception:out['KPNS']=None
al=L('fetch-0.json') or {}
nw=[]
for f in al.get('features',[]):
    m=(f['properties'].get('parameters') or {}).get('eventMotionDescription')
    if not m:continue
    m=m[0];pts2=re.findall(r'(-?\d+\.\d+),(-?\d+\.\d+)',m.split('KT')[-1])
    if lat and pts2:
        d=min(math.hypot((float(a)-lat)*69,(float(b)-lon)*69.17*math.cos(math.radians(lat))) for a,b in pts2)
        if d<=150:nw.append(f"{f['properties']['event']} {m[11:16]}Z {re.search(r'(\d+)DEG',m).group(1)}°from {re.search(r'(\d+)KT',m).group(1)}kt pts={len(pts2)} {round(d)}mi")
out['NWS_nearby']=nw
rd=open(os.path.join(D,'README.md')).read() if os.path.exists(os.path.join(D,'README.md')) else ''
out['lm_logs']=re.findall(r'log: (\[LineMotion\][^\n]*)',rd)[-4:]
_st=re.findall(r'log: \[STcmp\] (\{[^\n]*\})',rd)
try:out['ST']=json.loads(_st[-1]) if _st else None
except Exception:out['ST']=None
_sa=re.findall(r'log: \[STal\] ([^\n]*)',rd)
out['ALERTS']=_sa[-1] if _sa else None
_aw=re.findall(r'log: \[STaw\] ([^\n]*)',rd)
out['ALERTWATCH']=_aw[-1] if _aw else None
out['errors']=len(re.findall(r'TypeError|ReferenceError|SyntaxError',rd))
out['version']=(re.search(r'"version":"([^"]+)"',rd) or [None,None])[1]
quiet=(out['nearest25mi'] is None or out['nearest25mi']>30) and (out['headline'] or '').startswith('NO RAIN')
out['quiet']=quiet
print(json.dumps(out))
