// Builds bibleversealarm.com into public/.
// static/ is copied as-is (the original hand-written pages keep their URLs).
// content/ holds one JSON file per page; verse text is ALWAYS pulled from the
// public-domain Bibles in data/bibles at build time, never typed by hand.
// zh-hans pages are generated from zh-hant copy with OpenCC + the Simplified CUV.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import * as OpenCC from 'opencc-js';
import { renderCards } from './cards.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'public');
const SITE = 'https://bibleversealarm.com';
const APP_ID = '6789787366';
const INDEXNOW_KEY = '14d6e2adce657fe0f943140ed48f2740';

const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const openccHans = OpenCC.Converter({ from: 'twp', to: 'cn' });
// Simplified readers in SG/MY use curly quotes, not corner brackets.
const ENTITY = read('seo/entity.json');
const toHans = (s) => openccHans(s).replace(/「/g, '“').replace(/」/g, '”').replace(/『/g, '‘').replace(/』/g, '’');

// ---------- Locales ----------
// appLocalized: true once the app build with this language is LIVE (2.4.0 shipped es/zh/ko, seen 2026-10-22). Was false while the
// App Store. While false, CTAs must not promise an in-app Bible in this language.
export const LOCALES = {
  en: {
    lang: 'en', hreflang: ['en', 'x-default'], prefix: '', ogLocale: 'en_US', country: 'us',
    bible: 'bsb', bibleName: 'Berean Standard Bible (BSB)', appLocalized: true,
    hub: '/bible-verses-about',
    t: {
      home: 'Home', hub: 'Bible verses by topic', related: 'Related topics', faq: 'Frequently asked questions',
      updated: 'Updated', translation: 'Scripture quotations', download: 'Download on the', store: 'App Store',
      ctaTitle: 'Wake up to verses like these',
      ctaBody: 'Bible Verse Alarm keeps ringing until you complete a short Bible verse — so you get out of bed with Scripture instead of your feed.',
      ctaButton: 'Get Bible Verse Alarm', languages: 'Languages', verses: 'verses',
      hubIntro: 'Hand-picked Bible verses for what you are facing, each with a short reflection.',
      privacy: 'Privacy', terms: 'Terms', support: 'Support', by: 'By', maker: 'maker of Bible Verse Alarm',
    },
  },
  es: {
    // 'mx' (Mexico): the largest Spanish-speaking App Store market, standing in for
    // "Latin America" since Apple has no single storefront for the whole region.
    lang: 'es', hreflang: ['es'], prefix: '/es', ogLocale: 'es_419', country: 'mx',
    bible: 'rvr1909', bibleName: 'Reina-Valera 1909', appLocalized: true,
    hub: '/es/versiculos-biblicos',
    t: {
      home: 'Inicio', hub: 'Versículos bíblicos por tema', related: 'Temas relacionados', faq: 'Preguntas frecuentes',
      updated: 'Actualizado', translation: 'Citas bíblicas', download: 'Descárgala en el', store: 'App Store',
      ctaTitle: 'Despierta con la Palabra',
      ctaBody: 'Bible Verse Alarm sigue sonando hasta que completas un versículo corto. Así empiezas el día con la Biblia y no con el celular.',
      ctaButton: 'Descargar Bible Verse Alarm', languages: 'Idiomas', verses: 'versículos',
      hubIntro: 'Versículos de la Biblia elegidos a mano para lo que estás viviendo, cada grupo con una breve reflexión.',
      privacy: 'Privacidad', terms: 'Términos', support: 'Ayuda', by: 'Por', maker: 'creador de Bible Verse Alarm',
    },
  },
  'zh-hant': {
    lang: 'zh-Hant', hreflang: ['zh-Hant', 'zh-TW', 'zh-HK'], prefix: '/zh-hant', ogLocale: 'zh_TW', country: 'tw',
    bible: 'cuv-hant', bibleName: '和合本（1919）', appLocalized: true,
    hub: '/zh-hant/jingwen',
    t: {
      home: '首頁', hub: '主題經文', related: '相關主題', faq: '常見問題',
      updated: '更新於', translation: '經文出處', download: '下載於', store: 'App Store',
      ctaTitle: '每天早上，被神的話叫醒',
      ctaBody: 'Bible Verse Alarm 會一直響，直到你完成一節短短的經文。起床的第一件事是讀經，不是滑手機。',
      ctaButton: '下載 Bible Verse Alarm', languages: '語言', verses: '節經文',
      hubIntro: '依照你正在面對的處境，精選的聖經經文，每一組都附上簡短的默想。',
      privacy: '隱私權', terms: '條款', support: '支援', by: '作者：', maker: 'Bible Verse Alarm 開發者',
    },
  },
  'zh-hans': {
    // 'tw' (Taiwan), by Kenneth's choice (2026-11-04): both Chinese scripts point to the
    // same storefront as zh-hant, rather than splitting zh-hans to Malaysia.
    lang: 'zh-Hans', hreflang: ['zh-Hans', 'zh-SG', 'zh-MY'], prefix: '/zh-hans', ogLocale: 'zh_SG', country: 'tw',
    bible: 'cuv-hans', bibleName: '和合本（1919）', appLocalized: true,
    hub: '/zh-hans/jingwen', derivedFrom: 'zh-hant',
  },
  ko: {
    // 개역한글 (1961): economic rights expired end of 2011; the Korean Bible Society allows use without
    // permission on two conditions: credit it, and never alter the text (seo/LICENSES.md). The credit is
    // shown on every page and card that quotes it (bibleName / cardCredit).
    lang: 'ko', hreflang: ['ko'], prefix: '/ko', ogLocale: 'ko_KR', country: 'kr',
    bible: 'krv', bibleName: '개역한글판 (대한성서공회)', cardCredit: '개역한글', appLocalized: true,
    hub: '/ko/seonggu',
    t: {
      home: '홈', hub: '주제별 성경 구절', related: '관련 주제', faq: '자주 묻는 질문',
      updated: '업데이트', translation: '성경 본문', download: '다운로드', store: 'App Store',
      ctaTitle: '말씀으로 시작하는 아침',
      ctaBody: 'Bible Verse Alarm은 짧은 성경 구절을 완성해야 알람이 꺼져요. 눈 뜨자마자 휴대폰 피드 대신 말씀을 만나세요.',
      ctaButton: 'Bible Verse Alarm 받기', languages: '언어', verses: '구절',
      hubIntro: '지금 겪고 있는 상황에 맞게 고른 성경 구절과 짧은 묵상.',
      privacy: '개인정보', terms: '약관', support: '지원', by: '글:', maker: 'Bible Verse Alarm 개발자',
    },
  },
};
LOCALES['zh-hans'].t = Object.fromEntries(Object.entries(LOCALES['zh-hant'].t).map(([k, v]) => [k, toHans(v)]));

