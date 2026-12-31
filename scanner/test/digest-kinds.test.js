// v8.79: the public log names the kind of each alert, never its text, place or name.
import test from 'node:test';
import assert from 'node:assert/strict';
const { digestKinds } = await import('../digest.js');
test('kinds only, + on the ones due', () => {
  const rc = { kind: 'rc', cat: 'rc', display: 'light rain 1:29 PM', body: 'x' }, wx = { kind: 'wx', cat: 'wx', cks: ['wx_humidHigh'], display: 'Humidity at 90%' }, nws = { kind: 'nws', cat: 'nws-warn', label: 'Tornado Warning', cks: ['nws_urn:1'] };
  assert.equal(digestKinds([nws, rc, wx], [rc]), 'nws-warn, rc+, wx:humidHigh');
  assert.equal(digestKinds([{ kind: 'driz', cat: 'driz' }], []), 'driz');
});
