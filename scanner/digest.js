// How several alerts are put into ONE notification (owner's screenshot, Dec 25 2026):
// a single black ice statement was sent again about once an hour as "3 weather alerts",
// because the owner's own low-temperature and gust settings each ran on their own
// 3-hour timer, and the AI wording renamed the statement a "Black Ice Advisory".

// The alert that caused this push leads the title, by name.
export function digestTitle(ordered, due) {
  const lead = due.find(i => i.kind === 'nws') || ordered.find(i => due.includes(i)) || ordered[0];
  const name = lead.kind === 'nws' ? `${lead.icon} ${lead.topic || lead.label}` : lead.short || lead.titleSingle;
  return `${name} + ${ordered.length - 1} more`;
}

// What the AI may use. An official alert already sent is only named, so an old one is
// not written up again as if it were the news.
export function digestFacts(ordered, due) {
  return ordered.map(i => i.kind === 'nws' && i.fact && !due.includes(i) ? `${i.display} (already sent earlier, still in effect)` : i.fact || i.display).filter(Boolean);
}

// Settings alerts shown in a push have been told: restart all their timers together, so
// they come due as one push and not one after another.
export function toldItems(ordered, due) {
  return ordered.filter(i => due.includes(i) || i.kind === 'wx');
}

// AI text is refused when it gives an alert a rank the facts do not: "Black Ice Advisory"
// for a statement. "Watch bridges" is ordinary English, so Watch counts only as a name.
export function aiTextOk(text, facts) {
  const f = facts.join('\n');
  const said = [...String(text).matchAll(/\b(?:(warning|advisory|emergency)|([A-Z][\w-]*)\s+(Watch|WATCH))\b/gi)];
  return said.every(m => {
    if (m[1]) return new RegExp('\\b' + m[1] + '\\b', 'i').test(f);
    if (!/^[A-Z]/.test(m[2]) || !/^W/.test(m[3])) return true;
    return /\bwatch\b/i.test(f);
  });
}

// v8.79: what a digest held, for the public log: only the kind of each alert ("rc" rain
// arrival, "driz" drizzle, "wx:humidHigh" a weather setting...), never its text. + = due now.
export function digestKinds(ordered, dueItems) {
  const due = new Set(dueItems);
  return ordered.map(i => {
    const k = i.kind === 'wx' ? String((i.cks && i.cks[0]) || 'wx').replace('wx_', 'wx:') : (i.cat || i.kind);
    return k.replace(/[^A-Za-z:-]/g, '') + (due.has(i) ? '+' : '');
  }).join(', ');
}
