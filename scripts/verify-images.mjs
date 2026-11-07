/**
 * Verification for the image set:
 *   1. every file in public/images is byte-unique (SHA-256)
 *   2. no image path is referenced twice across /data and /components
 *   3. every referenced path exists on disk
 *   4. no remote image URLs anywhere in the source
 *
 *   node scripts/verify-images.mjs
 */
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMAGES = path.join(ROOT, "public", "images");
const SRC_DIRS = ["data", "components", "app"].map((d) => path.join(ROOT, d));

async function walk(dir, test) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full, test)));
    else if (test(e.name)) out.push(full);
  }
  return out;
}

let failed = false;
const fail = (m) => {
  failed = true;
  console.log("FAIL  " + m);
};
const pass = (m) => console.log("ok    " + m);

// 1. byte-unique files
const imageFiles = await walk(IMAGES, (n) => /\.(jpe?g|png|webp|avif)$/i.test(n));
const byHash = new Map();
for (const f of imageFiles) {
  const hash = crypto.createHash("sha256").update(await fs.readFile(f)).digest("hex");
  const rel = path.relative(IMAGES, f).split(path.sep).join("/");
  if (byHash.has(hash)) fail(`duplicate bytes: ${rel} == ${byHash.get(hash)}`);
  else byHash.set(hash, rel);
}
if (byHash.size === imageFiles.length)
  pass(`${imageFiles.length} image files, all SHA-256 unique`);

// 2 + 3. references
const srcFiles = [];
for (const d of SRC_DIRS) srcFiles.push(...(await walk(d, (n) => /\.(jsx?|mjs)$/.test(n))));

const refs = new Map();
for (const f of srcFiles) {
  const text = await fs.readFile(f, "utf8");
  for (const m of text.matchAll(/["'`](\/images\/[^"'`]+\.(?:jpe?g|png|webp|avif))["'`]/g))
    refs.set(m[1], [...(refs.get(m[1]) || []), path.relative(ROOT, f)]);
  // static imports, e.g. "@/public/images/hero/hero-main.jpg"
  for (const m of text.matchAll(/["'`]@\/public(\/images\/[^"'`]+\.(?:jpe?g|png))["'`]/g))
    refs.set(m[1], [...(refs.get(m[1]) || []), path.relative(ROOT, f)]);
}

for (const [ref, where] of refs) {
  if (where.length > 1) fail(`referenced ${where.length}x: ${ref} (${where.join(", ")})`);
  const onDisk = path.join(ROOT, "public", ref.replace(/^\//, ""));
  try {
    await fs.access(onDisk);
  } catch {
    fail(`referenced but missing on disk: ${ref}`);
  }
}
if (![...refs.values()].some((w) => w.length > 1))
  pass(`${refs.size} image references, none used twice`);

// every file on disk is actually used
const used = new Set([...refs.keys()].map((r) => r.replace("/images/", "")));
for (const rel of byHash.values())
  if (!used.has(rel)) console.log(`note  unreferenced file: ${rel}`);

// 4. remote image hosts
const REMOTE = /(images\.unsplash\.com|pexels\.com|pinimg\.com|googleusercontent|cdn\.shopify|istockphoto|gettyimages)/;
let remoteHits = 0;
for (const f of [...srcFiles, path.join(ROOT, "next.config.mjs")]) {
  let text;
  try {
    text = await fs.readFile(f, "utf8");
  } catch {
    continue;
  }
  text.split("\n").forEach((line, i) => {
    if (REMOTE.test(line)) {
      remoteHits++;
      fail(`remote image host in ${path.relative(ROOT, f)}:${i + 1}: ${line.trim().slice(0, 90)}`);
    }
  });
}
if (!remoteHits) pass("no remote image hosts in app/, components/, data/ or next.config.mjs");

console.log(failed ? "\nVERIFY FAILED" : "\nVERIFY PASSED");
process.exitCode = failed ? 1 : 0;