// ---------- Bible lookup ----------
const BOOK_NAMES = read('data/book-names.json');
const bibles = {};
function bible(id) {
  if (!bibles[id]) bibles[id] = read(`data/bibles/${id}.json`);
  return bibles[id];
}
function cleanCUV(s) {
  s = s.replace(/\|/g, '');
  for (const [o, c] of [['「', '」'], ['『', '』']]) {
    if (s.split(o).length !== s.split(c).length) s = s.split(o).join('').split(c).join('');
  }
  return s;
}
export function verse(ref, bibleId) {
  const m = ref.match(/^(.+) (\d+):(\d+)(?:-(\d+))?$/);
  if (!m) throw new Error(`Bad reference "${ref}"`);
  const [, book, ch, v1, v2] = m;
  const b = bible(bibleId);
  const parts = [];
  for (let v = +v1; v <= +(v2 || v1); v++) {
    const text = b[`${book} ${ch}:${v}`];
    if (!text) throw new Error(`"${book} ${ch}:${v}" not found in ${bibleId}`);
    let t = bibleId.startsWith('cuv') ? cleanCUV(text) : text.replace(/<\/?span[^>]*>/g, '').trim();
    if (/’$/.test(t) && !t.includes('‘')) t = t.slice(0, -1);
    if (/”$/.test(t) && !t.includes('“')) t = t.slice(0, -1);
    parts.push(t);
  }
  return parts.join(bibleId.startsWith('cuv') ? '' : ' ');
}
function refLabel(ref, loc) {
  const m = ref.match(/^(.+) (\d+:.+)$/);
  const key = { es: 'es', 'zh-hant': 'zh-Hant', 'zh-hans': 'zh-Hans', ko: 'ko' }[loc];
  const name = key ? BOOK_NAMES[m[1]]?.[key] : m[1];
  if (!name) throw new Error(`No ${loc} name for book "${m[1]}"`);
  return `${name} ${m[2]}`;
}

// ---------- Helpers ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// [text](/internal) or [text](https://source) -> link in HTML; plain() keeps only the words (schema, cards).
const MDLINK = /\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g;
const escLinks = (s) => esc(s).replace(MDLINK, (m, t, u) => (u.startsWith('/') ? `<a href="${u}">${t}</a>` : `<a href="${u}" rel="noopener">${t}</a>`));
const plain = (s) => String(s).replace(MDLINK, '$1');
const abs = (p) => SITE + (p || '/');
// Apple only reports a campaign link that has pt (provider number, public) AND ct (max 30 characters), and only shows a tag with
// 5+ first-time downloads. So ct is one broad tag per page type (Apple's country filter splits languages); clicks per page live in
// PostHog (TRACK_SCRIPT). CT_PAGE_TYPE is filled in at write time from the page's kind.
const APPLE_PT = '129154811';
const CT_BY_KIND = { topics: 'web_verses', hubs: 'web_verses', features: 'web_app_howto', core: 'web_home' };
const storeLink = (loc) => {
  // A link with no country code makes Apple guess the visitor's storefront from
  // their IP, and it isn't reliable (e.g. a Korean visitor was sent to the US
  // store). Each locale's primary market is hardcoded in the path instead.
  return `https://apps.apple.com/${LOCALES[loc].country}/app/id${APP_ID}?pt=${APPLE_PT}&amp;ct=CT_PAGE_TYPE&amp;mt=8`;
};
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

const AUTHOR = ENTITY.author;
const AUTHOR_LD = { '@type': 'Person', '@id': `${SITE}/#author`, name: AUTHOR.name, jobTitle: AUTHOR.job_title, url: SITE + AUTHOR.url_path,
  worksFor: { '@id': `${SITE}/#org` }, sameAs: AUTHOR.same_as };
