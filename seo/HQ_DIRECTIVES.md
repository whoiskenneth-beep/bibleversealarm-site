# Orders from Marketing HQ

Marketing HQ (`~/bva-marketing-hq`, Kenneth's command center) owns the business goal: 20–30 app installs/day and
100 paid subscriptions/month. It writes orders for this bot here. **Every run reads this file after STATE.md** and
follows the active orders, inside the hard limits of RUN.md and the governor (orders never raise the Pro-plan caps,
never override QA, APP_FACTS or LICENSES). If an order conflicts with those, skip it and say why in the daily report.
Report progress on **each** active order, by name (HQ-1, HQ-2, ...), in the daily report under "HQ orders": what was done or why it was skipped.

## DO FIRST (open queue items, updated by SEO HQ 2026-12-28)
**HQ-5 is open: next unfinished row of its queue table, both runs.** HQ-2, HQ-3 and HQ-4 are done (HQ-3: only measure it, don't redo it).
Run B: when its HQ-5 rows are finished, go on with HQ-6.
Run A also still owes the HQ-1 verdict (see "Two reporting fixes for Run A").

### HQ-5: how-to pages close to what the app does (2026-12-29 → 2027-01-25, decide 2027-01-26)
Ordered by Kenneth 2026-12-28: verse pages are good, but we also want content that relates to the app (disciplines, ways to memorize verses, etc.).
**Why:** someone searching "Bible verses about X" wants a verse. Someone searching "how to wake up early to pray" has the problem the app solves.
On 2026-12-28 we read Google page 1 for each row below: small blogs, church sites and small apps rank for them, so they are winnable.
**What: this queue uses the new-page slot, not the optimization slot.** Optimizations carry on as usual.
- **Run A: one new page per run in total** (en or es, in table order), from the run that fires at 06:00 MYT on 2026-12-29. HQ-1's pause on new
  en/es pages stays for everything else. The locale with no new page that run keeps HQ-1's extra optimization until HQ-1 is decided.
- **Run B: one new page per run in total**, in table order. "SERP unverifiable" is not a reason to skip: the check is done (last column).

| # | Run | Locale | Main search | Suggested slug | Angle that makes it ours | Page 1 on 2026-12-28 |
|---|---|---|---|---|---|---|
| 1 | A | en | how to wake up early to pray | `/how-to-wake-up-early-to-pray` | night-before setup, moving 15 min earlier, a first-5-minutes plan, what to do after a missed day | mixed: #1 is a small site's 2012 post, plus Val Marie Paper, YouTube |
| 2 | A | es | cómo levantarse temprano para orar / orar en la madrugada | `/es/como-levantarse-temprano-para-orar` | same problem, written natively; madrugada wording | weak: YouTube, Facebook, a machine-translated page |
| 3 | A | en | scripture memorization methods | `/scripture-memorization-methods` | compare methods side by side (first letters, spaced review, word-order rebuild, writing, audio): who each suits, minutes a day | mixed: ministries, small memory apps |
| 4 | A | es | cómo memorizar versículos bíblicos | `/es/como-memorizar-versiculos-biblicos` | steps + a 7-day plan; add `es` to `seonggyeong-amsong-beop.json` | mixed: YouTube, small memory apps |
| 5 | A | en | christian morning routine | `/christian-morning-routine` | 10, 20 and 30-minute versions, before work and with small kids | small blogs, Reddit |
| 6 | A | es | cómo hacer un devocional diario | `/es/como-hacer-un-devocional` | paso a paso, first 10 minutes, one worked example | mixed: bible.com, small ministries |
| 7 | A | en | how to practice spiritual disciplines daily | `/daily-spiritual-disciplines` | not the head term "spiritual disciplines" (books own it): a small daily plan, one discipline at a time | small blogs, Cru, Crossway |
| 8 | A | en | how to stop hitting snooze (Christian) | `/how-to-stop-hitting-snooze` | practical fixes + what Scripture does and doesn't say about sleep; no guilt | small ministries, blogs |
| 1 | B | zh-hant | 如何背聖經 / 背聖經方法 | `/zh-hant/ruhe-bei-shengjing` | 步驟 + 複習表; add `zh-hant` to `seonggyeong-amsong-beop.json` | 導航會, small church sites, a memory app |
| 2 | B | ko | 새벽기도 일어나는 방법 | `/ko/saebyeok-gido-ireonagi` | 전날 준비, 15분씩 앞당기기, 처음 5분 | 지식iN, small blogs, a small app |
| 3 | B | zh-hant | 晨禱怎麼開始 | `/zh-hant/chendao-zenme-kaishi` | 5 分鐘晨禱流程, not a prayer-text collection | small sites, YouTube |
| 4 | B | ko | 성경 통독 방법 | `/ko/seonggyeong-tongdok-bangbeop` | 하루 분량별 비교 (10/20/30분), 밀렸을 때 | small blogs, church sites |

**Each page:** a feature page (`content/features/`), answer-first, useful even to someone who never installs the app. One section says honestly where an
alarm helps and where it doesn't, using APP_FACTS only (don't mention a prayer mission until APP_FACTS confirms it). Mention the app once or twice, no pitch.
Link to and from the nearest live page (en: `/how-to-read-the-bible-every-morning`, `/stop-checking-phone-first-thing`, `/how-to-memorize-bible-verses`;
same idea in other languages) and keep each one's intent separate: if a draft answers the same question as a live page, improve that page instead and say so.
Statistics need a named, dated source. If QA rejects twice, log it and take the next row next run; retry the skipped row once at the end.
Add each row to `seo/keywords/<lang>.csv` when you start it.
**Limits:** QA, APP_FACTS, LICENSES, governor and Pro caps stand. No extra pages beyond the slot.
**Metric:** App Store clicks per visit in `seo/data/store_clicks.md` ("app + how-to pages" vs "verse pages"), plus Google impressions of these pages.
Baseline: click counting began 2026-12-28, so there is no earlier number; Apple counted 4 first-time downloads from websites in 2026-12-01..26 and
4 in November (all websites, not only ours). New pages usually need 2-6 weeks to be seen, so on 2027-01-26 judge impressions first, clicks second.

### HQ-6: Chinese + Korean pages without the Google check, easy topics only (2026-12-28, decide 2027-01-31)
Approved by Kenneth 2026-12-28 ("Yes, easy topics only").
**Why:** Chinese and Korean search results can't be read from the bot's environment, so planned rows with an empty or `unchecked` `serp` cell were stuck.
Chinese pages brought 7 of our 9 Google clicks in the 7 days to 2026-12-26.
**What (Run B only, zh-hant + ko):** after the HQ-5 Run B rows, use the normal new-page slot for `planned` rows that pass the "easy" test below, even if
the search check can't be done. This is an exception to the `serp` rule in RUN.md step 2 and PLAYBOOK §4, for these two locales only.
Try the check once first. If it works, follow its verdict (`giants` = skip). If it doesn't, write `unchecked` in `serp` and carry on.
**Easy = all of these:**
- a specific phrase with a clear question or need, not a head term (not 每日靈修, 靈修默想, 오늘의 말씀 기도);
- a full answer fits on one page, using the Bible texts marked USE in LICENSES;
- not another brand or app (갓피플, 매일성경, 생명의 삶, 카카오), and not an "app" or statistics search;
- not looking for a file, picture or product (圖片, 早安圖, 日曆, 金句卡, pdf, ppt, 배경화면, 액자), or for English wording;
- no live or HQ-5 page already answers it. If one does, improve that page in an optimization slot instead.
If unsure, it is not easy: skip it. Rows to look at first, each still has to pass the test: zh-hant 靈修筆記, 靈修分享, 聖經金句 喜樂;
ko 말씀 묵상 시간, 말씀 묵상 구절, 세겹줄 성경말씀. If no row passes, publish nothing new and say so.
**Limits:** QA, APP_FACTS, LICENSES, governor and Pro caps stand. No extra pages beyond the slot.
**Report:** under "HQ orders": the keyword, why it counts as easy, and whether the check worked. Put `HQ-6` in the daily report line for each page.
**Metric:** Google impressions and clicks of the HQ-6 pages. Baseline 0 (new pages); all pages, 7 days to 2026-12-26: Chinese 7 clicks, Korean 0.

### HQ-3: New Year wording on the new-beginnings page (2026-12-24, decide 2027-01-08)
**Why:** the New Year is a week away and the site has no page aimed at "Bible verses for the new year". New en pages are paused (HQ-1) and would not
rank in time. This page fits, and Google began showing it on 2026-12-22 (12 impressions, 0 clicks, positions 10-79, `seo/rankings/history.csv`).
**What:** use the en optimization slot for this one page. Add one H2 with an answer-first intro (40-60 words) for "Bible verses for the new year",
using verses already on the page where they fit, and one FAQ about starting a daily Bible habit in January that mentions the app once, softly.
Work "new year" into the title or description if it reads naturally. Keep the slug, H1 topic and existing groups. Set `updated`, log it in
`seo/experiments.csv` with `HQ-3`. It was published 2026-12-09, so the 14-day rule allows it. No new page, no extra slot; QA and all limits stand.
**Measure:** this page's clicks + impressions to 2027-01-06, against the 12 impressions / 0 clicks above.

### Two reporting fixes for Run A
1. Every Run A adds its own section to the daily report, with "HQ orders". The runs of 2026-12-22 and 2026-12-23 committed none.
2. The HQ-1 verdict is due from the Run A that fires at **06:00 MYT on 2026-12-29** (that is 22:00 UTC on 2026-12-28, so your log may say
   2026-12-28). Write the comparison in that run's report; Marketing HQ reads it at 08:00 MYT.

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

### HQ-2: get named by ChatGPT (2026-12-17, HQ re-checks around 2027-01-16)
Approved by Kenneth 2026-12-17 (relayed by Marketing HQ). **HQ-2 is active now, for both runs, alongside HQ-1.** HQ-1 only decides what en/es do with the new-page slot until 2026-12-29; it does not block HQ-2.
**Why:** on 2026-12-17 ChatGPT named us in 0 of 8 app prompts (en01, en03, en05, es01, es03, zh01, zh15, ko01), one run each.
Google AI Mode named us in 4 of 8 and Bing's AI in 4 of 7. Rows are in `geo/manual.csv`. One run per prompt is a hint, not a trend.

**What we confirmed (2026-12-17)**
- Access is not the problem. Ten key pages answer 200 to the OAI-SearchBot and ChatGPT-User user agents, robots.txt allows both, and
  ChatGPT itself opened `/christian-alarm-clock` and `/best-christian-apps-iphone` when asked.
- ChatGPT read **old copies**: "Updated 2026-11-25" for a page changed 2026-12-14, and the pre-2026-12-16 H1 of the other.
- Bing is not the problem: 93 pages in its index, no crawl errors. It also still shows the old `/christian-alarm-clock` title.
- For "christian alarm clock app" on Bing, WAKE's page is the 2nd web result and ours is the 8th. Its title is "Christian Alarm Clock App
  for iPhone and Android". Our title gained "App" only on 2026-12-14, and our H1 still lacks it.
- Our homepage has about 90 words. Its title and H1 say neither "app", "iPhone" nor "Christian alarm clock".
- At least two other apps are called "Bible Verse Alarm" or "Bible Verse Alarm Clock". Our own store name changes by country
  (Mexico: "Alarma Bíblica: Dios Primero"; Taiwan: "經文鬧鐘：每天以神為先"; Korea: "성경 말씀 알람: 하나님 먼저"), and our pages don't mention those names.
- WAKE is also on Android. We are iPhone only, and en03 and en05 don't say "iPhone".
- Pages edited on 2026-12-15 and 2026-12-16 kept their old `updated` date.
**What we are guessing:** that clearer wording, one clear identity and fresher copies will get us named. Not proven.

**Fixes: existing pages only, no new pages in any language for this order, no extra slots.** An HQ-2 fix uses a normal optimization slot
on a page that passes the 14-day rule in `seo/experiments.csv`. Log each one there with `HQ-2` in `change`.
1. **Run A, next run: `/`** (`static/index.html`). It is also an eligible HQ-1 section A row ("bible verse alarm clock", pos 6.7).
   Put "Christian alarm clock app for iPhone" in the title and description, and the `seo/entity.json` one-liner in the visible text.
   Add a short plain section: what it is, how it stops, who it is for, iPhone only. Keep the hero H1, design and App Store link.
2. **Run B, one per run:** `/zh-hant/shengjing-naozhong`, then `/ko/seonggyeong-allam-app`. Answer-first opening that matches zh01/zh15
   and ko01, and one line giving the app's local App Store name.
3. **Run A, es, after the HQ-1 fallback pages:** `/es/alarma-cristiana`, same treatment for es01/es03.
4. **From 2026-12-28, after its experiment verdict:** `/christian-alarm-clock`. Put "app" in the H1 and make the opening answer en03 directly.
5. **Every changed page, both runs, from now on:** set `updated` to the day of the edit. `/bible-memory-app` and
   `/best-christian-apps-iphone` get theirs corrected at their next eligible edit, not before.
Don't chase en05 ("Christian morning routine"): it is won by large devotional apps.
Check every local store name against the live App Store page before writing it.
**Limits:** QA, APP_FACTS, LICENSES, Pro caps and all RUN.md hard limits stand. Store listing changes, outreach, posting and accounts are
Kenneth's to decide: recommend only.
**Metric:** ChatGPT mentions on the same 8 prompts, baseline 0 of 8. Count our local store names as mentions too.
**Report:** list HQ-2 fixes under "HQ orders" in the daily report.

### HQ-2 update, 2026-12-18: a fixed queue, plus 2 how-to pages in buyers' own words
**Why:** the 2026-12-17 runs read HQ-2 but did none of it. Run A optimized forgiveness and fe; Run B did nothing ("no 4-20 query").
HQ-2 pages **do not need a position 4-20 query**. "No 4-20 query" or "no GSC data" is not a reason to skip them.
Also, on 2026-12-18 an AI check using customers' own words scored 0 of 20. ChatGPT named no app in 7 of 8 answers, and Google linked articles,
not apps. Our two how-to pages answer exactly these questions, but neither was cited.
**2026-12-18 Run B skipped both items without a reason and did not mention HQ-2 (pages were eligible: no change in 14 days). Do them on the next Run B. `seo/RUN.md` §2.1 now puts this queue first.**
**Queue: each run does its next unfinished item first, in the run's own optimization slot.** HQ-1's extra en/es slot still goes to section A.
If an item is done, take the next one. If a run skips an item, it must say why under "HQ orders".

| Run | Locale | Page | Do |
|---|---|---|---|
| A | en | `/` (`static/index.html`) | HQ-2 fix 1 above (overdue since 2026-12-18) |
| A | en | `/stop-checking-phone-first-thing` | buyer-words pass (below) |
| A | en | `/how-to-read-the-bible-every-morning` | buyer-words pass (below) |
| A | es | `/es/alarma-cristiana` | HQ-2 fix 3, after the HQ-1 es fallback list |
| B | zh-hant | `/zh-hant/shengjing-naozhong` | HQ-2 fix 2 |
| B | ko | `/ko/seonggyeong-allam-app` | HQ-2 fix 2 |

Expected order: Run A on 2026-12-19 MYT does `/`, 2026-12-20 does `/stop-checking-phone-first-thing`, and 2026-12-21 does
`/how-to-read-the-bible-every-morning`. Run B on 2026-12-18 MYT does `/zh-hant/shengjing-naozhong` and `/ko/seonggyeong-allam-app`.
Run A is allowed 2 en optimizations per day, so `/` and the first how-to page may share a run.

**Buyer-words pass (the two how-to pages):** use these customer sentences as H2 or FAQ questions where they read naturally, with light
edits only (no stuffing; skip any that don't fit the page):
- `/stop-checking-phone-first-thing`: "My phone goes straight to social media every morning. How do I read my Bible first instead?",
  "How do I stop scrolling in bed and pray first thing in the morning?", "I hit snooze until I'm out of time. What helps?"
- `/how-to-read-the-bible-every-morning`: "How can I start my day anchored in God's Word?", "How do I make a daily quiet time that actually
  sticks?", "My time with God depends on my mood. How do I make it consistent?", "I'm a busy mom with no time for devotions in the morning. What helps?"
Answer each one first in 40-60 words: a short, practical routine. Any statistic needs a named, dated source, never invented. Mention
Bible Verse Alarm once or twice as one practical option, never as a pitch. Keep the rest of each page; set `updated`; log it in
`seo/experiments.csv` with `HQ-2 buyer words` in `change` and baseline "not cited in 2026-12-18 buyer-words AI check (0/20)".
**Metric for this part:** the same 10 buyer-words prompts (Marketing HQ keeps them), baseline 0 of 20, re-run with the ChatGPT check around 2027-01-16.

### HQ-2 update, 2026-12-22: one queue item was skipped, do it on the next Run A
**Why:** the run logged as 2026-12-21 run A (06:00 MYT on 2026-12-22) used its en slot on `/bible-verses-about/grief` (position 79.5) and did not do
or mention `/how-to-read-the-bible-every-morning`, the last open en item in the queue above. That page has not been changed since 2026-10-24,
so the 14-day rule does not block it. `/`, `/stop-checking-phone-first-thing`, `/es/alarma-cristiana` and both Run B items are done, thank you.
**What:** next Run A: take `/how-to-read-the-bible-every-morning` first, in the en optimization slot, exactly as described under "Buyer-words pass".
If it can't be done, say why under "HQ orders". Nothing else changes; the other en slot follows HQ-1 as before.
**Measure:** same as HQ-2 buyer words (baseline 0 of 20, re-check around 2027-01-16).
**Until:** done once it is logged in `seo/experiments.csv` with `HQ-2 buyer words`.

## Finished orders
- HQ-4 (done 2026-12-25): `keyword-scout-zh` added 9 planned rows and `keyword-scout-ko` 9. Most `serp` cells are still empty because search
  results in Chinese and Korean can't be read from the bot's environment. Kenneth decided on 2026-12-28:
  publish without that check, easy topics only (see HQ-6).
