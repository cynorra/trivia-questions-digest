// Releases queued rewritten guides from scripts/data/rewrite-queue.json to the live database.
// Rule: at most 2 guides go live per day per site, new posts and rewrites counted together.
// So this sends up to (2 - new posts dated today - rewrites already sent today), in queue order.
//   node scripts/push-rewrites.mjs [--dry-run]
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { guideRow } from "../src/lib/frontmatter.js";

const DAILY_LIMIT = 2;
const FILE = "scripts/data/rewrite-queue.json";
const dry = process.argv.includes("--dry-run");
const state = JSON.parse(readFileSync(FILE, "utf8"));
const today = new Date().toISOString().slice(0, 10);

if (!state.queue.length) { console.log("Rewrite queue is empty."); process.exit(0); }
// Older state files only have lastPushed (one rewrite a day); count that as one.
const sentToday = state.lastPushed === today ? (state.pushedToday ?? 1) : 0;
const newToday = readdirSync("src/content/guides")
  .filter((f) => f.endsWith(".md"))
  .filter((f) => guideRow(f, readFileSync(`src/content/guides/${f}`, "utf8")).published_at?.slice(0, 10) === today).length;
const room = DAILY_LIMIT - newToday - sentToday;
console.log(`${today}: ${newToday} new post(s), ${sentToday} rewrite(s) already sent; room for ${Math.max(room, 0)}.`);
if (room <= 0) process.exit(0);

for (let i = 0; i < room && state.queue.length; i++) {
  const slug = state.queue[dry ? i : 0];
  execFileSync(process.execPath, ["scripts/push-guides.mjs", slug, ...(dry ? ["--dry-run"] : [])], { stdio: "inherit" });
  if (dry) continue;
  state.queue.shift();
  state.pushedToday = (state.lastPushed === today ? (state.pushedToday ?? 1) : 0) + 1;
  state.lastPushed = today;
  writeFileSync(FILE, JSON.stringify(state, null, 2) + "\n");
  console.log(`Rewrite sent: ${slug}. ${state.queue.length} left.`);
}