const byline = (loc) => `<p class="byline">${esc(LOCALES[loc].t.by)} <a href="${alternates.get('feature:about')?.[loc] || AUTHOR.url_path}" rel="author">${esc(AUTHOR.name)}</a>, ${esc(LOCALES[loc].t.maker)}</p>`;
// Organization + MobileApplication (+ the author): one stable identity (@id) for search and AI engines.
function entityGraph(loc) {
  const one = ENTITY.one_liner[loc] || toHans(ENTITY.one_liner[LOCALES[loc].derivedFrom] || ENTITY.one_liner.en);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${SITE}/#org`, name: ENTITY.name, url: `${SITE}/`, logo: `${SITE}/assets/icon.png`,
        founder: { '@id': `${SITE}/#author` },
        sameAs: [ENTITY.app_store_url, ENTITY.google_play_url, ...ENTITY.social_profiles].filter(Boolean) },
      AUTHOR_LD,
      { '@type': 'MobileApplication', '@id': `${SITE}/#app`, name: ENTITY.name, operatingSystem: 'iOS', applicationCategory: 'LifestyleApplication',
        description: one, inLanguage: LOCALES[loc].lang, availableLanguage: ['en', 'es', 'ko', 'zh'], url: abs(LOCALES[loc].prefix),
        installUrl: ENTITY.app_store_url, downloadUrl: ENTITY.app_store_url, image: `${SITE}/assets/icon.png`,
        sameAs: [ENTITY.app_store_url, ENTITY.google_play_url].filter(Boolean), publisher: { '@id': `${SITE}/#org` } },
    ],
  };
}
// Visitors arriving from an AI answer engine get their store links re-tagged (ct=ai_<engine>),
// so App Store Connect > Campaigns shows installs per AI engine once an engine has 5+.
const AI_REF_SCRIPT = `<script>(function(){var r=document.referrer+' '+location.search,m=[['chatgpt',/chatgpt\\.com|openai\\.com/],['perplexity',/perplexity\\.ai/],['copilot',/copilot\\.microsoft\\.com/],['gemini',/gemini\\.google\\.com/],['claude',/claude\\.ai/],['deepseek',/deepseek\\.com/],['naver',/cue\\.search\\.naver/]],e;for(var i=0;i<m.length;i++)if(m[i][1].test(r)){e=m[i][0];break}if(!e)return;document.querySelectorAll('a[href*="apps.apple.com"]').forEach(function(a){try{var u=new URL(a.href);u.searchParams.set('ct','ai_'+e);a.href=u.toString()}catch(x){}})})();</script>`;

// Anonymous page-view + App Store click counting, sent to the app's PostHog project (scripts/store_clicks.mjs reads it).
// No cookies, no visitor id (a new random id per page load), IP blanked, referrer cut to its host name.
// The token is PostHog's public write-only client token (it also ships inside the app), not a secret.
// Kenneth's own devices: open any page once with ?notrack=1 to stop counting that browser.
const POSTHOG_TOKEN = 'phc_nwymNV4HyCr33uMfwU3uF2jChwyxeCJjdJ9DjPtgBBZW';
const TRACK_SCRIPT = `<script>(function(){try{
if(location.hostname!=='bibleversealarm.com'||navigator.webdriver||/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(navigator.userAgent))return;
try{if(/[?&]notrack=1/.test(location.search))localStorage.setItem('notrack','1');if(localStorage.getItem('notrack'))return}catch(x){}
var id='site-'+Math.random().toString(36).slice(2)+Date.now().toString(36),ref='';try{ref=document.referrer?new URL(document.referrer).hostname:''}catch(x){}
function send(ev,p){p.path=location.pathname;p.locale=document.documentElement.lang;p.ref=ref;p.$ip='0.0.0.0';p.$geoip_disable=true;p.$process_person_profile=false;p.$lib='bva-site';
fetch('https://us.i.posthog.com/i/v0/e/',{method:'POST',mode:'no-cors',keepalive:true,credentials:'omit',headers:{'Content-Type':'text/plain'},body:JSON.stringify({api_key:'${POSTHOG_TOKEN}',event:ev,distinct_id:id,properties:p})}).catch(function(){})}
send('site_page_view',{});
function hit(e){var a=e.target.closest&&e.target.closest('a[href*="apps.apple.com"]');if(!a||e.type==='auxclick'&&e.button!==1)return;
var ct='';try{ct=new URL(a.href).searchParams.get('ct')||''}catch(x){}
send('site_store_click',{button:a.id||(a.closest('header')?'nav':a.closest('footer')?'footer':'body'),ct:ct})}
document.addEventListener('click',hit,true);document.addEventListener('auxclick',hit,true);
}catch(x){}})();</script>`;

const pages = []; // {loc, path, kind, group, updated, html}
const cards = []; // verse cards to render (scripts/cards.mjs); also listed in public/social.json for the weekly social pack
const cardBase = (loc, kind, slug) => `/cards/${loc}/${kind}/${slug}`;
// The card verse: content may pin one with "card_ref"; otherwise the first ref short enough to read on a phone.
function heroRef(refs, loc, pinned) {
  const max = loc.startsWith('zh') || loc === 'ko' ? 70 : 200;
  return pinned || refs.find((r) => verse(r, LOCALES[loc].bible).length <= max) || refs[0];
}
const alternates = new Map(); // group -> {loc: path}

