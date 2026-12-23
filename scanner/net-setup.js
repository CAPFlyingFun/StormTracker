// Dec 23 2026: Node gives each connection attempt only 250 ms before it moves on
// (autoSelectFamilyAttemptTimeout). From a GitHub runner the Iowa State radar
// server often needs longer, so every tile failed with ETIMEDOUT and the scan
// read as clear skies: 12 of 16 scans in one afternoon of storms. Import before
// anything that uses fetch.
import net from 'node:net';
if (typeof net.setDefaultAutoSelectFamilyAttemptTimeout === 'function') net.setDefaultAutoSelectFamilyAttemptTimeout(4000);
