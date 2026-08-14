/**
 * Lifts the Kupuma logo off its printed-paper mockup and writes transparent
 * brand assets that sit correctly on cream *or* deep navy.
 *
 * The lockup is only ever navy or gold ink on smooth paper, so a global "paper
 * key" is safe: paper is low-saturation and light, every inked pixel is either
 * saturated (gold) or dark (navy). Partial-alpha edge pixels are decontaminated
 * so no beige fringe survives onto a dark background.
 *
 * Outputs:
 *   public/assets/logo-lockup.png        full lockup, original ink
 *   public/assets/logo-lockup-light.png  full lockup, navy ink reversed to cream
 *   public/assets/logo-mark.png          emblem only (ring removed), original ink
 *   public/assets/logo-mark-light.png    emblem only, reversed
 *   src/app/icon.png / apple-icon.png    tab + home-screen icons
 *   src/app/opengraph-image.png          1200x630 social card
 *
 * Run: node scripts/extract-logo.mjs
 */
import sharp from "sharp";

const SRC = "public/assets/logo.png";
const ASSETS = "public/assets";
const APP = "src/app";

// Crop away the vignetted mockup border and the stray sparkle watermark.
const CROP = { left: 420, top: 100, width: 570, height: 580 };
// The emblem sits above the "KUPUMA" capitals.
const EMBLEM_BAND = 332;
const CREAM = [250, 246, 238];

const smoothstep = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

const { data, info } = await sharp(SRC)
  .extract(CROP)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width, height } = info;

// Paper reference, averaged from the crop's corners.
const paper = [0, 0, 0];
for (const [x, y] of [[0, 0], [width - 1, 0], [0, height - 1], [width - 1, height - 1]]) {
  const i = (y * width + x) * 4;
  for (let c = 0; c < 3; c++) paper[c] += data[i + c] / 4;
}

/** Keyed RGBA: paper removed, edge pixels decontaminated. */
const keyed = Buffer.alloc(width * height * 4);
const isNavy = new Uint8Array(width * height);
for (let i = 0; i < width * height; i++) {
  const o = i * 4;
  const r = data[o], g = data[o + 1], b = data[o + 2];
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;

  // Ink is either colourful (gold) or dark (navy). Paper is neither.
  let a = Math.max(smoothstep(0.13, 0.3, sat), smoothstep(200, 150, lum));
  if (a < 0.06) a = 0;
  if (a === 0) continue;

  const un = (c, p) => Math.min(255, Math.max(0, Math.round((c - (1 - a) * p) / a)));
  keyed[o] = un(r, paper[0]);
  keyed[o + 1] = un(g, paper[1]);
  keyed[o + 2] = un(b, paper[2]);
  keyed[o + 3] = Math.round(a * 255);
  isNavy[i] = keyed[o + 2] > keyed[o] ? 1 : 0; // blue-dominant => navy ink
}

/** 8-connected components over the opaque pixels of a row band. */
function components(bandHeight) {
  const label = new Int32Array(width * bandHeight).fill(-1);
  const boxes = [];
  const stack = [];
  for (let start = 0; start < width * bandHeight; start++) {
    if (label[start] !== -1 || keyed[start * 4 + 3] < 64) continue;
    const id = boxes.length;
    const box = { minX: width, minY: bandHeight, maxX: -1, maxY: -1, area: 0 };
    boxes.push(box);
    stack.push(start);
    label[start] = id;
    while (stack.length) {
      const p = stack.pop();
      const x = p % width, y = (p / width) | 0;
      box.area++;
      if (x < box.minX) box.minX = x;
      if (x > box.maxX) box.maxX = x;
      if (y < box.minY) box.minY = y;
      if (y > box.maxY) box.maxY = y;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= width || ny >= bandHeight) continue;
          const n = ny * width + nx;
          if (label[n] === -1 && keyed[n * 4 + 3] >= 64) {
            label[n] = id;
            stack.push(n);
          }
        }
    }
  }
  return { label, boxes };
}

// Full-image pass: drop paper-texture specks that survived the key.
const full = components(height);
const speck = new Uint8Array(width * height);
for (let i = 0; i < width * height; i++) {
  const id = full.label[i];
  if (id !== -1 && full.boxes[id].area < 80) speck[i] = 1;
}