function register(group, loc, p) {
  if (!alternates.has(group)) alternates.set(group, {});
  alternates.get(group)[loc] = p;
}

function storeBadge(loc, id) {
  const t = LOCALES[loc].t;
  return `<a class="appstore" href="${storeLink(loc)}" id="${id}" aria-label="${esc(t.ctaButton)}">
<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M17.05 12.54c-.02-2.18 1.78-3.23 1.86-3.28-1.02-1.49-2.6-1.69-3.16-1.71-1.34-.14-2.62.79-3.3.79-.68 0-1.73-.77-2.85-.75-1.46.02-2.82.85-3.57 2.16-1.53 2.65-.39 6.56 1.09 8.71.72 1.05 1.58 2.23 2.71 2.19 1.09-.04 1.5-.7 2.82-.7 1.31 0 1.69.7 2.84.68 1.17-.02 1.92-1.07 2.63-2.12.83-1.22 1.17-2.4 1.19-2.46-.03-.01-2.28-.88-2.3-3.49zM14.9 5.87c.6-.73 1-1.74.89-2.75-.86.03-1.9.57-2.52 1.3-.55.64-1.04 1.67-.91 2.65.96.07 1.94-.49 2.54-1.2z"/></svg>
<span><span class="a-top">${esc(t.download)}</span><span class="a-main">${t.store}</span></span></a>`;
}

function cta(loc, id) {
  const t = LOCALES[loc].t;
  return `<aside class="cta-card"><h2>${esc(t.ctaTitle)}</h2><p>${esc(t.ctaBody)}</p>${storeBadge(loc, id)}</aside>`;
}

function layout({ loc, path: p, group, title, description, body, schema = [], ogType = 'article', image }) {
  const L = LOCALES[loc];
  const t = L.t;
  const alts = alternates.get(group) || { [loc]: p };
  const hreflang = Object.entries(alts)
    .flatMap(([l, ap]) => LOCALES[l].hreflang.map((h) => `<link rel="alternate" hreflang="${h}" href="${abs(ap)}" />`))
    .join('\n');
  const langNav = Object.entries(alts).length > 1
    ? `<nav class="lang-nav" aria-label="${esc(t.languages)}">${Object.entries(alts)
        .map(([l, ap]) => `<a href="${ap || '/'}" hreflang="${LOCALES[l].lang}" lang="${LOCALES[l].lang}"${l === loc ? ' aria-current="page"' : ''}>${LANG_LABEL[l]}</a>`)
        .join('')}</nav>`
    : '';
  const homeHref = L.prefix || '/';
  return `<!DOCTYPE html>
<html lang="${L.lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${abs(p)}" />
${hreflang}
<meta name="apple-itunes-app" content="app-id=${APP_ID}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:type" content="${ogType}" />
<meta property="og:url" content="${abs(p)}" />
<meta property="og:locale" content="${L.ogLocale}" />
<meta property="og:image" content="${image ? SITE + image : `${SITE}/assets/icon.png`}" />
${image ? '<meta property="og:image:width" content="1200" />\n<meta property="og:image:height" content="630" />\n' : ''}<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}" />
<meta name="theme-color" content="#14112C" />
<link rel="icon" href="/assets/icon.png" />
<link rel="apple-touch-icon" href="/assets/icon.png" />
<link rel="stylesheet" href="/styles.css" />
<link rel="stylesheet" href="/pages.css" />
${schema.map(ld).join('\n')}
</head>
<body>
<header><div class="wrap nav">
<a class="brand" href="${homeHref}"><img src="/assets/icon.png" alt="" width="34" height="34" /> Bible Verse Alarm</a>
<nav class="nav-links">${hubLocales.has(loc) ? `<a href="${L.hub}">${esc(t.hub)}</a>` : ''}<a class="nav-cta" href="${storeLink(loc)}">${esc(t.store)}</a></nav>
</div></header>
${body}
<footer><div class="wrap foot-simple">
<span>© 2026 Bible Verse Alarm</span>
${langNav}
<nav>${hubLocales.has(loc) ? `<a href="${L.hub}">${esc(t.hub)}</a>` : ''}${(featureLinks[loc] || []).map((f) => `<a href="${f.path}">${esc(f.label)}</a>`).join('')}<a href="/privacy">${esc(t.privacy)}</a><a href="/terms">${esc(t.terms)}</a><a href="/support">${esc(t.support)}</a></nav>
</div></footer>
${AI_REF_SCRIPT}
${TRACK_SCRIPT}
</body>
</html>
`;
}

const LANG_LABEL = { en: 'English', es: 'Español', 'zh-hant': '繁體中文', 'zh-hans': '简体中文', ko: '한국어' };

function breadcrumbs(loc, trail) {
  const html = `<nav class="crumbs" aria-label="breadcrumb">${trail
    .map((c, i) => (i < trail.length - 1 ? `<a href="${c.path || '/'}">${esc(c.name)}</a><span aria-hidden="true">›</span>` : `<span aria-current="page">${esc(c.name)}</span>`))
    .join('')}</nav>`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
  };
  return { html, schema };
}

