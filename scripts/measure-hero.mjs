import { spawn } from "node:child_process";
import { gzipSync } from "node:zlib";
import { chromium } from "playwright";

const port = 3103;
const server = spawn("npx", ["next", "start", "-p", String(port)], { stdio: "ignore", detached: true });
await new Promise((r) => setTimeout(r, 4000));
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });

const run = async (name, opts) => {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  let early = true;
  const js = { early: 0, late: 0, three: 0 };
  let total = 0;
  let videos = 0;
  page.on("response", async (res) => {
    try {
      const body = await res.body();
      total += Number(res.headers()["content-length"] ?? body.length);
      const type = res.request().resourceType();
      if (type === "media" || /\.(mp4|webm|m3u8)/.test(res.url())) videos += 1;
      if (type !== "script") return;
      const gz = gzipSync(body).length;
      if (early) js.early += gz;
      else js.late += gz;
      if (body.includes("WebGLRenderer")) js.three += gz;
    } catch {}
  });
  await page.addInitScript(() => {
    window.__cls = 0;
    new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  early = false;
  const lcp = await page.evaluate(() => new Promise((r) => new PerformanceObserver((l) => { const e = l.getEntries(); r(Math.round(e[e.length - 1].startTime)); }).observe({ type: "largest-contentful-paint", buffered: true })));
  await page.waitForTimeout(7000);
  const hero = await page.evaluate(() => ({ calls: document.documentElement.dataset.heroCalls ?? "none", on: document.querySelector("[data-hero-3d]")?.getAttribute("data-hero-3d"), canvases: document.querySelectorAll("canvas").length }));
  const cls = await page.evaluate(() => window.__cls);
  console.log(name, JSON.stringify({ lcp, cls: Number(cls.toFixed(3)), jsInitialGzKB: +(js.early / 1024).toFixed(1), jsAfterIdleGzKB: +(js.late / 1024).toFixed(1), threeGzKB: +(js.three / 1024).toFixed(1), totalKB: +(total / 1024).toFixed(1), videos, ...hero }));
  await ctx.close();
};

try {
  await run("warmup", { viewport: { width: 800, height: 600 } });
  await run("desktop", { viewport: { width: 1440, height: 900 } });
  await run("mobile", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3 });
  await run("reduced", { viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
} finally {
  await browser.close();
  process.kill(-server.pid);
}
