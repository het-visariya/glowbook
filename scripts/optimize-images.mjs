/**
 * One-off image pipeline for public/images.
 *
 * Resizes and recompresses every sourced photograph in place as progressive
 * JPEG, strips camera metadata, and prints the resulting dimensions so the
 * numbers in /data/gallery.js can be kept honest.
 *
 *   node scripts/optimize-images.mjs          # write
 *   node scripts/optimize-images.mjs --check  # report only, change nothing
 *
 * Budgets: hero <= ~350 KB, everything else <= ~200 KB.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMAGES = path.join(ROOT, "public", "images");
const CHECK = process.argv.includes("--check");

// `fit: "cover"` + an explicit height crops to that exact ratio; height null
// keeps the photo's own ratio and only caps the width.
// `trimTop` drops that fraction of the source height before the resize, to
// pull a subject that sits low in frame up into a short card.
const RULES = [
  { dir: "hero", width: 2400, height: null, quality: 78 },
  {
    dir: "services/bridal-makeup.jpg",
    width: 1120, height: 1400, quality: 80, trimTop: 0.26,
  },
  { dir: "services", width: 1120, height: 1400, quality: 80 },
  // Busy, high-detail frame: needs a lower quality to stay under 200 KB.
  { dir: "interior/collection.jpg", width: 1050, height: 1400, quality: 62 },
  { dir: "interior", width: 1400, height: 933, quality: 80 },
  { dir: "gallery", width: 1200, height: null, quality: 80 },
  { dir: "team", width: 800, height: 1000, quality: 82 },
  { dir: "before-after", width: 1600, height: 900, quality: 80 },
  { dir: "og", width: 1200, height: 630, quality: 80 },
];

function ruleFor(rel) {
  const key = rel.split(path.sep).join("/");
  // Longest match wins, so a per-file rule beats its directory's rule.
  return RULES.filter((r) => key === r.dir || key.startsWith(r.dir + "/")).sort(
    (a, b) => b.dir.length - a.dir.length
  )[0];
}

async function walk(dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (/\.(jpe?g|png)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

const files = (await walk(IMAGES)).sort();
let total = 0;
const over = [];
const dims = [];

for (const file of files) {
  const rel = path.relative(IMAGES, file);
  const rule = ruleFor(rel);
  if (!rule) {
    console.log(`SKIP  ${rel} (no rule)`);
    continue;
  }

  // Read first: on Windows sharp keeps the input handle open, and writing
  // back to the same path while it is held fails with UNKNOWN/EBUSY.
  const input = await fs.readFile(file);
  const before = input.length;

  let source = input;
  if (rule.trimTop) {
    const src = await sharp(input).rotate().toBuffer();
    const meta = await sharp(src).metadata();
    const top = Math.round(meta.height * rule.trimTop);
    source = await sharp(src)
      .extract({ left: 0, top, width: meta.width, height: meta.height - top })
      .toBuffer();
  }

  let pipeline = sharp(source)
    .rotate() // honour EXIF orientation before metadata is stripped
    .resize({
      width: rule.width,
      height: rule.height ?? undefined,
      fit: rule.height ? "cover" : "inside",
      position: rule.height ? sharp.strategy.attention : "centre",
      withoutEnlargement: true,
    })
    .jpeg({ quality: rule.quality, progressive: true, mozjpeg: true });

  const buf = await pipeline.toBuffer();
  const meta = await sharp(buf).metadata();

  if (!CHECK) await fs.writeFile(file, buf);
  total += buf.length;
  dims.push({ rel, w: meta.width, h: meta.height });

  const budget = rel.startsWith("hero") ? 350 : 200;
  const kb = buf.length / 1024;
  if (kb > budget) over.push(`${rel} ${kb.toFixed(0)} KB > ${budget} KB`);

  console.log(
    `${(before / 1024).toFixed(0).padStart(6)} KB -> ${kb
      .toFixed(0)
      .padStart(5)} KB  ${String(meta.width).padStart(4)}x${String(
      meta.height
    ).padEnd(4)}  ${rel}`
  );
}

console.log(`\n${files.length} files, ${(total / 1024 / 1024).toFixed(2)} MB total`);
console.log("\nDimensions for /data/gallery.js:");
for (const d of dims.filter((d) => d.rel.startsWith("gallery")))
  console.log(`  ${d.rel.split(path.sep).join("/")}  width: ${d.w}, height: ${d.h}`);

if (over.length) {
  console.log("\nOVER BUDGET:");
  for (const o of over) console.log("  " + o);
  process.exitCode = 1;
} else {
  console.log("\nAll files within budget.");
}