// ---------- Content loading ----------
// A locale's copy for one page. zh-hans is derived from zh-hant.
function copyFor(entry, loc) {
  const src = LOCALES[loc].derivedFrom;
  if (!src) return entry.locales[loc];
  const base = entry.locales[src];
  if (!base) return null;
  return JSON.parse(JSON.stringify(base), (k, v) => (typeof v === 'string' && !/^\d{4}-\d{2}-\d{2}$/.test(v) && !['slug', 'refs'].includes(k) ? toHans(v) : v));
}
const pathFor = (loc, kind, slug) => (kind === 'topic' ? `${LOCALES[loc].hub}/${slug}` : kind === 'feature' ? `${LOCALES[loc].prefix}/${slug}` : LOCALES[loc].prefix);

const topics = fs.readdirSync(path.join(ROOT, 'content/topics')).filter((f) => f.endsWith('.json')).sort()
  .map((f) => ({ file: f, ...read(`content/topics/${f}`) }));
// Feature pages: app-intent landing pages ("christian alarm clock"), and pages without verse lists.
const features = fs.existsSync(path.join(ROOT, 'content/features'))
  ? fs.readdirSync(path.join(ROOT, 'content/features')).filter((f) => f.endsWith('.json')).sort().map((f) => ({ file: f, ...read(`content/features/${f}`) }))
  : [];
const RESERVED = new Set(['privacy', 'support', 'terms', 'feedback', 'assets', 'sitemaps', 'es', 'ko', 'zh-hant', 'zh-hans', 'bible-verses-about', 'versiculos-biblicos', 'jingwen', 'seonggu']);
const homes = fs.existsSync(path.join(ROOT, 'content/home'))
  ? fs.readdirSync(path.join(ROOT, 'content/home')).filter((f) => f.endsWith('.json')).map((f) => ({ loc: f.replace('.json', ''), ...read(`content/home/${f}`) }))
  : [];

const builtLocales = (entry) => Object.keys(LOCALES).filter((loc) => {
  const c = copyFor(entry, loc);
  if (!c) return false;
  const usesVerses = (c.groups || []).length > 0 || (c.sections || []).some((s) => s.refs?.length);
  if (usesVerses && !LOCALES[loc].bible) throw new Error(`${entry.file}: ${loc} has verses but no licensed Bible yet`);
  return true;
});

// Register alternates first so every page can emit full reciprocal hreflang.
register('home', 'en', '');
for (const h of homes) {
  register('home', h.loc, LOCALES[h.loc].prefix);
  if (h.loc === 'zh-hant') register('home', 'zh-hans', LOCALES['zh-hans'].prefix);
}
for (const tp of topics) for (const loc of builtLocales(tp)) register(`topic:${tp.id}`, loc, pathFor(loc, 'topic', copyFor(tp, loc).slug));
const hubLocales = new Set(topics.flatMap(builtLocales));
const featureLinks = {}; // loc -> [{path, label}] shown in every footer of that locale (keeps them linked sitewide)
for (const ft of features) {
  for (const loc of builtLocales(ft)) {
    const c = copyFor(ft, loc);
    if (RESERVED.has(c.slug)) throw new Error(`${ft.file}: slug "${c.slug}" is reserved`);
    register(`feature:${ft.id}`, loc, pathFor(loc, 'feature', c.slug));
    (featureLinks[loc] ||= []).push({ path: pathFor(loc, 'feature', c.slug), label: c.nav || c.h1 });
  }
}
for (const loc of hubLocales) register('hub', loc, LOCALES[loc].hub);

