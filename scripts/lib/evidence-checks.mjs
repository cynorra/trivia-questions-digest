// Evidence checks shared with materialguides (copy of the bottom half of its scripts/lib/guide-audit-extra.mjs: keep them in sync).
// Pure functions plus one network check, no other dependencies.

// ---------------------------------------------------------------------------------------------------------------
// Evidence checks, added Dec 2026 after a review found guides with invented tables, wrong arithmetic and confident
// claims without a source (a brick-tie count off by 7x, an "IRC table" that does not exist, raw LaTeX on the page).
// Rules: no raw LaTeX, no "mandate/never/always" voice, no unsourced durability or percentage claims, no product
// names in advice, a cited code or standard needs a source link, and the slug has to match the title.
// ---------------------------------------------------------------------------------------------------------------

const BRANDS = /\b(Simpson|Strong-Tie|TRUEGRID|Roman PRO|Zinsser|CORE Gravel|Rust-Oleum|Behr|Sherwin|Benjamin Moore|Home Depot|Lowe['’]s|Menards)\b/;
const UNSOURCED = [
  [/\bwithin \d+(?:\s?(?:to|-)\s?\d+)? (?:months?|years?)\b/i, 'durability timeline ("within N years")'],
  [/\b(?:last|lasts|lasting) (?:\d+ or \d+|\d+(?:\s?(?:to|-)\s?\d+)?) years\b/i, "lifespan claim"],
  [/\bup to \d{2,3}%/i, '"up to N%" claim'],
  [/\b\d,?\d{3} ?PSI\b[^.]{0,60}\b(?:down|drops?|reduc\w+|falls?)\b/i, "strength-loss figure"],
];
const CODE_CITE = /\b(?:IRC|IBC|ASTM|ACI|AWPA|AWC|TMS|ANSI)\b[ -]?(?:Section |Table |No\. )?[A-Z]{0,2}\d/;
const SLUG_STOP = new Set(["vs", "and", "the", "for", "do", "i", "need", "how", "much", "many", "to", "of", "in", "a", "per", "or", "with", "what", "is", "guide", "calculator"]);
// "## Sources", "## Official Sources and Verification", "## Sources and Further Reading"
const SOURCES_HEAD = /^##\s+(?:Official\s+)?Sources\b.*$/m;
const stem = (w) => w.replace(/(ing|es|s)$/i, "");

/** Tokens of a slug or title without stop words and numbers, lower-cased and stemmed. */
const stems = (s) => String(s).toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !SLUG_STOP.has(w) && !/^\d+x?\d*$/.test(w)).map(stem);

/**
 * @param {object} fm frontmatter (title, description)
 * @param {string} body markdown body
 * @param {string} [slug] file name without .md; enables the slug/title check
 * @param {{latex?: "forbid"|"allow", brands?: boolean, trustedHosts?: string[]}} [opts] per-site switches: a site that renders KaTeX
 *   sets latex "allow"; a site whose subject is products or legal cases sets brands false; trustedHosts lists the domains
 *   (suffix match, *.gov always allowed) an external link may point to
 * @returns {string[]} problems
 */
export function evidenceProblems(fm, body, slug = "", opts = {}) {
  const { latex = "forbid", brands = true, trustedHosts = null } = opts;
  const out = [...tableProblems(body)];
  if (trustedHosts) out.push(...untrustedLinks(body, trustedHosts));
  const parts = body.split(SOURCES_HEAD);
  const main = parts[0];
  const sources = parts.slice(1).join("\n");

  if (latex === "forbid" && /\$\$|\\(?:text|frac|times|approx)\b/.test(body)) out.push("raw LaTeX in the page (it does not render); write formulas in plain text");

  for (const h of body.match(/^##+\s.+$/gm) || []) {
    if (/\b(mandates?|mandatory|strict(?:ly)?)\b/i.test(h)) out.push(`absolute heading: "${h.replace(/^#+\s*/, "")}"`);
  }
  // "always round up" is a plain arithmetic rule, so "always" is not counted.
  const absolute = (main.match(/\b(never|must|mandate[sd]?|strictly)\b/gi) || []).length;
  if (absolute >= 6) out.push(`commanding voice: ${absolute} uses of never/must/mandate (use "usually", "commonly", "check the maker")`);

  for (const [re, label] of UNSOURCED) {
    const m = re.exec(main);
    if (m) out.push(`${label} without a source: "${main.slice(Math.max(0, m.index - 25), m.index + m[0].length + 20).replace(/\s+/g, " ").trim()}"`);
  }
  const brand = brands ? BRANDS.exec(main) : null;
  if (brand) out.push(`product or store name in the advice: "${brand[0]}" (name a product only in Sources)`);

  if (CODE_CITE.test(main) && !/https?:\/\//.test(sources)) out.push("cites a code or standard but the Sources section has no external link");

  if (slug) {
    const s = stems(slug);
    const t = new Set(stems(`${fm.title || ""} ${fm.description || ""}`));
    if (s.length >= 3) {
      const hit = s.filter((w) => t.has(w)).length;
      if (hit / s.length < 0.4) out.push(`slug does not match the title: "${slug}" vs "${fm.title}"`);
    }
  }
  return out;
}

/**
 * External links in the Sources section that no longer exist (404 or 410). Network failures, 403 and timeouts are
 * ignored on purpose: many sites block scripts, and a flaky network must not stop the daily run.
 * @returns {Promise<string[]>} problems
 */
export async function brokenSources(body, fetchImpl = globalThis.fetch) {
  const sources = body.split(SOURCES_HEAD).slice(1).join("\n");
  const urls = [...new Set([...sources.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]))];
  const out = [];
  for (const u of urls) {
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 12000);
      const r = await fetchImpl(u, { method: "GET", redirect: "follow", signal: ctl.signal, headers: { "user-agent": "Mozilla/5.0" } });
      clearTimeout(timer);
      if (r.status === 404 || r.status === 410) out.push(`source link is dead (${r.status}): ${u}`);
    } catch { /* offline, blocked or slow: not a verdict */ }
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// Added 2026-12-12 after a live review found generated guides linking to invented look-alike domains
// (rockstarfunds.com, rockstarpresents.com, rockstarhq.com) and a table whose cells were written as <div> instead of <td>.
// ---------------------------------------------------------------------------------------------------------------

/** Host of every external link in the body (markdown links and href attributes). */
export function linkHosts(body) {
  const urls = [...body.matchAll(/\]\((https?:\/\/[^)\s]+)\)|href="(https?:\/\/[^"]+)"/g)].map((m) => m[1] || m[2]);
  return urls.map((u) => { try { return [u, new URL(u).hostname.toLowerCase().replace(/^www\./, "")]; } catch { return [u, ""]; } });
}

