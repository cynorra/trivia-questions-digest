# Trivia Questions Digest (`triviaquestionsdigest.com`) — Project Memory & Change Log

## Editorial & Content-Quality Rules (originally written for AdSense; still apply for Google indexing and Adcash review)
- **Reject keyword-scraper hallucinations:** Never publish drafts that pull off-topic autocomplete phrases (such as gaming terms inside science trivia articles).
- **Minimum depth on published guides:** Every published guide should stay comfortably above 700 words with accurate geography/trivia facts and zero AI slop.
- **No quality-gate weakening:** Keep all test/audit scripts untouched.

---

## Change Log

### 2026-12-20 — Guide deepening, batch 1 (2 guides)
- `how-to-get-better-at-trivia` (754 -> ~1,250 words: spaced repetition boxes, mnemonics, question patterns, live-quiz pressure) and `how-to-write-trivia-questions` (754 -> ~1,230 words: question types table, accepted answers, numbers/dates, 5-point check, common mistakes table). Pushed with `node scripts/push-guides.mjs <slug> <slug>`, committed ffc819f, deploy succeeded, live content verified, IndexNow sent. These two used today's 2-per-day publishing quota.
- **Next in queue (2 per day max):** trivia-round-ideas, bible-trivia-questions-for-small-groups, movie-trivia-night-building-a-round-around-famous-lines, spooky-party-game-blueprint-halloween-trivia-misconceptions, flag-colors-and-symbols, world-capitals-people-get-wrong, books-of-the-bible-in-order, asian-countries-by-region. Workflow: edit md, `npm test`, `node scripts/check-links.mjs`, `push-guides <slug>`, commit+push, IndexNow.

### 2026-12-20 — IndexNow batch + Bing Webmaster findings
1. **IndexNow sent for all live sites** (Bing/Yandex/Seznam/Naver) from the live sitemaps. For this site: `api.indexnow.org` and `bing.com/indexnow` answered 403 (UserForbiddedToAccessSite) although the key file `/indexnow-key.txt` is live and correct, but Bing Webmaster's IndexNow page still showed all 105 URLs as submitted "today 18:23" (source Self). Yandex, Naver, Seznam accepted (200). Cause of the 403 unknown; no action needed. Site is verified in Bing (imported from GSC).
2. **Bing performance:** 218 impressions / 3 clicks since 2026-11-04 (daily 4-17 impressions since ~11-20). Queries are long-tail with 1-10 impressions each at avg position 4-10 (e.g. midwest 12 states quiz 10 imp pos 6.5, southern states map quiz 5, 13 colonies variants, blank/empty world map, family game night trivia, trivia tie-breaker/scoring). Low impressions = tiny query volume + Bing's small share + new domain; not a ranking or technical problem.
3. **Titles/descriptions of the matching pages are already keyword-aligned** (midwest, southern, 13 colonies, americas, world map, hard geography, family trivia, trivia rules/scoring), so rewriting them is low value. Real levers: more depth on guides, external links, and Google indexing (GSC request indexing ~10/day, priority list in the 2026-12-20 GSC entry).
4. **Manual submit notes:** GSC URL Inspection -> Request indexing (~10 URLs/day); Bing Webmaster -> Submit URLs (bulk) is optional since IndexNow already works. Full URL list: sitemap-0.xml (105 URLs). Skip legal pages (about, privacy, terms, contact).

