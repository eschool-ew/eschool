// Sends the E-School word of the day as a push notification (OneSignal).
// Uses the same rules as the app, so the notification matches the word on the home screen.
const fs = require('fs'), vm = require('vm');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync('lessons.js', 'utf8'), ctx);
const LESSONS2 = ctx.window.LESSONS2;

function mix(arr, seed) { const a = arr.slice(); let x = seed * 9301 + 49297; for (let i = a.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor(x / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } if (a.length > 1 && a.every((v, i) => v === arr[i])) a.push(a.shift()); return a; }

const pool = [];
LESSONS2.forEach((l, L) => { if (l.nowod) return; let k = 0; l.ex.forEach(x => { if (typeof x === 'string') return; k++; const m = x[0].match(/\*(.+?)\*/); if (m && !/^(i|you|he|she|it|we|they|too|so|on|up|oh|to|by)$/i.test(m[1])) pool.push({ word: m[1].replace(/^./, c => c.toUpperCase()), en: x[0].replace(/\*/g, ''), wo: x[2], L, title: l.title }); }); });
if (!pool.length) { console.log('No words yet'); process.exit(0); }
const t = new Date(), day = Math.floor(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()) / 864e5);
const wd = pool[mix(pool.map((_, i) => i), 2026)[day % pool.length]];

const body = {
  app_id: 'd6ede7fb-8d6e-4b94-b106-c5bf7f562321',
  included_segments: ['Total Subscriptions'],
  headings: { en: '⭐ Word of the day: ' + wd.word },
  contents: { en: wd.en + (wd.wo ? '  ·  ' + wd.wo : '') + '  👉 Tap to listen!' },
  url: 'https://eschool-ew.github.io/eschool/',
  chrome_web_icon: 'https://eschool-ew.github.io/eschool/icon-192.png',
  chrome_web_badge: 'https://eschool-ew.github.io/eschool/badge-96.png', // small white E-School logo in the status bar
  priority: 10,          // high priority: phones show it right away, even when sleeping
  ttl: 43200,            // keep trying for 12 hours if a phone is offline
  web_push_topic: 'wod'  // a new word replaces yesterday's notification instead of piling up
};
// Scheduled runs start early (05:xx); OneSignal then delivers at exactly 07:00 Dakar (UTC+0).
const seven = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate(), 7, 0, 0));
if (process.env.GITHUB_EVENT_NAME === 'schedule' && Date.now() < seven.getTime() - 60000) body.send_after = seven.toUTCString();
console.log(JSON.stringify(body, null, 1));
if (process.argv.includes('--dry')) process.exit(0);
const H = { 'Content-Type': 'application/json', 'Authorization': 'Key ' + process.env.ONESIGNAL_REST_API_KEY };
const send = b => fetch('https://api.onesignal.com/notifications', { method: 'POST', headers: H, body: JSON.stringify(b) }).then(async r => { const j = await r.json().catch(() => ({})); console.log(r.status, JSON.stringify(j)); return j; });
(async () => {
  let j = await send(body);
  for (const seg of ['Subscribed Users', 'Active Users']) { if (j.id) break; j = await send({ ...body, included_segments: [seg] }); }
  if (!j.id) { // last resort: send directly to every known device
    const r = await fetch('https://onesignal.com/api/v1/players?app_id=' + body.app_id + '&limit=300', { headers: H }); const pj = await r.json().catch(() => ({}));
    const ids = (pj.players || []).filter(p => !p.invalid_identifier).map(p => p.id);
    console.log('direct to', ids.length, 'devices');
    if (ids.length) { const { included_segments, ...rest } = body; j = await send({ ...rest, include_player_ids: ids }); }
  }
})();

// Diagnostics (no secrets printed): how many devices OneSignal knows and whether they can receive pushes
if (process.argv.includes('--diag') || process.env.DIAG) {
  fetch('https://onesignal.com/api/v1/players?app_id=d6ede7fb-8d6e-4b94-b106-c5bf7f562321&limit=50', { headers: { 'Authorization': 'Key ' + process.env.ONESIGNAL_REST_API_KEY } })
    .then(async r => { const j = await r.json().catch(() => ({})); console.log('DIAG status', r.status, 'total', j.total_count);
      (j.players || []).forEach(p => console.log('DIAG device', p.device_type, 'types', p.notification_types, 'invalid', p.invalid_identifier, 'created', new Date(p.created_at * 1000).toISOString(), 'last', new Date(p.last_active * 1000).toISOString(), 'model', p.device_model, 'hasToken', !!p.identifier)); if (j.errors) console.log('DIAG errors', JSON.stringify(j.errors)); });
}