const { label, boxes } = components(EMBLEM_BAND);
// The decorative ring is the one component that reaches the outer edges; the
// emblem (disc, dove, lotus) lives entirely in the middle of the band.
const keepIds = new Set(
  boxes
    .map((b, i) => ({ b, i }))
    .filter(({ b }) => b.area > 40 && b.minX > 110 && b.maxX < width - 110)
    .map(({ i }) => i)
);
console.log(
  "emblem-band components:",
  boxes.map((b, i) => `${i}${keepIds.has(i) ? "*" : " "} x${b.minX}-${b.maxX} y${b.minY}-${b.maxY} a${b.area}`).join("\n  ")
);

/** Build an RGBA buffer, optionally reversing navy ink to cream. */
const render = (light, maskToEmblem) => {
  const buf = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const o = i * 4;
    if (!keyed[o + 3] || speck[i]) continue;
    if (maskToEmblem && (i >= width * EMBLEM_BAND || !keepIds.has(label[i]))) continue;
    if (light && isNavy[i]) {
      buf[o] = CREAM[0];
      buf[o + 1] = CREAM[1];
      buf[o + 2] = CREAM[2];
    } else {
      buf[o] = keyed[o];
      buf[o + 1] = keyed[o + 1];
      buf[o + 2] = keyed[o + 2];
    }
    buf[o + 3] = keyed[o + 3];
  }
  return sharp(buf, { raw: { width, height, channels: 4 } });
};

const write = (img, file, w) =>
  img
    .trim({ threshold: 1 })
    .resize({ width: w, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(file);

await write(render(false, false), `${ASSETS}/logo-lockup.png`, 640);
await write(render(true, false), `${ASSETS}/logo-lockup-light.png`, 640);
await write(render(false, true), `${ASSETS}/logo-mark.png`, 320);
await write(render(true, true), `${ASSETS}/logo-mark-light.png`, 320);

// Tab / home-screen icons: emblem centred on cream, with breathing room.
const markPng = await render(false, true).trim({ threshold: 1 }).png().toBuffer();
for (const [file, size] of [[`${APP}/icon.png`, 512], [`${APP}/apple-icon.png`, 180]]) {
  const inner = await sharp(markPng)
    .resize({ width: Math.round(size * 0.78), height: Math.round(size * 0.78), fit: "inside" })
    .toBuffer();
  await sharp({
    create: { width: size, height: size, channels: 4, background: "#faf6ee" },
  })
    .composite([{ input: inner, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toFile(file);
}

// Social card: the branded fleet photo, darkened, with the reversed lockup.
const OG = { w: 1200, h: 630 };
const photo = await sharp("public/assets/transport.png")
  .resize({ width: OG.w, height: OG.h, fit: "cover", position: "centre" })
  .modulate({ brightness: 0.42, saturation: 0.75 })
  .toBuffer();
const lockupLight = await render(true, false)
  .trim({ threshold: 1 })
  .resize({ height: 400, withoutEnlargement: true })
  .png()
  .toBuffer();
await sharp(photo)
  .composite([
    {
      input: Buffer.from(
        `<svg width="${OG.w}" height="${OG.h}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">` +
          `<stop offset="0%" stop-color="#16302c" stop-opacity="0.72"/>` +
          `<stop offset="100%" stop-color="#16302c" stop-opacity="0.92"/></linearGradient></defs>` +
          `<rect width="${OG.w}" height="${OG.h}" fill="url(#g)"/></svg>`
      ),
      top: 0,
      left: 0,
    },
    { input: lockupLight, gravity: "center" },
  ])
  .png({ compressionLevel: 9 })
  .toFile(`${APP}/opengraph-image.png`);

for (const f of [
  `${ASSETS}/logo-lockup.png`,
  `${ASSETS}/logo-lockup-light.png`,
  `${ASSETS}/logo-mark.png`,
  `${ASSETS}/logo-mark-light.png`,
  `${APP}/icon.png`,
  `${APP}/opengraph-image.png`,
]) {
  const m = await sharp(f).metadata();
  console.log(f, `${m.width}x${m.height}`);
}
