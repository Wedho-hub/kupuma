import sharp from "sharp";

const LOCKUP = { left: 420, top: 100, width: 570, height: 580 };
const smoothstep = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

const { data, info } = await sharp("public/assets/logo.png")
  .extract(LOCKUP)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width, height } = info;

const alpha = new Float32Array(width * height);
for (let i = 0; i < width * height; i++) {
  const o = i * 4;
  const r = data[o], g = data[o + 1], b = data[o + 2];
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  let a = Math.max(smoothstep(0.13, 0.3, sat), smoothstep(200, 150, lum));
  alpha[i] = a < 0.06 ? 0 : a;
}

let minX = width, minY = height, maxX = -1, maxY = -1;
for (let y = 0; y < height; y++)
  for (let x = 0; x < width; x++)
    if (alpha[y * width + x] > 0.3) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
console.log("lockup bbox in crop:", { minX, minY, maxX, maxY, w: maxX - minX + 1, h: maxY - minY + 1 });

// ASCII map: '#' = navy ink, '*' = gold ink, '.' = paper
const SX = 8, SY = 14;
console.log("\nmap (each cell " + SX + "x" + SY + "px, origin = crop 0,0):");
let header = "    ";
for (let x = 0; x < width; x += SX * 5) header += String(x).padEnd(5 * 1, " ");
for (let y = 0; y < height; y += SY) {
  let line = String(y).padStart(3, " ") + " ";
  for (let x = 0; x < width; x += SX) {
    let best = 0, navy = 0, gold = 0;
    for (let dy = 0; dy < SY; dy++)
      for (let dx = 0; dx < SX; dx++) {
        const yy = y + dy, xx = x + dx;
        if (yy >= height || xx >= width) continue;
        const i = yy * width + xx;
        if (alpha[i] > 0.4) {
          best = 1;
          const o = i * 4;
          if (data[o + 2] > data[o]) navy++;
          else gold++;
        }
      }
    line += best ? (navy > gold ? "#" : "*") : ".";
  }
  console.log(line);
}
