// Boost-x entry validator and copier.
// Reads POSTS.json next to this file, checks its four X links,
// then writes the identical bytes into the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const folder = dirname(fileURLToPath(import.meta.url));
const inputPath = join(folder, "POSTS.json");
const raw = readFileSync(inputPath);
const parsed = JSON.parse(raw.toString("utf8")) as { posts?: unknown };

if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
  throw new Error("POSTS.json must contain an object");
}
const list = parsed.posts;
if (!Array.isArray(list) || list.length === 0 || list.length > 4) {
  throw new Error("posts must be an array with one to four links");
}

const seen = new Set<string>();
for (const entry of list) {
  if (typeof entry !== "string") throw new Error("each post must be text");
  const url = new URL(entry);
  const parts = url.pathname.split("/").filter(Boolean);
  const validHost = url.hostname === "x.com" || url.hostname === "twitter.com";
  const validPath = parts.length === 3 && parts[1] === "status" && /^\d+$/.test(parts[2]);
  if (url.protocol !== "https:" || !validHost || !validPath) {
    throw new Error(`bad X status link: ${entry}`);
  }
  if (seen.has(parts[2])) throw new Error(`repeated post id: ${parts[2]}`);
  seen.add(parts[2]);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
const outputPath = join(destination, "POSTS.json");
writeFileSync(outputPath, raw);
const written = readFileSync(outputPath);
if (!written.equals(raw)) throw new Error("copied POSTS.json differs from source");
console.log(`boost-x ready: ${list.length} validated posts copied`);
