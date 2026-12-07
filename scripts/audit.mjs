import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const port = 3120;
const base = process.env.AUDIT_URL ?? `http://localhost:${port}`;
const mediaBase = process.env.AUDIT_MEDIA_URL ?? "http://localhost:3000";
const server = process.env.AUDIT_URL ? null : spawn("npx", ["next", "start", "-p", String(port)], { stdio: "ignore", detached: true });
const results = [];
const check = (item, pass, detail = "") => results.push({ item, pass: pass ? "PASS" : "FAIL", detail: String(detail).slice(0, 140) });

const waitFor = async (url, ms = 30000) => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`not reachable ${url}`);
};

const skipIntro = (ctx) => ctx.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
const playing = (p) => p.evaluate(() => [...document.querySelectorAll("video")].filter((v) => !v.paused).length);
const scrollAll = async (p) => {
  const h = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) {
    await p.evaluate((v) => window.scrollTo(0, v), y);
    await p.waitForTimeout(120);
  }
};

const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
try {
  await waitFor(base);

  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage();
    const logs = [];
    let videoReqs = 0;
    p.on("console", (m) => (m.type() === "error" || m.type() === "warning") && !/GL Driver Message|GPU stall|THREE\.Clock: This module has been deprecated/.test(m.text()) && logs.push(`${m.type()}: ${m.text()}`));
    p.on("pageerror", (e) => logs.push(`pageerror: ${e.message}`));
    p.on("request", (r) => (r.resourceType() === "media" || /\.(mp4|webm|m3u8|m4s)(\?|$)/.test(r.url())) && (videoReqs += 1));
    await p.goto(base, { waitUntil: "load" });
    await p.waitForTimeout(4500);
    check("Zero video requests on first load", videoReqs === 0, `${videoReqs} requests`);
    await scrollAll(p);
    await p.waitForTimeout(1000);
    check("No console errors or warnings (full scroll)", logs.length === 0, logs.join(" | ") || "clean");
    await ctx.close();
  }

  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await skipIntro(ctx);
    const p = await ctx.newPage();
    await p.goto(mediaBase, { waitUntil: "load" });
    await p.waitForTimeout(3000);
    await p.evaluate(() => document.getElementById("work").scrollIntoView());
    await p.waitForTimeout(1200);
    const cards = p.locator("#work article a[data-cursor=play]");
    let max = 0;
    const n = Math.min(await cards.count(), 6);
    for (let i = 0; i < n; i += 1) {
      await cards.nth(i).hover();
      await p.waitForTimeout(90);
      max = Math.max(max, await playing(p));
    }
    await cards.nth(1).hover();
    await p.waitForTimeout(1500);
    const before = await playing(p);
    check("Only one video plays (fast hover, dev fixtures)", max <= 1 && before === 1, `max ${max}, settled ${before}`);
    await p.evaluate(() => {
      Object.defineProperty(document, "visibilityState", { configurable: true, get: () => "hidden" });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await p.waitForTimeout(300);
    const after = await playing(p);
    check("Tab hidden pauses media", before === 1 && after === 0, `before ${before}, after ${after}`);
    await ctx.close();
  }

  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    const p = await ctx.newPage();
    await p.goto(base, { waitUntil: "networkidle" });
    await p.waitForTimeout(3500);
    const canvases = await p.evaluate(() => document.querySelectorAll("canvas").length);
    await p.evaluate(() => document.getElementById("work").scrollIntoView());
    await p.locator("#work article a[data-cursor=play]").first().hover();
    await p.waitForTimeout(900);
    const vids = await playing(p);
    const preloader = await p.evaluate(() => !!document.getElementById("preloader"));
    check("Reduced motion: no 3D, no autoplay", canvases === 0 && vids === 0, `canvases ${canvases}, playing ${vids}, preloader left ${preloader}`);
    await ctx.close();
  }

  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await skipIntro(ctx);
    await ctx.addInitScript(() => Object.defineProperty(navigator, "connection", { configurable: true, get: () => ({ saveData: true, effectiveType: "4g", addEventListener() {}, removeEventListener() {} }) }));
    const p = await ctx.newPage();
    let videoReqs = 0;
    p.on("request", (r) => (r.resourceType() === "media" || /\.(mp4|webm|m3u8)(\?|$)/.test(r.url())) && (videoReqs += 1));
    await p.goto(base, { waitUntil: "networkidle" });
    await p.waitForTimeout(3500);
    const canvases = await p.evaluate(() => document.querySelectorAll("canvas").length);
    await p.evaluate(() => document.getElementById("work").scrollIntoView());
    await p.locator("#work article a[data-cursor=play]").first().hover();
    await p.waitForTimeout(900);
    check("saveData: posters only, no 3D", canvases === 0 && videoReqs === 0, `canvases ${canvases}, video requests ${videoReqs}`);
    await ctx.close();
  }

  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await skipIntro(ctx);
    const p = await ctx.newPage();
    await p.goto(base, { waitUntil: "networkidle" });
    await p.waitForTimeout(1500);
    const stops = [];
    let unstyled = 0;
    for (let i = 0; i < 60; i += 1) {
      await p.keyboard.press("Tab");
      const info = await p.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const cs = getComputedStyle(el);
        const visible = cs.outlineStyle !== "none" && cs.outlineWidth !== "0px";
        const name = (el.getAttribute("aria-label") || el.textContent || el.getAttribute("name") || el.tagName).trim().replace(/\s+/g, " ").slice(0, 28);
        return { name, visible };
      });
      if (!info) continue;
      stops.push(info.name);
      if (!info.visible) unstyled += 1;
    }
    const first = stops[0] ?? "";
    check("Keyboard: skip link first", /skip/i.test(first), first);
    check("Keyboard: visible focus on every stop (60 tabs)", unstyled === 0, `${unstyled} without outline · ${new Set(stops).size} unique stops`);
    await p.evaluate(() => document.getElementById("work").scrollIntoView());
    await p.waitForTimeout(800);
    await p.locator("#work button[data-cursor=open]").nth(1).focus();
    await p.keyboard.press("Enter");
    const dialog = await p
      .waitForFunction(() => new URL(location.href).searchParams.get("room") === "ai", null, { timeout: 6000 })
      .then(() => true, () => false);
    const closed = await p.evaluate(() => document.querySelectorAll("#work article").length > 0);
    check("Keyboard: room door opens AI work", dialog && closed, `room ai ${dialog}, cards ${closed}`);
    await ctx.close();
  }

  {
    const html = await (await fetch(base)).text();
    const has = (re) => re.test(html);
    check("Meta: title + description", has(/<title>[^<]+<\/title>/) && has(/name="description"/));
    check("Meta: Open Graph + Twitter image", has(/property="og:image"/) && has(/name="twitter:image"/));
    check("Meta: canonical + icons", has(/rel="canonical"/) && has(/rel="icon"/) && has(/apple-touch-icon/));
    check("JSON-LD present", has(/application\/ld\+json/));
    const robots = await fetch(`${base}/robots.txt`);
    const sitemap = await fetch(`${base}/sitemap.xml`);
    check("robots.txt + sitemap.xml", robots.ok && sitemap.ok, `${robots.status} / ${sitemap.status}`);
    const og = await fetch(`${base}/og.jpg`);
    check("OG image served", og.ok, `${og.status} ${og.headers.get("content-length")} bytes`);
  }

  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await skipIntro(ctx);
    const p = await ctx.newPage();
    await p.goto(base, { waitUntil: "networkidle" });
    await scrollAll(p);
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const small = await p.evaluate(() => [...document.querySelectorAll("a[href], button")].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && (r.height < 24 || r.width < 24) && getComputedStyle(el).visibility !== "hidden";
    }).map((el) => (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 20)));
    check("Mobile: no horizontal overflow", overflow <= 0, `${overflow}px`);
    check("Mobile: tap targets at least 24px", small.length === 0, small.join(", ") || "all ok");
    await ctx.close();
  }
} finally {
  await browser.close();
  if (server) process.kill(-server.pid);
}

await mkdir("reports", { recursive: true });
await writeFile("reports/audit.json", JSON.stringify(results, null, 2));
console.table(results);
if (results.some((r) => r.pass === "FAIL")) process.exitCode = 1;