// ---------- Topic pages ----------
for (const tp of topics) {
  for (const loc of builtLocales(tp)) {
    const L = LOCALES[loc];
    const c = copyFor(tp, loc);
    const p = pathFor(loc, 'topic', c.slug);
    const count = c.groups.reduce((n, g) => n + g.refs.length, 0);
    const n = (c.title.match(/\d+/) || [])[0];
    if (n && +n !== count) throw new Error(`${tp.file} ${loc}: title says ${n} but page has ${count} verses`);
    const crumbs = breadcrumbs(loc, [
      { name: L.t.home, path: L.prefix }, { name: L.t.hub, path: L.hub }, { name: c.h1, path: p },
    ]);
    const groups = c.groups.map((g) => `<section class="vgroup"><h2>${esc(g.heading)}</h2><p class="reflection">${esc(g.reflection)}</p>
${g.refs.map((r) => `<blockquote class="verse"><p>${esc(verse(r, L.bible))}</p><cite>${esc(refLabel(r, loc))}</cite></blockquote>`).join('\n')}
</section>`);
    // CTA after the first group, once readers have something; second CTA at the end.
    groups.splice(1, 0, cta(loc, 'appstore-mid'));
    const related = (tp.related || [])
      .map((id) => topics.find((x) => x.id === id))
      .filter((x) => x && builtLocales(x).includes(loc))
      .map((x) => { const xc = copyFor(x, loc); return `<li><a href="${pathFor(loc, 'topic', xc.slug)}">${esc(xc.h1)}</a></li>`; });
    const faq = c.faq || [];
    const body = `<main class="article wrap-narrow">
${crumbs.html}
<h1>${esc(c.h1)}</h1>
<p class="lede">${escLinks(c.intro)}</p>
${byline(loc)}
<p class="meta">${count} ${esc(L.t.verses)} · ${esc(L.t.translation)}: ${esc(L.bibleName)} · ${esc(L.t.updated)} <time datetime="${c.updated}">${c.updated}</time></p>
${groups.join('\n')}
${faq.length ? `<section class="faq"><h2>${esc(L.t.faq)}</h2>${faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${escLinks(f.a)}</p></details>`).join('')}</section>` : ''}
${related.length ? `<section class="related"><h2>${esc(L.t.related)}</h2><ul>${related.join('')}<li><a href="${L.hub}">${esc(L.t.hub)}</a></li></ul></section>` : ''}
${cta(loc, 'appstore-end')}
</main>`;
    const schema = [
      {
        '@context': 'https://schema.org', '@type': 'Article', headline: c.h1, description: c.description,
        inLanguage: L.lang, datePublished: c.published || c.updated, dateModified: c.updated,
        mainEntityOfPage: abs(p), image: `${SITE}/assets/icon.png`,
        author: { '@id': `${SITE}/#author` },
        publisher: { '@type': 'Organization', name: 'Bible Verse Alarm', logo: { '@type': 'ImageObject', url: `${SITE}/assets/icon.png` } },
      },
      crumbs.schema,
    ];
    if (faq.length) schema.push({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
    });
    const allRefs = c.groups.flatMap((g) => g.refs);
    const hero = heroRef(allRefs, loc, c.card_ref);
    const card = cardBase(loc, 'topics', c.slug);
    cards.push({ loc, slug: `topics/${c.slug}`, kind: 'topic', url: abs(p), h1: c.h1, title: c.title, description: c.description,
      label: c.h1, verse: verse(hero, L.bible), ref: refLabel(hero, loc) + (L.cardCredit ? ` · ${L.cardCredit}` : ''), sub: `${count} ${L.t.verses}`, image: card });
    pages.push({ loc, path: p, kind: 'topics', updated: c.updated, h1: c.h1, desc: c.description, html: layout({ loc, path: p, group: `topic:${tp.id}`, title: c.title, description: c.description, body, schema, image: `${card}-og.png` }) });
  }
}

// ---------- Feature pages ----------
for (const ft of features) {
  for (const loc of builtLocales(ft)) {
    const L = LOCALES[loc];
    const c = copyFor(ft, loc);
    const p = pathFor(loc, 'feature', c.slug);
    const crumbs = breadcrumbs(loc, [{ name: L.t.home, path: L.prefix }, { name: c.h1, path: p }]);
    // [text](/internal) or [text](https://source) links; external ones are citations to original research.
    const paras = (text) => text.split(/\n\n+/).map((x) => `<p>${esc(x).replace(/\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g, (m, t, u) => (u.startsWith('/') ? `<a href="${u}">${t}</a>` : `<a href="${u}" rel="noopener">${t}</a>`))}</p>`).join('');
    // Optional table: first row is the header.
    const table = (rows) => (rows?.length ? `<div class="table-wrap"><table><thead><tr>${rows[0].map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '');
    const sections = c.sections.map((s) => `<section><h2>${esc(s.heading)}</h2>${paras(s.body)}${table(s.table)}
${(s.refs || []).map((r) => `<blockquote class="verse"><p>${esc(verse(r, L.bible))}</p><cite>${esc(refLabel(r, loc))}</cite></blockquote>`).join('\n')}</section>`);
    if (c.sections.some((s) => s.refs?.length)) sections.push(`<p class="meta">${esc(L.t.translation)}: ${esc(L.bibleName)}</p>`);
    if (ft.id !== 'about') sections.splice(2, 0, cta(loc, 'appstore-mid'));
    const related = (ft.related || [])
      .map((id) => topics.find((x) => x.id === id))
      .filter((x) => x && builtLocales(x).includes(loc))
      .map((x) => { const xc = copyFor(x, loc); return `<li><a href="${pathFor(loc, 'topic', xc.slug)}">${esc(xc.h1)}</a></li>`; });
    const faq = c.faq || [];
    const body = `<main class="article wrap-narrow">
${crumbs.html}
<h1>${esc(c.h1)}</h1>
<p class="lede">${escLinks(c.intro)}</p>
${byline(loc)}
<p class="meta">${esc(L.t.updated)} <time datetime="${c.updated}">${c.updated}</time></p>
${storeBadge(loc, 'appstore-top')}
${sections.join('\n')}
${faq.length ? `<section class="faq"><h2>${esc(L.t.faq)}</h2>${faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${escLinks(f.a)}</p></details>`).join('')}</section>` : ''}
${related.length ? `<section class="related"><h2>${esc(L.t.related)}</h2><ul>${related.join('')}</ul></section>` : ''}
${cta(loc, 'appstore-end')}
</main>`;
    const schema = [
      {
        '@context': 'https://schema.org', '@type': ft.id === 'about' ? 'AboutPage' : 'WebPage', name: c.h1, description: c.description, inLanguage: L.lang, url: abs(p),
        dateModified: c.updated,
        about: ft.id === 'about' ? { '@id': `${SITE}/#author` } : { '@id': `${SITE}/#app` }, publisher: { '@id': `${SITE}/#org` }, author: { '@id': `${SITE}/#author` },
      },
      crumbs.schema,
      entityGraph(loc),
    ];
    if (faq.length) schema.push({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
    });
    const fRefs = c.sections.flatMap((s) => s.refs || []);
    const fHero = fRefs.length ? heroRef(fRefs, loc, c.card_ref) : null;
    const card = cardBase(loc, 'features', c.slug);
    cards.push({ loc, slug: `features/${c.slug}`, kind: 'feature', url: abs(p), h1: c.h1, title: c.title, description: c.description,
      label: c.nav || c.h1, verse: fHero ? verse(fHero, L.bible) : plain(c.intro), ref: fHero ? refLabel(fHero, loc) + (L.cardCredit ? ` · ${L.cardCredit}` : '') : '', sub: '', image: card });
    pages.push({ loc, path: p, kind: 'features', updated: c.updated, h1: c.h1, desc: c.description, html: layout({ loc, path: p, group: `feature:${ft.id}`, title: c.title, description: c.description, body, schema, ogType: 'website', image: `${card}-og.png` }) });
  }
}

