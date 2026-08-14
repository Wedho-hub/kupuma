import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3111/", { waitUntil: "networkidle" });
for (const [y, name] of [[2500, "watermark"], [3500, "quote-card"]]) {
  await p.evaluate((v) => window.scrollTo(0, v), y);
  await p.waitForTimeout(1800);
  await p.screenshot({ path: `/tmp/shots/${name}.png` });
}
console.log("ok");
await b.close();
