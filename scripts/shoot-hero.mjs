import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const port = 3106;
const base = `http://localhost:${port}`;
const name = process.argv.find((a) => a.startsWith("--name="))?.split("=")[1] ?? "hero";
const viewports = [
  { id: "desktop", width: 1440, height: 900, isMobile: false },
  { id: "mobile", width: 390, height: 844, isMobile: true },
];

const server = spawn("npx", ["next", "start", "-p", String(port)], { stdio: "ignore", detached: true });
for (let i = 0; i < 60; i += 1) {
  const ok = await fetch(base).then((r) => r.ok).catch(() => false);
  if (ok) break;
  await new Promise((r) => setTimeout(r, 500));
}
await mkdir("reports", { recursive: true });
const browser = await chromium.launch();

const scrollToY = async (page, y) => {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(1800);
};

try {
  for (const vp of viewports) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.isMobile ? 2 : 1, isMobile: vp.isMobile, hasTouch: vp.isMobile });
    await ctx.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
    const page = await ctx.newPage();
    page.on("requestfailed", (r) => console.log("failed", r.url()));
    page.on("response", (r) => { if (r.status() >= 400) console.log(r.status(), r.url()); });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.waitForTimeout(6000);
    await page.screenshot({ path: `reports/${name}-${vp.id}.png` });
    const portal = await page.evaluate(() => {
      const el = document.querySelector("[data-portal-stage]")?.closest("[aria-hidden]");
      return el ? el.getBoundingClientRect().top + window.scrollY : 0;
    });
    for (const [label, f] of [["portal-a", 0], ["portal-b", 0.45], ["portal-c", 0.75]]) {
      await scrollToY(page, portal + vp.height * f);
      await page.screenshot({ path: `reports/${name}-${label}-${vp.id}.png` });
    }
    const workTop = await page.evaluate(() => document.getElementById("work").getBoundingClientRect().top + window.scrollY);
    await scrollToY(page, workTop + (vp.isMobile ? 40 : 60));
    await page.screenshot({ path: `reports/${name}-work-${vp.id}.png` });
    const clients = await page.evaluate(() => document.getElementById("clients")?.getBoundingClientRect().top + window.scrollY);
    await scrollToY(page, clients - 80);
    await page.screenshot({ path: `reports/${name}-clients-${vp.id}.png` });
    await ctx.close();
  }
} finally {
  await browser.close();
  process.kill(-server.pid);
}
