import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const port = 3104;
const base = `http://localhost:${port}`;
const server = spawn("npx", ["next", "start", "-p", String(port)], { stdio: "ignore" });
const moments = [
  { id: "1-timecode", at: 120 },
  { id: "2-leader", at: 700 },
  { id: "3-slate", at: 1500 },
  { id: "4-after", at: 3600 },
];

try {
  const end = Date.now() + 30000;
  while (Date.now() < end) {
    try {
      if ((await fetch(base)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  await mkdir("reports", { recursive: true });
  const browser = await chromium.launch();
  for (const vp of [
    { id: "desktop", width: 1440, height: 900, mobile: false },
    { id: "mobile", width: 390, height: 844, mobile: true },
  ]) {
    for (const m of moments) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.mobile ? 2 : 1, isMobile: vp.mobile, hasTouch: vp.mobile });
      const page = await ctx.newPage();
      await page.goto(base, { waitUntil: "commit" });
      await page.waitForSelector("#preloader.is-driven", { timeout: 10000 }).catch(() => undefined);
      await page.waitForTimeout(m.at);
      const file = `reports/phase5a-intro-${m.id}-${vp.id}.png`;
      await page.screenshot({ path: file });
      console.log(file);
      await ctx.close();
    }
  }
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const t0 = Date.now();
  await page.goto(base);
  await page.waitForSelector("#preloader", { state: "detached", timeout: 5000 });
  console.log(`reduced motion: preloader gone after ${Date.now() - t0} ms`);
  await page.reload();
  const repeat = await page.$("#preloader");
  console.log(`repeat visit preloader plays: ${Boolean(repeat && (await repeat.isVisible()))}`);
  await browser.close();
} finally {
  server.kill();
}
