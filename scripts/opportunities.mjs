// Daily SEO opportunity list from Search Console data (seo/rankings/history.csv, last 28 days):
// the work queue every bot run takes its optimizations from. Written to seo/data/opportunities.md
// by the daily data workflow, so it costs no Claude usage.
//  A. Striking distance: query+page at average position 4-20. One good edit can reach page 1.
//  B. Ranked but unclicked: page with 20+ impressions and no clicks, so the title/description isn't winning.
//  C. Demand without a good page: query with impressions where our best page sits below 30.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const text = fs.readFileSync(path.join(ROOT, 'seo/rankings/history.csv'), 'utf8');
const rows = [];
{
  let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
    else if (c !== '\r') cur += c;
  }
}
const [head, ...body] = rows;
const recs = body.filter((r) => r.length === head.length).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
const end = recs.map((r) => r.date).sort().at(-1);
const start = new Date(Date.parse(end) - 27 * 864e5).toISOString().slice(0, 10);
const win = recs.filter((r) => r.date >= start);
const short = (u) => u.replace('https://bibleversealarm.com', '') || '/';

const qp = {}, pages = {}, queries = {};
for (const r of win) {
  const i = +r.impressions, c = +r.clicks, pos = +r.position, p = short(r.page);
  const k = `${r.keyword}\t${p}`;
  const a = (qp[k] ||= { q: r.keyword, p, loc: r.locale, i: 0, c: 0, w: 0 });
  a.i += i; a.c += c; a.w += pos * i;
  const b = (pages[p] ||= { p, loc: r.locale, i: 0, c: 0, w: 0 });
  b.i += i; b.c += c; b.w += pos * i;
  const d = (queries[r.keyword] ||= { q: r.keyword, loc: r.locale, i: 0, best: 999, p });
  d.i += i; if (pos < d.best) { d.best = pos; d.p = p; }
}
const pos = (x) => x.w / x.i;
const A = Object.values(qp).filter((x) => pos(x) >= 4 && pos(x) <= 20).sort((a, b) => b.i - a.i || pos(a) - pos(b)).slice(0, 30);
const B = Object.values(pages).filter((x) => x.i >= 20 && x.c === 0).sort((a, b) => b.i - a.i).slice(0, 15);
const C = Object.values(queries).filter((x) => x.i >= 5 && x.best > 30).sort((a, b) => b.i - a.i).slice(0, 20);

const L = [`# SEO opportunities (${start} to ${end})`, '',
  'Generated daily by scripts/opportunities.mjs from Search Console data. Optimizations come from here, top first,',
  "for the run's own locales. Skip a row only if experiments.csv shows the same page was changed in the last 14 days.", '',
  '## A. Striking distance (query at position 4–20): match title/H1/intro wording, add the FAQ the query implies, add internal links', '',
  '| Impr | Clicks | Pos | Locale | Query | Page |', '|---|---|---|---|---|---|',
  ...A.map((x) => `| ${x.i} | ${x.c} | ${pos(x).toFixed(1)} | ${x.loc} | ${x.q} | ${x.p} |`), '',
  '## B. Seen but not clicked (20+ impressions, 0 clicks): rewrite the title and description for the top query', '',
  '| Impr | Pos | Locale | Page |', '|---|---|---|---|',
  ...B.map((x) => `| ${x.i} | ${pos(x).toFixed(1)} | ${x.loc} | ${x.p} |`), '',
  '## C. Demand where our best page is below position 30: deepen that page, or plan a dedicated page if the intent differs', '',
  '| Impr | Best pos | Locale | Query | Best page |', '|---|---|---|---|---|',
  ...C.map((x) => `| ${x.i} | ${x.best.toFixed(0)} | ${x.loc} | ${x.q} | ${x.p} |`), ''];
fs.mkdirSync(path.join(ROOT, 'seo/data'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'seo/data/opportunities.md'), L.join('\n'));
console.log(`opportunities: ${A.length} striking, ${B.length} unclicked, ${C.length} weak-page queries`);