/** Links whose domain is not on the site's list of trusted publishers. Government sites (.gov) are always allowed. */
export function untrustedLinks(body, trustedHosts) {
  const ok = (h) => h.endsWith(".gov") || trustedHosts.some((t) => h === t || h.endsWith("." + t));
  return linkHosts(body).filter(([, h]) => !ok(h)).map(([u]) => `link to a domain that is not on the trusted list (invented or unreliable source?): ${u}`);
}

/** HTML tables whose rows are malformed: cells written as <div>, or rows with a different cell count than the header. */
export function tableProblems(body) {
  const out = [];
  for (const t of body.match(/<table[\s\S]*?<\/table>/g) || []) {
    if (/<tr>[\s\S]*?<div>[\s\S]*?<\/td>/.test(t) || /<\/td>\s*<div>/.test(t)) { out.push("HTML table has cells written as <div> instead of <td>"); continue; }
    const head = (t.match(/<th\b/g) || []).length;
    for (const row of t.match(/<tr>[\s\S]*?<\/tr>/g) || []) {
      const cells = (row.match(/<td\b/g) || []).length;
      if (cells && head && cells !== head) { out.push(`HTML table row has ${cells} cells but the header has ${head}`); break; }
    }
  }
  return out;
}

/** Every external link (body and Sources) whose domain does not resolve, or that answers 404/410. */
export async function deadLinks(body, fetchImpl = globalThis.fetch) {
  const out = [];
  for (const [u] of linkHosts(body)) {
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 12000);
      const r = await fetchImpl(u, { method: "GET", redirect: "follow", signal: ctl.signal, headers: { "user-agent": "Mozilla/5.0" } });
      clearTimeout(timer);
      if (r.status === 404 || r.status === 410) out.push(`link is dead (${r.status}): ${u}`);
    } catch (e) {
      const code = e?.cause?.code || e?.code || "";
      if (code === "ENOTFOUND") out.push(`link domain does not exist: ${u}`);
    }
  }
  return out;
}
