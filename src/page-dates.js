// Content dates of every non-guide page (shown on the page and used for <lastmod>).
// Change a date only when the page's content changes.
import { CATS } from "./lib/trivia/cats.js";
import { PAGES as GEO_PAGES } from "./lib/geo/pages.js";
import { COUNTRY_PAGES } from "./lib/trivia/country-facts.js";
const D = "2026-11-02";
const paths = [
  "/", "/trivia/", "/community/", "/fun-facts/", "/random-trivia-questions/", "/guides/", "/how-we-write-questions/",
  "/about/", "/author/eren-simsir/", "/contact/", "/editorial-policy/", "/privacy/", "/terms/", "/disclaimer/",
  "/map-quizzes/", "/daily-trivia/", "/spirit-animal-quiz/", "/daily-geography-quiz/", "/geography-trivia/", "/how-we-make-our-maps/",
  ...CATS.map((c) => `/trivia/${c.slug}/`),
  ...GEO_PAGES.map((p) => `/${p.slug}/`),
  ...COUNTRY_PAGES.map((c) => `/${c.slug}/`),
];
export const PAGE_DATES = Object.fromEntries(paths.map((p) => [p, { published: D }]));

PAGE_DATES["/privacy/"] = { ...PAGE_DATES["/privacy/"], updated: "2026-12-01" };
// 2026-12-12: explanations rewritten and rechecked (dated figures, wording); author bio corrected.
for (const p of ["/trivia/black-history-trivia/", "/trivia/disney-trivia/", "/trivia/easter-trivia/", "/trivia/80s-trivia/", "/trivia/family-trivia/", "/trivia/halloween-trivia/", "/trivia/guess-the-movie/", "/trivia/nba-quiz/", "/trivia/90s-trivia/", "/trivia/pop-culture-trivia/", "/trivia/2000s-trivia/", "/author/eren-simsir/"]) PAGE_DATES[p] = { ...PAGE_DATES[p], updated: "2026-12-12" };

export function pageDates(path) {
  const d = PAGE_DATES[path];
  if (!d) throw new Error(`No date for ${path} in src/page-dates.js`);
  return { published: new Date(d.published), updated: d.updated ? new Date(d.updated) : undefined };
}
export function lastModified(path) {
  const d = PAGE_DATES[path];
  return d ? d.updated ?? d.published : undefined;
}
