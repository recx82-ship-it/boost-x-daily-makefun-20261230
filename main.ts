// Entry for make.fun's daily boost-x bounty.
//
// The entry is POSTS.json beside this file: one "posts" array holding
// up to four X status URLs. This program validates that shape, then
// copies the file byte-for-byte to MAKEFUN_OUTPUT_DIR (or /output)
// and reads the copy back to verify it. No network, no dependencies,
// and running it twice writes exactly the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const STATUS_PATH = /^\/[A-Za-z0-9_]+\/status\/(\d+)$/;

function fail(message: string): never {
  throw new Error(`POSTS.json: ${message}`);
}

function postId(value: unknown): string {
  if (typeof value !== "string") fail("every post must be a URL string");
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    fail(`not a URL: ${value}`);
  }
  if (url.protocol !== "https:") fail(`not an https URL: ${value}`);
  if (url.hostname !== "x.com" && url.hostname !== "twitter.com") {
    fail(`not an X URL: ${value}`);
  }
  const match = STATUS_PATH.exec(url.pathname);
  if (!match) fail(`not an X status URL: ${value}`);
  return match[1];
}

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POSTS.json");
const bytes = readFileSync(sourcePath);

let data: unknown;
try {
  data = JSON.parse(bytes.toString("utf8"));
} catch {
  fail("not valid JSON");
}
if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail("top level must be an object");
}
const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) fail('"posts" must be an array');
if (posts.length > 4) fail(`at most 4 posts allowed, got ${posts.length}`);

const ids = new Set<string>();
for (const post of posts) {
  const id = postId(post);
  if (ids.has(id)) fail(`duplicate post id: ${id}`);
  ids.add(id);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "POSTS.json");
writeFileSync(outputPath, bytes);

if (!readFileSync(outputPath).equals(bytes)) {
  throw new Error("output copy does not match POSTS.json byte-for-byte");
}