// ---------- Hub pages ----------
for (const loc of hubLocales) {
  const L = LOCALES[loc];
  const items = topics.filter((tp) => builtLocales(tp).includes(loc)).map((tp) => ({ c: copyFor(tp, loc), tp }));
  const crumbs = breadcrumbs(loc, [{ name: L.t.home, path: L.prefix }, { name: L.t.hub, path: L.hub }]);
  const body = `<main class="article wrap-narrow">
${crumbs.html}
<h1>${esc(L.t.hub)}</h1>
<p class="lede">${esc(L.t.hubIntro)}</p>
<ul class="topic-grid">${items.map(({ c }) => `<li><a href="${pathFor(loc, 'topic', c.slug)}"><strong>${esc(c.h1)}</strong><span>${esc(c.description)}</span></a></li>`).join('')}</ul>
${cta(loc, 'appstore-end')}
</main>`;
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'CollectionPage', name: L.t.hub, inLanguage: L.lang, url: abs(L.hub),
      mainEntity: { '@type': 'ItemList', itemListElement: items.map(({ c }, i) => ({ '@type': 'ListItem', position: i + 1, name: c.h1, url: abs(pathFor(loc, 'topic', c.slug)) })) },
    },
    crumbs.schema,
  ];
  const updated = items.map(({ c }) => c.updated).sort().at(-1);
  pages.push({ loc, path: L.hub, kind: 'hubs', updated, html: layout({ loc, path: L.hub, group: 'hub', title: `${L.t.hub} | Bible Verse Alarm`, description: L.t.hubIntro, body, schema, ogType: 'website' }) });
}

// ---------- Locale home pages ----------
for (const h of homes) {
  for (const loc of [h.loc, ...(h.loc === 'zh-hant' ? ['zh-hans'] : [])]) {
    const L = LOCALES[loc];
    const c = loc === h.loc ? h : copyFor({ locales: { 'zh-hant': h } }, 'zh-hans');
    const topicLinks = topics.filter((tp) => builtLocales(tp).includes(loc)).slice(0, 8)
      .map((tp) => { const tc = copyFor(tp, loc); return `<li><a href="${pathFor(loc, 'topic', tc.slug)}">${esc(tc.h1)}</a></li>`; });
    const body = `<section class="hero"><div class="hero-sun"></div><div class="hero-inner">
<h1>${esc(c.h1)}</h1>
<p class="sub">${esc(c.sub)}</p>
${storeBadge(loc, 'appstore-hero')}
<p class="hero-note">${esc(c.note)}</p>
<div class="phone"><img src="/assets/screenshot-onboarding.jpg" alt="${esc(c.screenshotAlt)}" width="300" height="652" /></div>
</div></section>
<main class="article wrap-narrow">
${c.sections.map((s) => `<section><h2>${esc(s.heading)}</h2><p>${esc(s.body)}</p></section>`).join('\n')}
${topicLinks.length ? `<section class="related"><h2>${esc(L.t.hub)}</h2><ul>${topicLinks.join('')}<li><a href="${L.hub}">${esc(L.t.hub)} →</a></li></ul></section>` : ''}
${c.faq?.length ? `<section class="faq"><h2>${esc(L.t.faq)}</h2>${c.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${escLinks(f.a)}</p></details>`).join('')}</section>` : ''}
</main>`;
    const schema = [entityGraph(loc)];
    if (c.faq?.length) schema.push({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
    });
    pages.push({ loc, path: L.prefix, kind: 'core', updated: c.updated, html: layout({ loc, path: L.prefix, group: 'home', title: c.title, description: c.description, body, schema, ogType: 'website' }) });
  }
}

// ---------- Write ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, 'static'), OUT, { recursive: true });

// The hand-written English home gets the generated hreflang block + hub link.
const homeAlts = alternates.get('home');
const homeHead = Object.entries(homeAlts).flatMap(([l, ap]) => LOCALES[l].hreflang.map((h) => `<link rel="alternate" hreflang="${h}" href="${abs(ap)}" />`)).join('\n  ');
const indexPath = path.join(OUT, 'index.html');
fs.writeFileSync(indexPath, fs.readFileSync(indexPath, 'utf8')
  .replace('<!-- HREFLANG -->', `${homeHead}\n  ${ld(entityGraph('en'))}`)
  .replace('</body>', `${AI_REF_SCRIPT}\n${TRACK_SCRIPT}\n</body>`));

for (const pg of pages) {
  const file = path.join(OUT, pg.path || 'index', 'index.html');
  if (!pg.path) throw new Error('Generated page cannot overwrite the English home');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (!CT_BY_KIND[pg.kind]) throw new Error(`No App Store tag for page kind ${pg.kind}`);
  fs.writeFileSync(file, pg.html.replaceAll('CT_PAGE_TYPE', CT_BY_KIND[pg.kind]));
}

// Sitemaps: one per locale per page type, plus the hand-written English core pages.
const sm = {};
const add = (name, loc, updated) => (sm[name] ||= []).push({ loc, updated });
add('en-core', abs(''), '2026-10-22');
for (const p of ['/support', '/privacy', '/terms']) add('en-core', abs(p), '2026-10-22');
for (const pg of pages) add(`${pg.loc}-${pg.kind}`, abs(pg.path), pg.updated);
fs.mkdirSync(path.join(OUT, 'sitemaps'), { recursive: true });
for (const [name, urls] of Object.entries(sm)) {
  fs.writeFileSync(path.join(OUT, 'sitemaps', `${name}.xml`), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${u.loc}</loc>${u.updated ? `<lastmod>${u.updated}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);
}
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(sm).sort().map((n) => `<sitemap><loc>${SITE}/sitemaps/${n}.xml</loc></sitemap>`).join('\n')}
</sitemapindex>
`);
const AIC = ENTITY.ai_crawlers;
const group = (agents, allow) => agents.map((a) => `User-agent: ${a}`).join('\n') + (allow ? '\nAllow: /\nDisallow: /feedback\n' : '\nDisallow: /\n');
fs.writeFileSync(path.join(OUT, 'robots.txt'), [
  'User-agent: *\nAllow: /\nDisallow: /feedback\n',
  '# Search engines and AI answer engines: allowed, so we can be found and cited',
  group(AIC.search, true),
  `# AI training crawlers: ${AIC.allow_training ? 'allowed' : 'blocked'} (seo/entity.json allow_training)`,
  group(AIC.training, AIC.allow_training),
  `Sitemap: ${SITE}/sitemap.xml\n`,
].join('\n'));

