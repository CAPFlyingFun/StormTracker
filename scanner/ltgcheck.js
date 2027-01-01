// v8.82: is there real lightning at a strong radar cell? The radar-only estimate (45+ dBZ)
// sent "Lightning Nearby" under a clear sky on Jan 1 2027, from ground echoes, with the
// strike feed up and empty. Now a strong cell only counts when a strike from the last 15 min
// lies within LTG_CELL_MI of it. The estimate still stands on its own when the ground network
// does not answer; the satellite misses some flashes, so it can confirm a cell, never rule one out.
import { haversine } from './detect.js';
export const LTG_CELL_MI = 15, LTG_STRONG_DBZ = 45;
export const cellKey = c => `${c.lat},${c.lng}`;
const hasStrike = (c, feed) => !!feed && feed.strikes.some(s => haversine(c.lat, c.lng, s.lat, s.lon) <= LTG_CELL_MI);

// cells: the group's radar cells. satellite/ground: async, give {strikes, full} or null
// (full = the reply hit its size limit, so a cell without a strike is not ruled out).
// Gives a Set of cellKey() for the cells that may be called lightning, or null = no way to tell.
export async function litCells(cells, { satellite, ground }) {
  const strong = cells.filter(c => c.dbz >= LTG_STRONG_DBZ);
  const ask = async f => { try { return await f(); } catch (e) { return null; } };
  const sat = await ask(satellite);
  const open = strong.filter(c => !hasStrike(c, sat));
  const lit = new Set(strong.filter(c => !open.includes(c)).map(cellKey));
  if (!open.length) return lit;
  const gnd = await ask(ground);
  if (!gnd) return null;
  for (const c of open) if (gnd.full || hasStrike(c, gnd)) lit.add(cellKey(c));
  return lit;
}
