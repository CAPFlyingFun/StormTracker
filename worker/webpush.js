// Web Push from the Worker (v8.47): RFC 8291 encryption + RFC 8292 VAPID, using
// only WebCrypto. Never logs an endpoint, a key or a message.
const te = new TextEncoder();
const unb64 = s => Uint8Array.from(atob(String(s).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const b64 = u8 => btoa(String.fromCharCode(...u8)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };

async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8));
}

export async function encryptPush(text, p256dh, auth) {
  const ua = unb64(p256dh), secret = unb64(auth);
  const eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const pub = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', ua, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, eph.privateKey, 256));
  const ikm = await hkdf(secret, shared, cat(te.encode('WebPush: info\0'), ua, pub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, te.encode('Content-Encoding: aes128gcm\0'), 16);
  const iv = await hkdf(salt, ikm, te.encode('Content-Encoding: nonce\0'), 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const body = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, cat(te.encode(text), new Uint8Array([2]))));
  return cat(salt, new Uint8Array([0, 0, 16, 0, pub.length]), pub, body); // record size 4096
}

export async function vapidAuth(endpoint, v, now = Date.now()) {
  const pub = unb64(v.pub), part = o => b64(te.encode(JSON.stringify(o)));
  const jwk = { kty: 'EC', crv: 'P-256', x: b64(pub.slice(1, 33)), y: b64(pub.slice(33, 65)), d: b64(unb64(v.priv)), ext: true };
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const head = part({ typ: 'JWT', alg: 'ES256' }) + '.' + part({ aud: new URL(endpoint).origin, exp: Math.floor(now / 1000) + 12 * 3600, sub: v.sub });
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, te.encode(head)));
  return `vapid t=${head}.${b64(sig)}, k=${b64(pub)}`;
}

export function vapidOf(env) {
  if (!env.VAPID_PUBLIC_KEY || !env.VAPID_PRIVATE_KEY) return null;
  return { pub: env.VAPID_PUBLIC_KEY, priv: env.VAPID_PRIVATE_KEY, sub: env.VAPID_SUBJECT || 'mailto:alerts@stormtracker.app' };
}

// 'ok' = the push service accepted it. Anything else leaves it to the regular scan.
export async function sendPush(env, sub, payload, { ttl = 1800, urgency = 'high' } = {}) {
  const v = vapidOf(env);
  if (!v) return 'off';
  try {
    if (!/^https:/.test(sub.endpoint)) return 'err';
    const [body, auth] = await Promise.all([encryptPush(JSON.stringify(payload), sub.p256dh, sub.auth), vapidAuth(sub.endpoint, v)]);
    const r = await fetch(sub.endpoint, {
      method: 'POST', body, signal: AbortSignal.timeout(8000),
      headers: { Authorization: auth, 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: String(ttl), Urgency: urgency },
    });
    if (r.ok) return 'ok';
    console.warn('fast push refused: HTTP ' + r.status);
    return r.status === 404 || r.status === 410 ? 'dead' : 'err';
  } catch (e) { console.warn('fast push failed: ' + (e && e.name)); return 'err'; }
}