### 2026-12-20 — Monetization switched from AdSense to Adcash
1. **Adcash AutoTag added** in `src/layouts/Base.astro` (`aclib.js` + `aclib.runAutoTag({ zoneId: 'lrnjn7rgbk' })`), loaded on every page view, independent of the cookie banner (owner's decision: ads must load unconditionally).
2. **AdSense script and `google-adsense-account` meta removed** from the layout. Reason: Adcash's guides say Google disallows pop-ups/pop-unders on pages running AdSense code (Adcash's claim, verify in Google policy); Adcash AutoTag rotates pop-under, interstitial, in-page push and video slider. Decision: Adcash stays, no AdSense application for this site.
3. **Text updated:** cookie banner and `/privacy/#cookies` now only mention Adcash. `ads.txt` and `adsensePublisherId` in `src/site.config.js` were left untouched (harmless). Cookie banner no longer gates any script.
4. **Notes:** Adcash reviews each site before ads go live (zones may be blank until approved; thin/duplicate content is a rejection reason). Loading ad scripts without consent is a legal risk for EU/EEA/UK/CH visitors (owner informed and accepted). Commits: f97ca98 (Adcash ungated), cfa5f10, 26e6753 (AdSense removed).
5. **Supersedes** the 2026-12-20 GSC plan item "postpone AdSense application": there is no AdSense application for this site anymore; the indexing plan (deepen thin guides, request indexing, external links) still applies.
6. **Extra Adcash zones added (same day):**
   - Video slider zone `12580146`: `aclib.runVideoSlider` called next to `runAutoTag` in the head loader in `Base.astro` (AutoTag also rotates a video slider, so overlap is possible). Commit 3695baf.
   - Display banner 336x280 zone `12580138` (above footer) and 300x100 zone `12580150` (below header), both on every page via `src/components/AdBanner.astro` (props: zoneId, width, height, id). `aclib.js` loads async, so the component injects the `runBanner` script into its slot once `window.aclib` exists (polls up to 10 s); Adcash renders into the parent element of the calling script. Slots reserve their height to avoid layout shift. Commits adadb19, 3526dec.
   - Ad load is heavy now (2 banners + video slider + AutoTag formats); watch page speed and indexing. Add new zones only after checking per-format earnings in the Adcash dashboard.

### 2026-12-20 — GSC Indexing Diagnosis (no code changes)
1. **GSC (sc-domain) state:** 17 indexed, 119 not indexed. Reasons: 73 "Crawled - currently not indexed", 24 "Discovered - currently not indexed", 15 redirect, 6 duplicate (Google chose other canonical), 1 404. Hub pages (`/trivia/`, `/daily-trivia/`, `/map-quizzes/`, `/fun-facts/`) and guides are in the crawled-not-indexed group. First indexing was 2026-11-04 (new domain).
2. **Technical setup verified clean:** robots.txt allows all, `sitemap-index.xml` + `sitemap-0.xml` status "Success" (103 pages discovered, 105 URLs in live sitemap, all inspected pages present), crawl/fetch/indexing allowed. Not a bug: Google judges the pages low value / site low trust (new domain).
3. **Thin-ish guides (shortest 10, 714-765 words; guide avg 831):** bible-trivia-questions-for-small-groups, flag-colors-and-symbols, world-capitals-people-get-wrong, movie-trivia-night-building-a-round-around-famous-lines, books-of-the-bible-in-order, how-to-get-better-at-trivia, how-to-write-trivia-questions, asian-countries-by-region, spooky-party-game-blueprint-halloween-trivia-misconceptions, trivia-round-ideas.
4. **Plan:** stop adding new content; deepen those guides toward ~1,200 words (priority: how-to-get-better-at-trivia, how-to-write-trivia-questions, trivia-round-ideas first), max 2 republished/new per day; request indexing for top hubs/guides in GSC (~10/day); build a few external links; recheck index count in 2-3 weeks; postpone AdSense application until index ratio improves.

### 2026-12-16 — Thin Guide Deepening & Broken Draft Removal
1. **Deleted broken draft:** Removed `src/content/guides/space-and-animal-trivia-stories-behind-science-trivia.md` (contained off-topic "Animal Crossing" autocomplete headings injected into a science/astronomy trivia draft) and removed it from `scripts/data/rewrite-queue.json` if queued.
2. **Deepened all 4 thin published guides above 750+ words (0 published guides under 700 words remaining):**
   - `sports-trivia-night-designing-balanced-rounds-for-every-fan.md` (added scoring, pacing & tiebreaker host notes)
   - `central-and-south-america-map-guide.md` (added Guianas & Caribbean island-chain landmarks)
   - `the-13-colonies-on-the-map.md` (added explanation of why Maine & Vermont are excluded from the original 13)
   - `continents-and-oceans.md` (added continental boundary tiebreakers & Southern Ocean recognition)