// /bible-verse-alarm.md: a stable plain-text product summary at a predictable URL for AI agents and crawlers.
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, 'bible-verse-alarm.md'), [
  `# ${ENTITY.name}`, '', `${ENTITY.one_liner.en}`, '',
  `- Website: ${SITE}/`, `- App Store: ${ENTITY.app_store_url}`, `- Maker: ${AUTHOR.name} (${SITE}${AUTHOR.url_path})`, `- Updated: ${today}`, '',
  '## Best for', ENTITY.best_for, '',
  '## Facts', ...ENTITY.facts.en.map((f) => `- ${f}`), '',
  '## Limitations', ...ENTITY.limitations.map((f) => `- ${f}`), '',
  '## Key pages', ...pages.filter((pg) => pg.kind === 'features' && pg.loc === 'en').map((pg) => `- [${pg.h1}](${abs(pg.path)})`), '',
  '## Other languages', ...Object.keys(LOCALES).filter((l) => l !== 'en').map((l) => `- ${LANG_LABEL[l]}: ${abs(LOCALES[l].prefix)}`), '',
].join('\n'));

// llms.txt (llmstxt.org): a plain map of the site for AI agents. Minimal on purpose.
const llmsList = (kind, loc) => pages.filter((pg) => pg.kind === kind && pg.loc === loc).map((pg) => `- [${pg.h1}](${abs(pg.path)}): ${pg.desc}`);
fs.writeFileSync(path.join(OUT, 'llms.txt'), [
  `# ${ENTITY.name}`, '', `> ${ENTITY.one_liner.en}`, '', `Full product summary (facts, limitations): ${SITE}/bible-verse-alarm.md`, '',
  ...ENTITY.facts.en.map((f) => `- ${f}`), `- App Store: ${ENTITY.app_store_url}`, '',
  '## App pages', ...llmsList('features', 'en'), '',
  '## Bible verses by topic (English)', ...llmsList('topics', 'en'), '',
  '## Other languages',
  ...Object.keys(LOCALES).filter((l) => l !== 'en').map((l) => `- ${LANG_LABEL[l]}: ${abs(LOCALES[l].prefix)}`),
  '',
].join('\n'));
fs.writeFileSync(path.join(OUT, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY);

renderCards(OUT, cards);
fs.writeFileSync(path.join(OUT, 'social.json'), JSON.stringify(cards.map(({ label, sub, ...c }) => ({ ...c, pin: `${SITE}${c.image}-pin.png`, og: `${SITE}${c.image}-og.png` })), null, 1));

// pages.json lets CI diff two builds and ping IndexNow only for changed URLs.
const manifest = Object.fromEntries(pages.map((pg) => [abs(pg.path), crypto.createHash('sha1').update(pg.html).digest('hex').slice(0, 12)]));
fs.writeFileSync(path.join(OUT, 'pages.json'), JSON.stringify(manifest, null, 1));

console.log(`Built ${pages.length} generated pages (${[...new Set(pages.map((p) => p.loc))].join(', ')})`);
