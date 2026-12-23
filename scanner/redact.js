// Dec 23 2026: the repo is public, so its GitHub Actions logs are public too.
// The scanner printed each watched location as "lat,lon" to two decimals
// (within ~0.5 mi) on every 5-minute run. scan.js now logs neutral labels
// ("loc 1"); this is the safety net for anything else that reaches the log —
// error messages that echo a request URL, a future log line, a library warning.
// Imported first by scan.js so it wraps the console before anything prints.

// "30.47,-87.31" / "30.4712, -87.3105" style pairs, and lat=/lon=/latitude=
// style query parameters. Only numbers with at least two decimals are touched,
// so counts, speeds, dBZ and times print as before.
const PAIR = /-?\d{1,3}\.\d{2,}\s*,\s*-?\d{1,3}\.\d{2,}/g;
const PARAM = /\b(lat|lon|lng|latitude|longitude|min_lat|max_lat|min_lon|max_lon|point)=(-?\d{1,3}\.\d+)(,-?\d{1,3}\.\d+)?/gi;
const POINTS_PATH = /(\/points\/)-?\d{1,3}\.\d+,-?\d{1,3}\.\d+/gi;

export function redact(v) {
  if (typeof v !== 'string') return v;
  return v.replace(POINTS_PATH, '$1[loc]').replace(PARAM, '$1=[loc]').replace(PAIR, '[loc]');
}

function redactArg(a) {
  if (typeof a === 'string') return redact(a);
  if (a instanceof Error) { const e = new Error(redact(a.message)); e.name = a.name; return e; }
  return a;
}

for (const fn of ['log', 'info', 'warn', 'error', 'debug']) {
  const orig = console[fn].bind(console);
  console[fn] = (...args) => orig(...args.map(redactArg));
}
