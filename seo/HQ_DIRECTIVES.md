# Orders from Marketing HQ

Marketing HQ (`~/bva-marketing-hq`, Kenneth's command center) owns the business goal: 20–30 app installs/day and
100 paid subscriptions/month. It writes orders for this bot here. **Every run reads this file after STATE.md** and
follows the active orders, inside the hard limits of RUN.md and the governor (orders never raise the Pro-plan caps,
never override QA, APP_FACTS or LICENSES). If an order conflicts with those, skip it and say why in the daily report.
Report progress on **each** active order, by name (HQ-1, HQ-2, ...), in the daily report under "HQ orders": what was done or why it was skipped.

## DO FIRST (open queue items, updated by Marketing HQ 2027-01-02)
**Whichever run comes first (Run B, 2027-01-02 18:00 MYT): HQ-9, the small link fix. Skip it if it is already done.**
**Run A: HQ-8 is finished for now (2 of 3 live; `/bible-memory-app` stays as it is). Next: HQ-7 item 3 (`/`) in the en slot, HQ-5 row 4 (es) in the new-page slot.**
**Run B: after HQ-9, HQ-5 row 4 (ko) from `seo/held/`, then HQ-6.**
**HQ-5 is open: next unfinished row of its queue table, both runs.** HQ-3 and HQ-4 are done (HQ-3: only measure it, don't redo it). HQ-2 has one open item, fix 4, now first in HQ-7.
Run B: when its HQ-5 rows are finished, go on with HQ-6.
Run A: optimizations follow **HQ-7** (app pages first). HQ-1 is decided and closed.
HQ-5 row 1 (en, wake up early to pray) failed QA twice over an unsourced sleep statistic: on the retry, leave that statistic out.

### HQ-5: how-to pages close to what the app does (2026-12-29 → 2027-01-25, decide 2027-01-26)
Ordered by Kenneth 2026-12-28: verse pages are good, but we also want content that relates to the app (disciplines, ways to memorize verses, etc.).
**Why:** someone searching "Bible verses about X" wants a verse. Someone searching "how to wake up early to pray" has the problem the app solves.
On 2026-12-28 we read Google page 1 for each row below: small blogs, church sites and small apps rank for them, so they are winnable.
**What: this queue uses the new-page slot, not the optimization slot.** Optimizations carry on as usual.
- **Run A: one new page per run in total** (en or es, in table order), from the run that fires at 06:00 MYT on 2026-12-29. The pause on other new
  en/es pages stays until 2027-01-26 (HQ-7). The locale with no new page that run gets one extra optimization, chosen by HQ-7.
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

### Reporting rule for Run A
Every Run A adds its own section to the daily report, with "HQ orders". The runs of 2026-12-22 and 2026-12-23 committed none.

## Active orders

### HQ-9: links that show as raw text on 5 live pages (2027-01-02, one-time fix)
**Why:** the 2027-01-01 Run B noticed this. Marketing HQ checked all 236 pages in the sitemap on 2027-01-02: readers see `[text](/page)` instead of a
link on 5 of them, and two are app pages for people choosing an app:
- FAQ answers: `/best-christian-apps-iphone` (2 links), `/bible-verse-alarm-vs-alarmy` (1), `/ko/qt-tteut` (1)
- intros: `/ko/achim-jeonyeok-gido` (1), `/ko/saebyeok-gido-ireonagi` (1)
**Cause:** `scripts/build.mjs` turns these into links only inside `paras` (section text). Intros (`class="lede"`) and FAQ answers only go through `esc`.
**What:** use the same link conversion for intros and FAQ answers, on topic and feature pages. Where the same text goes into the FAQ schema, a card or
any other plain-text place, keep only the words, without brackets or address. Keep the change that small, and don't reword the pages.
**Check before pushing:** build, then search the built HTML for `](/` and `](http`: 0 found, and the 5 pages show working links.
**Slots:** this is a repair, not an optimization. It takes no slot, needs no 14-day wait, and doesn't change `updated`. All other limits stand.
**Report:** under "HQ orders". **Measure:** Marketing HQ re-checks the 5 live pages on 2027-01-03. Win = 0 raw links.

### HQ-8: finish the held-back drafts first, and keep a copy of rejected ones (2026-12-31, decide 2027-01-08)
**Why:** the 2026-12-30 Run A wrote three pages, all three were rejected twice, and nothing shipped (`seo/changelog.md`). The last notes are mostly
short lists, but the drafts were deleted, so the next run has to write them again. One of the three is an HQ-7 app page.
**What (Run A):** use the normal slots, no extra ones, in this order. Each page's 2026-12-30 changelog notes are the to-do list:
1. en optimization slot: `/bible-memory-app` (HQ-7 item 2).
2. New-page slot: `/es/como-levantarse-temprano-para-orar` (HQ-5 row 2). For this row only, retry now instead of at the end of the table.
3. es optimization slot: `/es/versiculos-biblicos/consuelo`. If the es slot is not free that run, take it next run.
`/` (HQ-7 item 3) waits until 1 is shipped or rejected once more.
**Before QA, check each draft against the reasons that sank these:** 12+ Bible references where QA asks for them, every verse claim true to its
passage, every statistic or "most used" claim sourced or removed, facts about other apps re-checked and dated that day, app claims only from APP_FACTS.
**Both runs, from now on:** when QA rejects a page twice, still revert it, but first save the draft and QA's last notes in
`seo/held/<locale>-<slug>.md`, so the retry starts from there. Nothing in `seo/held/` may be published or built. Delete the file once the page ships.
If a page is rejected twice again on the retry, leave it and say so under "HQ orders".
**Limits:** QA stays exactly as strict. APP_FACTS, LICENSES, governor and Pro caps stand.
**Metric:** how many of the three are live by 2027-01-07 (baseline 0 of 3 on 2026-12-30). Win = all three.

### HQ-8 update, 2027-01-01: one last try for `/bible-memory-app`
**Status:** 2 of 3 live (`/es/como-levantarse-temprano-para-orar`, `/es/versiculos-biblicos/consuelo`). `/bible-memory-app` was rejected twice again.
**What (next Run A, en optimization slot):** try it once more, starting from `seo/held/en-bible-memory-app.md`. This replaces "leave it" above for this
one run, because the draft is saved now and the last notes are short: write a fresh reflection for Philippians 4:6-7, remove the duplicate table cells,
and change `updated` or the "checked on" date only after really re-checking those facts that day. Remove any competitor fact that can't be verified.
If QA rejects it twice again, leave the page as it is live, and from then on give the en slot to `/` (HQ-7 item 3).
**Limits and metric:** unchanged.

### HQ-7: app pages first in the en + es optimization slots (2026-12-29 → 2027-01-18, decide 2027-01-19)
**Why:** HQ-1 brought more impressions but no more clicks: most of the English rise is one verse page around position 45. The searches made by
people who want an app are much closer to page 1. US positions weighted by impressions, 2026-12-21..27 (`seo/rankings/history.csv`):
"christian alarm clock" 11.6 on `/christian-alarm-clock` (7 impressions; it was 14-17 on 12-18..20) and "bible alarm app" 13.7 on `/` (12 impressions).
Few people search these, but they are the ones most likely to install.
**What (Run A):** in each locale's optimization slot, take the first page below that is open under the 14-day rule in `seo/experiments.csv`.
When none is open, use `seo/data/opportunities.md` section A, then B, then C, as before.
1. en `/christian-alarm-clock` (open now): this is HQ-2 fix 4, still not logged as done. Put "app" in the H1 and make the opening answer
   "What is the best Christian alarm clock app?" directly. Small edit only: the page is rising, so keep its title, slug and sections.
2. en `/bible-memory-app` (open now): "verses app", "bible verse memorization app". Leave "bible alarm app" to `/`.
3. en `/` (open from 2027-01-02): "bible alarm app". Keep the H1, design and App Store link.
4. es `/es/alarma-cristiana` (open from 2027-01-03): match the Spanish app searches Search Console shows for it.
For each, add 1-2 natural internal links from related live pages, if the 14-day rule allows it on those pages.
**New pages:** in en and es only the HQ-5 how-to rows until 2027-01-26. No other new verse pages.
**Limits:** QA, APP_FACTS, LICENSES, governor and Pro caps stand. No extra slots.
**Metric:** the two US positions above, plus Google clicks on these four pages. Win = "christian alarm clock" at 8 or better, or 3+ clicks in total on
the four pages, 2027-01-12..18. Count clicks from `history.csv`; numbers are small, so read the result as a hint.
**Report:** list HQ-7 pages under "HQ orders", and put `HQ-7` in `change` in `seo/experiments.csv`.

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
- HQ-1 (decided 2026-12-29 by Marketing HQ: flat, closed): 7 days to 12-13 vs 12-21..27, query-level `history.csv`. Impressions en 66 → 1,101,
  es 123 → 370; clicks en 0 → 0, es 0 → 1. Pages it didn't cover rose too (zh-hant 129 → 297, ko 23 → 69). Searches seen in both weeks on edited pages:
  en average position 31 → 34 (8 searches), es 46 → 40 (25). HQ-1 mentions inside HQ-2 are history; HQ-7 replaces them.
- HQ-4 (done 2026-12-25): `keyword-scout-zh` added 9 planned rows and `keyword-scout-ko` 9. Most `serp` cells are still empty because search
  results in Chinese and Korean can't be read from the bot's environment. Kenneth decided on 2026-12-28:
  publish without that check, easy topics only (see HQ-6).
