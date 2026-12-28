// Rival watch: what competing Bible-alarm apps published or changed since the last run.
// Public data only: each rival's own sitemap (page addresses, not page text) and Apple's iTunes lookup API.
// Called weekly by scripts/weekly_report.mjs; or run it by hand. Writes seo/data/rivals.json (memory) + rivals.md.
// A site that blocks us is skipped with a note, never worked around.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const STATE = path.join(ROOT, 'seo/data/rivals.json');
const APPS = [
  { id: '6789787366', name: 'Bible Verse Alarm (us)' },
  { id: '6799831774', name: 'WAKE', site: 'https://wakealarm.app' },
  { id: '6814169564', name: 'Bible Alarm: Wake Up & Pray', site: 'https://apptivityglobal.com', only: /bible|pray|devotion|scripture|christian|verse/i }, // studio site with other apps too
];
const COUNTRIES = ['us', 'mx', 'tw', 'kr'];
const get = async (url) => {
  const r = await fetch(url, { headers: { 'User-Agent': 'sitemap-check/1.0' }, signal: AbortSignal.timeout(12000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.text();
};
const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));

// robots.txt: only the "everyone" group applies to us; we need /sitemap*.xml to be allowed.
function blocked(robots, p) {
  let applies = false, inRules = false, best = { len: -1, allow: true };
  for (const raw of robots.split('\n')) {
    const m = raw.replace(/#.*/, '').match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/);
    if (!m) continue;
    const k = m[1].toLowerCase(), v = m[2];
    if (k === 'user-agent') { if (inRules) { applies = false; inRules = false; } if (v === '*') applies = true; continue; }
    if (k !== 'allow' && k !== 'disallow') continue;
    inRules = true;
    if (applies && v && p.startsWith(v.replace(/\*.*$/, '')) && !v.includes('*') && v.length >= best.len) best = { len: v.length, allow: k === 'allow' };
  }
  return !best.allow;
}
async function sitePages(app) {
  const robots = await get(`${app.site}/robots.txt`).catch(() => '');
  if (blocked(robots, '/sitemap.xml')) throw new Error('robots.txt does not allow it');
  const host = new URL(app.site).hostname.replace(/^www\./, '');
  const top = locs(await get(`${app.site}/sitemap.xml`));
  const maps = top.filter((u) => /\.xml$/i.test(u) && new URL(u).hostname.replace(/^www\./, '') === host).slice(0, 10);
  const nested = await Promise.all(maps.map(async (u) => locs(await get(u))));
  const urls = [...new Set([...top.filter((u) => !/\.xml$/i.test(u)), ...nested.flat()])];
  return urls.filter((u) => !app.only || app.only.test(u)).sort();
}
async function store(app) {
  const out = {};
  await Promise.all(COUNTRIES.map(async (c) => {
    try {
      const r = JSON.parse(await get(`https://itunes.apple.com/lookup?id=${app.id}&country=${c}`)).results[0];
      out[c] = r ? { name: r.trackName, version: r.version, released: r.currentVersionReleaseDate?.slice(0, 10), ratings: r.userRatingCount ?? 0, stars: +(r.averageUserRating ?? 0).toFixed(2) } : { missing: true };
    } catch (e) { out[c] = { error: e.message }; }
  }));
  return Object.fromEntries(COUNTRIES.map((c) => [c, out[c]]));
}

const old = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, 'utf8')) : null;
const today = new Date().toISOString().slice(0, 10);
const now = { checked: today, apps: {} }, changes = [];
await Promise.all(APPS.map(async (app) => {
  const prev = old?.apps?.[app.id];
  const rec = { name: app.name, store: await store(app) };
  if (app.site) {
    try { rec.pages = await sitePages(app); } catch (e) { rec.pages = prev?.pages; rec.site_note = `site not read: ${e.message}`; }
  }
  now.apps[app.id] = rec;
}));
for (const app of APPS) {
  const rec = now.apps[app.id], prev = old?.apps?.[app.id];
  if (!prev) continue;
  for (const c of COUNTRIES) {
    const a = prev.store[c], b = rec.store[c];
    if (!a || !b || a.error || b.error) { if (b?.error && a && !a.error) rec.store[c] = a; continue; } // failed lookup: keep the last good value
    if (a.missing !== b.missing) { changes.push(`${app.name}: ${b.missing ? 'gone from' : 'now in'} the ${c.toUpperCase()} store`); continue; }
    if (a.name !== b.name) changes.push(`${app.name}: renamed in ${c.toUpperCase()}: "${a.name}" → "${b.name}"`);
    if (a.ratings !== b.ratings) changes.push(`${app.name}: ${c.toUpperCase()} ratings ${a.ratings} → ${b.ratings}`);
    if (c === 'us' && a.version !== b.version) changes.push(`${app.name}: new version ${b.version} (${b.released})`);
  }
  if (prev.pages && rec.pages) {
    for (const u of rec.pages.filter((x) => !prev.pages.includes(x))) changes.push(`${app.name}: NEW page ${u}`);
    for (const u of prev.pages.filter((x) => !rec.pages.includes(x))) changes.push(`${app.name}: removed page ${u}`);
  }
}
now.changes = changes;
now.compared_with = old?.checked || null;

const md = [`# Rival watch`, '', `Automatic (scripts/rival_watch.mjs), ${today}. ${old ? `Compared with ${old.checked}.` : 'First run: this is the starting point, nothing to compare yet.'}`, '',
  '## What changed', '', ...(changes.length ? changes.map((c) => `- ${c}`) : ['- Nothing.']), '',
  '## App Store: ratings (average stars)', '', `| App | ${COUNTRIES.map((c) => c.toUpperCase()).join(' | ')} | US version |`, `|---|${COUNTRIES.map(() => '---|').join('')}---|`,
  ...APPS.map((a) => { const s = now.apps[a.id].store; return `| ${a.name} | ${COUNTRIES.map((c) => (s[c].missing ? 'not sold' : s[c].error ? '?' : `${s[c].ratings} (${s[c].stars})`)).join(' | ')} | ${s.us.version || '?'} (${s.us.released || '?'}) |`; }), '',
  '## Their pages', '', ...APPS.filter((a) => a.site).flatMap((a) => { const r = now.apps[a.id], list = r.pages || []; return [`### ${a.name}: ${list.length} pages`, '', ...(r.site_note ? [`(${r.site_note})`, ''] : []), ...list.map((u) => `- ${u}`), '']; }),
  'Use this for topic ideas only. Check demand and our live pages first, and never copy their text.', ''];
fs.writeFileSync(STATE, JSON.stringify(now, null, 1) + '\n');
fs.writeFileSync(path.join(ROOT, 'seo/data/rivals.md'), md.join('\n'));
console.log(`rival_watch: ${changes.length} changes; ${APPS.filter((a) => a.site).map((a) => `${a.name} ${now.apps[a.id].pages?.length ?? '?'} pages`).join(', ')}`);
