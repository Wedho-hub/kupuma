import { chromium } from "playwright";

const BASE = "http://localhost:3111";
const OUT = process.env.SHOT_DIR || "/tmp/shots";

const browser = await chromium.launch();
const errors = [];

async function shoot(page, name, opts = {}) {
  await page.screenshot({ path: `${OUT}/${name}.png`, ...opts });
  console.log("shot", name);
}

const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await desktop.newPage();
page.on("console", (m) => m.type() === "error" && errors.push(`[console] ${m.text()}`));
page.on("pageerror", (e) => errors.push(`[pageerror] ${e.message}`));
page.on("response", (r) => {
  if (r.status() >= 400) errors.push(`[${r.status()}] ${r.url()}`);
});

for (const [path, name] of [
  ["/", "home-hero"],
  ["/services", "services"],
  ["/repatriation", "repatriation"],
  ["/about", "about"],
]) {
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  await shoot(page, name);
}

// Home page, further down: gallery + navy quote card + repatriation band
await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.evaluate(() => window.scrollTo(0, 900));
await page.waitForTimeout(1200);
await shoot(page, "home-gallery");
await page.evaluate(() => window.scrollTo(0, 2500));
await page.waitForTimeout(1200);
await shoot(page, "home-scrolled-nav");
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(1400);
await shoot(page, "home-footer");

// Mobile
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const mp = await mobile.newPage();
await mp.goto(BASE + "/", { waitUntil: "networkidle" });
await mp.waitForTimeout(2200);
await shoot(mp, "mobile-home");

await browser.close();
console.log(errors.length ? "\nPROBLEMS:\n" + [...new Set(errors)].join("\n") : "\nno console/network errors");
