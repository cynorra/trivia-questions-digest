# Trivia Questions Digest (`triviaquestionsdigest.com`) — Project Memory & Change Log

## Editorial & AdSense Rules
- **Reject keyword-scraper hallucinations:** Never publish drafts that pull off-topic autocomplete phrases (such as gaming terms inside science trivia articles).
- **Minimum depth on published guides:** Every published guide should stay comfortably above 700 words with accurate geography/trivia facts and zero AI slop.
- **No quality-gate weakening:** Keep all test/audit scripts untouched.

---

## Change Log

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
