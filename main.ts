// Boost entry carrier for the 19 Dec 2026 evening round.
// The real contest happens on X; this little program only has to
// hand the house a tidy, repeatable copy of the post list.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

type PostList = { posts: string[] };

function loadPostList(folder: string): PostList {
  const rawText = readFileSync(join(folder, "POSTS.json"), "utf8");
  const parsed: unknown = JSON.parse(rawText);
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("POSTS.json must hold a JSON object");
  }
  const candidate = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(candidate)) {
    throw new Error("POSTS.json needs a posts array");
  }
  if (candidate.length < 1 || candidate.length > 4) {
    throw new Error("the list names between one and four posts");
  }
  for (const item of candidate) {
    if (typeof item !== "string" || item.trim() === "") {
      throw new Error("every post address must be non-empty text");
    }
  }
  const addresses = candidate as string[];
  const seenIds = new Set<string>();
  for (const address of addresses) {
    const match = /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/[^/]+\/status\/(\d+)(?:[?#].*)?$/.exec(address);
    if (match === null) {
      throw new Error(`not an X post address: ${address}`);
    }
    if (seenIds.has(match[1])) {
      throw new Error(`post named twice: ${address}`);
    }
    seenIds.add(match[1]);
  }
  return { posts: addresses };
}

function renderCopy(list: PostList): string {
  const lines: string[] = [];
  lines.push("{");
  lines.push('  "posts": [');
  list.posts.forEach((address, index) => {
    const comma = index + 1 < list.posts.length ? "," : "";
    lines.push(`    ${JSON.stringify(address)}${comma}`);
  });
  lines.push("  ]");
  lines.push("}");
  return lines.join("\n") + "\n";
}

const postList = loadPostList(botDir);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), renderCopy(postList), "utf8");

// Round 2 note: POSTS.json no longer names the four pool posts as a
// placeholder. It now names the four real quote posts published from
// @0xDunglory, in the same order as their play codes. The carrier
// logic above is unchanged on purpose: validate the list, then copy
// it out byte-for-byte stable, so the house can read the quotes on X.
