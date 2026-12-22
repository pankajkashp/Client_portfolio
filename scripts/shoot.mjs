import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const routes = args.filter((a) => !a.startsWith("--"));
const nameArg = args.find((a) => a.startsWith("--name="));
const full = args.includes("--full");
const name = nameArg ? nameArg.split("=")[1] : "shot";
const port = 3100;
const external = process.env.BASE_URL;
const base = external ?? `http://localhost:${port}`;
const viewports = [
  { id: "desktop", width: 1440, height: 900, isMobile: false },
  { id: "mobile", width: 390, height: 844, isMobile: true },
];

const waitFor = async (url, ms = 30000) => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server not reachable: ${url}`);
};

const server = external ? null : spawn("npx", ["next", "start", "-p", String(port)], { stdio: "ignore" });

try {
  await waitFor(base);
  await mkdir("reports", { recursive: true });
  const browser = await chromium.launch({ channel: "chrome" });
  for (const route of routes.length ? routes : ["/"]) {
    const slug = route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "-");
    for (const vp of viewports) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.isMobile ? 2 : 1,
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
        reducedMotion: "reduce",
      });
      const page = await ctx.newPage();
      await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const file = `reports/${name}-${slug}-${vp.id}.png`;
      await page.screenshot({ path: file, fullPage: full });
      console.log(file);
      await ctx.close();
    }
  }
  await browser.close();
} finally {
  server?.kill();
}
