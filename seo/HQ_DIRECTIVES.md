# Orders from Marketing HQ

Marketing HQ (`~/bva-marketing-hq`, Kenneth's command center) owns the business goal: 20–30 app installs/day and
100 paid subscriptions/month. It writes orders for this bot here. **Every run reads this file after STATE.md** and
follows the active orders, inside the hard limits of RUN.md and the governor (orders never raise the Pro-plan caps,
never override QA, APP_FACTS or LICENSES). If an order conflicts with those, skip it and say why in the daily report.
Report progress on each active order in the daily report under "HQ orders".

## Active orders

### HQ-1: "Fix, don't add" for en + es (2026-12-15 → 2026-12-28, decide 2026-12-29)
Approved by Kenneth 2026-12-14.
**Why:** 224 pages live but average position ~29 (page 3) and 1 click/week. A page moving from #8 to #3 earns more clicks than
another new page at #50. Spanish impressions fell 55% last week.
**What Run A does (en + es), every run in the window:**
- Write **no new pages** in en or es. Skip step 2 (New pages) of RUN.md for these locales.
- Use the freed new-page slot for one extra optimization per locale, on top of `optimizations_per_day`.
- Optimizations come from `seo/data/opportunities.md` **section A (positions 4–20)**, top rows first, for en + es. Still skip pages
  changed in the last 14 days per `seo/experiments.csv`. If section A has no eligible en/es row left, use section B, then C.
  Fix per RUN.md step 1: title/meta to match the query wording, answer-first intro, the FAQ the query implies, internal links.
- Log every change in `seo/experiments.csv` with its baseline (position, CTR, impressions) and `review_after` = +14 days.
- Monday extras (positions 4–20 fix, GEO) still happen as usual.
**Run B (zh-hant + ko):** unchanged, normal pace.
**Limits:** all RUN.md hard limits stand: qa-gatekeeper on every changed page, APP_FACTS, LICENSES, Pro caps. The extra
optimization replaces the new page; it never adds work beyond the run's usual budget.
**Metric:** en + es Google clicks and impressions (Search Console), plus the average position of the optimized queries,
compared with the 7 days to 2026-12-13. Baseline: sitewide 1 click / 369 impressions; en 66 impressions / 0 clicks,
es 112 impressions / 0 clicks (`seo/reports/weekly/2026-12-14.md`).
**Report:** every Run A daily report lists, under "HQ orders", which pages were optimized for HQ-1 and the queries targeted.
**On 2026-12-29:** the first Run A that day compares the metric to the baseline in its daily report and recommends
continue / stop. The order stays active until Marketing HQ moves it to "Finished orders".

### HQ-1 update, 2026-12-15: what to work on when the top rows are blocked, and how to count clicks
**Why:** the first HQ-1 run skipped Spanish, because every position 4-20 Spanish query sits on `/es/versiculos-biblicos/dormir`,
which changed on 2026-12-14. Most other top pages also changed that day, so without a fallback Run A could idle until 12-28.
**1. Fallback pages for Run A** (none logged as changed in the last 14 days in `seo/experiments.csv`, checked 2026-12-15). When section A
has no eligible row for a locale, work down this list, then continue with sections B and C. "Position 50+" is not a reason to skip:
- en: `/bible-memory-app` (60 impressions, pos 32.3; "verses app" pos 18.6), then `/best-christian-apps-iphone`
  ("christian devotional app for iphone" pos 41, "christian iphone app" pos 51). Install-intent pages come first.
- es: `/es/versiculos-biblicos/mujeres` ("versículos para mujeres con propósito" pos 54), then `/es/versiculos-biblicos/consuelo`
  ("versiculos para la tristeza" pos 41), then `/es/versiculos-biblicos/jovenes` (47 impressions, pos 49.8).
Re-check the 14-day rule before each edit. Same budget and same QA as HQ-1.
**2. Count clicks per page, not per query.** `seo/rankings/history.csv` is split by query, and Search Console leaves rare queries out of that
view. For 9 pages, 2026-11-14 to 12-12, it shows 2 clicks / 570 impressions, while the page-level baselines logged in
`seo/experiments.csv` on 2026-12-14 add up to 33 clicks / 2,156 impressions. On 2026-12-29 judge HQ-1 on page-level totals if the run
has them; if it only has query-level data, say so in the report and compare like with like.
**Until:** same window as HQ-1 (decide 2026-12-29).

## Finished orders
(none yet)
