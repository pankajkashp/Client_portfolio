import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.SHOOT_URL ?? "http://localhost:3000";
const views = [
  { name: "desktop", viewport: { width: 1440, height: 900 } },
  { name: "mobile", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
];

await mkdir("reports/final", { recursive: true });
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
try {
  for (const v of views) {
    const ctx = await browser.newContext(v);
    await ctx.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
    const p = await ctx.newPage();
    await p.goto(base, { waitUntil: "load" });
    await p.waitForTimeout(4000);
    const ids = await p.evaluate(() => [...document.querySelectorAll("main section[id]")].map((s) => s.id));
    for (const id of ids) {
      await p.evaluate((i) => document.getElementById(i).scrollIntoView({ block: "start" }), id);
      await p.waitForTimeout(1600);
      await p.screenshot({ path: `reports/final/${id}-${v.name}.png` });
    }
    console.log(v.name, ids.join(", "));
    await ctx.close();
  }
} finally {
  await browser.close();
}
