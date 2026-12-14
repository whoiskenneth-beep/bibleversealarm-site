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

## Finished orders
(none yet)
