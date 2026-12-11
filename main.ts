// Boost-x-daily 20261210: hand in four quote posts from @cancan2799.
// The entry is the posts themselves; this program only carries their
// addresses from the repository into the output directory, unchanged.
//
// Round: boost-x-daily-20261210-2000, $100, free.
// Closes Sat 12 Dec 2026 03:00 WIB (2026-12-11T20:00:00Z).
// Play code: makefun-alpaca-limerick-elm (code 0 of 4).
// Pool floor: 2130517402744131860 (Cloud Media Shrinker).
// The four quotes answer, in order:
//   1. farming-game reply 2130763620006973748 (thread post under Shelf-Made)
//   2. Shelf-Made Tycoon 2130763312912814529
//   3. bounty-launch reply 2130624765668794682 (thread post under Heyron)
//   4. Heyron 2130624450911736060
// Each @makefunai post was liked from @cancan2799 before quoting.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(data.posts)) {
  throw new Error("POSTS.json must hold a posts list");
}
if (data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("expected between 1 and 4 posts");
}

const seen = new Set<string>();
for (const item of data.posts) {
  if (typeof item !== "string") {
    throw new Error("every post address must be a string");
  }
  const match = item.match(
    /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/cancan2799\/status\/(\d+)$/,
  );
  if (!match) {
    throw new Error(`not a @cancan2799 status address: ${item}`);
  }
  if (seen.has(match[1])) {
    throw new Error(`duplicate post id: ${match[1]}`);
  }
  seen.add(match[1]);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, "POSTS.json"),
  JSON.stringify({ posts: data.posts }, null, 2) + "\n",
  "utf8",
);
console.log(`main.ts: wrote ${data.posts.length} post address(es) from @cancan2799 to out/POSTS.json`);
