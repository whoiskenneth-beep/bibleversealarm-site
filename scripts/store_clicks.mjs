// App Store clicks per page: which site pages send people to the App Store.
// Reads the anonymous events the site sends (TRACK_SCRIPT in scripts/build.mjs) from PostHog and writes
// seo/data/store_clicks.json (for scripts) and seo/data/store_clicks.md (for people and bot runs).
// Key: env POSTHOG_KEY, else ~/.config/bibleversealarm/posthog-key. With neither, it exits quietly and keeps the old files.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SINCE = '2026-12-28'; // tracking went live; the first 5 events (before 08:30 UTC) were our own test
let key = process.env.POSTHOG_KEY;
if (!key) { try { key = fs.readFileSync(path.join(os.homedir(), '.config/bibleversealarm/posthog-key'), 'utf8'); } catch {} }
if (!key) { console.log('store_clicks: no POSTHOG_KEY, skipped'); process.exit(0); }

async function query(sql) {
  const r = await fetch('https://us.posthog.com/api/projects/505872/query/', {
    method: 'POST', signal: AbortSignal.timeout(45000),
    headers: { Authorization: `Bearer ${key.trim()}`, 'Content-Type': 'application/json' },
    // force_blocking: without it PostHog returns a cached result for a repeated query.
    body: JSON.stringify({ query: { kind: 'HogQLQuery', query: sql }, refresh: 'force_blocking' }),
  });
  if (!r.ok) throw new Error(`PostHog HTTP ${r.status}`);
  return (await r.json()).results;
}
// A page view and a click share one id per page load, so distinct ids = visits, not raw taps.
const select = (dim, days) => `select ${dim} as k,
  uniqIf(distinct_id, event = 'site_page_view') as views, uniqIf(distinct_id, event = 'site_store_click') as clicks
  from events where event in ('site_page_view', 'site_store_click') and properties.$lib = 'bva-site'
  and timestamp >= toDateTime('${SINCE} 08:30:00', 'UTC') and timestamp > now() - interval ${days} day
  group by k order by clicks desc, views desc limit 300`;
const [p7, p28, ref28, btn28] = await Promise.all([
  query(select('properties.path', 7)), query(select('properties.path', 28)),
  query(select('properties.ref', 28)), query(select('properties.button', 28)),
]);
const rows = (r) => r.map(([k, views, clicks]) => ({ key: k || '(none)', views, clicks }));
const data = { updated: new Date().toISOString(), since: SINCE, pages_7d: rows(p7), pages_28d: rows(p28), referrers_28d: rows(ref28), buttons_28d: rows(btn28).filter((b) => b.clicks) };

const kind = (p) => (/\/(bible-verses-about|versiculos-biblicos|jingwen|seonggu)(\/|$)/.test(p) ? 'verse pages' : /^\/(es|ko|zh-han[ts])?\/?$/.test(p) ? 'home pages' : 'app + how-to pages');
const sum = (list) => { const o = {}; for (const r of list) { const k = kind(r.key); (o[k] ||= { views: 0, clicks: 0 }).views += r.views; o[k].clicks += r.clicks; } return o; };
const rate = (r) => (r.views ? `${((100 * r.clicks) / r.views).toFixed(1)}%` : '–');
const table = (head, list) => [`| ${head} | Visits | App Store clicks | Click rate |`, '|---|---|---|---|', ...list.map((r) => `| ${r.key} | ${r.views} | ${r.clicks} | ${rate(r)} |`)];
const kinds = (list) => Object.entries(sum(list)).map(([key, v]) => ({ key, ...v }));
data.by_kind_28d = kinds(data.pages_28d);
const md = [`# App Store clicks per page`, '', `Automatic (scripts/store_clicks.mjs), ${data.updated.slice(0, 16)} UTC. Counting started ${SINCE}. "Visits" are page loads with JavaScript on; ad blockers hide some.`,
  'Small numbers are noise: compare pages only once each has 50+ visits.', '',
  '## By page type, last 28 days', '', ...table('Type', data.by_kind_28d), '',
  '## Pages, last 7 days', '', ...table('Page', data.pages_7d.slice(0, 30)), '',
  '## Pages, last 28 days', '', ...table('Page', data.pages_28d.slice(0, 40)), '',
  '## Where visitors came from, last 28 days', '', ...table('Site', data.referrers_28d.slice(0, 15)), ''];
fs.writeFileSync(path.join(ROOT, 'seo/data/store_clicks.json'), JSON.stringify(data, null, 1) + '\n');
fs.writeFileSync(path.join(ROOT, 'seo/data/store_clicks.md'), md.join('\n'));
console.log(`store_clicks: ${data.pages_28d.reduce((s, r) => s + r.clicks, 0)} clicks from ${data.pages_28d.reduce((s, r) => s + r.views, 0)} visits (28d)`);
