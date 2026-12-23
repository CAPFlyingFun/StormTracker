// The fixed scanner radar code, from a GitHub runner (public city points)
import '../../../scanner/net-setup.js';
import { scanLocation, dbzAtPoint } from '../../../scanner/detect.js';
for (let i = 1; i <= 4; i++) {
  for (const [n, la, lo] of [['Pensacola', 30.42, -87.22], ['Clarkesville', 34.61, -83.52]]) {
    const t = Date.now();
    try { const s = await scanLocation(la, lo, 80); const o = await dbzAtPoint(la, lo); console.log(`CHK ${i} ${n} ${s.source} cells=${s.cells.length} raw=${s.rawCount} overhead=${o} ${Date.now() - t}ms`); } catch (e) { console.log(`CHK ${i} ${n} ERR ${e.message}`); }
  }
  await new Promise(r => setTimeout(r, 7000));
}
process.exit(0);
// second run: incomplete pictures
