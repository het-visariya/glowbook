// Composite the Hero's actual scrims over the actual hero photo at four
// viewports and report the WORST-CASE (brightest) pixel behind the text block,
// then the WCAG contrast ratio against each text colour used there.
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const HERO =
  path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "public/images/hero/hero-main.jpg");
const ESP = [28, 25, 23]; // espresso-900 #1c1917

const lerp = (a, b, t) => a + (b - a) * t;

// Tunable scrim config — mirrors the Tailwind classes in Hero.jsx.
const CFG = {
  // bg-gradient-to-r from/via/to
  r: [Number(process.env.R0 ?? 0.90), Number(process.env.R1 ?? 0.70), Number(process.env.R2 ?? 0.10)],
  // bg-gradient-to-t from (bottom) / via / to (top), narrow-viewport only
  t: [Number(process.env.T0 ?? 1.0), Number(process.env.T1 ?? 0.90), Number(process.env.T2 ?? 0.20)],
  // bg-gradient-to-b from/via/to
  b: [Number(process.env.B0 ?? 0.30), Number(process.env.B1 ?? 0.0), Number(process.env.B2 ?? 1.0)],
  // viewport below which the extra vertical scrim applies
  stackBelow: Number(process.env.STACK ?? 1024),
};

// Below md the horizontal scrim is gentler; the vertical one carries the text.
CFG.rm = [
  Number(process.env.RM0 ?? 0.75),
  Number(process.env.RM1 ?? 0.55),
  Number(process.env.RM2 ?? 0.25),
];

const scrimR = (fx, narrow) => {
  const r = narrow ? CFG.rm : CFG.r;
  return fx <= 0.5 ? lerp(r[0], r[1], fx / 0.5) : lerp(r[1], r[2], (fx - 0.5) / 0.5);
};

// "to top" => `from` sits at the BOTTOM. fy is measured from the top.
const scrimTopMobile = (fy) =>
  fy <= 0.5
    ? lerp(CFG.t[2], CFG.t[1], fy / 0.5)
    : lerp(CFG.t[1], CFG.t[0], (fy - 0.5) / 0.5);

const scrimB = (fy) =>
  fy <= 0.5
    ? lerp(CFG.b[0], CFG.b[1], fy / 0.5)
    : lerp(CFG.b[1], CFG.b[2], (fy - 0.5) / 0.5);

const over = (c, a) => c.map((ch, i) => ch * (1 - a) + ESP[i] * a);

const lin = (v) => {
  const s = v / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
};
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => {
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
};

// h1 is text-4xl (36px) and up, so it is "large text" -> 3:1.
// Body copy and the small button label are normal size -> 4.5:1.
const TEXT = [
  { name: "white h1 (large)", col: [255, 255, 255], need: 3.0 },
  { name: "brand-300 h1 tail (large)", col: [211, 187, 151], need: 3.0 },
  { name: "stone-200 body", col: [231, 229, 228], need: 4.5 },
  { name: "white button label", col: [255, 255, 255], need: 4.5 },
];

const VIEWPORTS = [
  { w: 375, h: 812 },
  { w: 768, h: 1024 },
  { w: 1280, h: 800 },
  { w: 1920, h: 1080 },
  // object-position flips at md (768); the stacked scrim flips at lg (1024).
].map((v) => ({
  ...v,
  mobile: v.w < CFG.stackBelow,
  posX: v.w < 768 ? 0.72 : 0.62,
}));

let anyFail = false;
const meta = await sharp(HERO).metadata();

for (const vp of VIEWPORTS) {
  // object-cover + object-position 72%/62% center
  const posX = vp.posX;
  const scale = Math.max(vp.w / meta.width, vp.h / meta.height);
  const dw = Math.ceil(meta.width * scale);
  const dh = Math.ceil(meta.height * scale);
  const offX = Math.round((dw - vp.w) * posX);
  const offY = Math.round((dh - vp.h) * 0.5);

  const { data } = await sharp(HERO)
    .resize(dw, dh)
    .extract({ left: offX, top: offY, width: vp.w, height: vp.h })
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Text block: max-w-7xl (1280) container, px-6, inner max-w-2xl (672).
  const containerW = Math.min(vp.w, 1280);
  const left = Math.round((vp.w - containerW) / 2) + 24;
  const right = Math.min(left + 672, vp.w - 24);
  // Vertically centred content; sample a generous band around the middle.
  const top = Math.round(vp.h * 0.22);
  const bottom = Math.round(vp.h * 0.82);

  let worst = null;
  let worstL = -1;
  for (let y = top; y < bottom; y++) {
    const fy = y / vp.h;
    for (let x = left; x < right; x++) {
      const i = (y * vp.w + x) * 3;
      let c = [data[i], data[i + 1], data[i + 2]];
      c = over(c, scrimR(x / vp.w, vp.w < 768));
      if (vp.mobile) c = over(c, scrimTopMobile(fy));
      c = over(c, scrimB(fy));
      const L = lum(c);
      if (L > worstL) {
        worstL = L;
        worst = c.map(Math.round);
      }
    }
  }

  console.log(
    `\n${vp.w}x${vp.h}${vp.mobile ? "  [stacked scrim]" : ""}` +
      `  brightest pixel behind text: rgb(${worst.join(",")})`
  );
  for (const t of TEXT) {
    const cr = ratio(lum(t.col), worstL);
    if (cr < t.need) anyFail = true;
    console.log(
      `   ${t.name.padEnd(26)} ${cr.toFixed(2)}:1   needs ${String(t.need).padEnd(4)} ` +
        (cr >= t.need ? "PASS" : "FAIL")
    );
  }
}

console.log(anyFail ? "\nCONTRAST FAILED" : "\nCONTRAST PASSED (WCAG AA)");
process.exitCode = anyFail ? 1 : 0;
