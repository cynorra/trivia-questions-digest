# Trivia Questions Digest (`triviaquestionsdigest.com`) — Project Memory & Change Log

## Editorial & Content-Quality Rules (originally written for AdSense; still apply for Google indexing and Adcash review)
- **Reject keyword-scraper hallucinations:** Never publish drafts that pull off-topic autocomplete phrases (such as gaming terms inside science trivia articles).
- **Minimum depth on published guides:** Every published guide should stay comfortably above 700 words with accurate geography/trivia facts and zero AI slop.
- **No quality-gate weakening:** Keep all test/audit scripts untouched.

---

## Change Log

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
