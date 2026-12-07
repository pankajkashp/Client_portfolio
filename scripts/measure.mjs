import { spawn } from "node:child_process";
import { gzipSync } from "node:zlib";
import { chromium } from "playwright";
const server = spawn("npx", ["next", "start", "-p", "3102"], { stdio: "ignore" });
await new Promise(r => setTimeout(r, 3500));
const b = await chromium.launch();
for (const route of ["/", "/styleguide"]) {
  const p = await b.newPage();
  const sizes = { font: 0, js: 0, jsGz: 0, css: 0, doc: 0, other: 0 };
  p.on("response", async (res) => {
    try {
      const len = Number(res.headers()["content-length"] ?? (await res.body()).length);
      const t = res.request().resourceType();
      const k = t === "font" ? "font" : t === "script" ? "js" : t === "stylesheet" ? "css" : t === "document" ? "doc" : "other";
      sizes[k] += len;
      if (k === "js") sizes.jsGz += gzipSync(await res.body()).length;
    } catch {}
  });
  await p.goto(`http://localhost:3102${route}`, { waitUntil: "networkidle" });
  const lcp = await p.evaluate(() => new Promise(r => new PerformanceObserver(l => { const e = l.getEntries(); r(Math.round(e[e.length-1].startTime)); }).observe({ type: "largest-contentful-paint", buffered: true })));
  const fonts = await p.evaluate(() => performance.getEntriesByType("resource").filter(e => e.initiatorType === "css" || e.name.endsWith(".woff2")).map(e => [e.name.split("/").pop(), e.encodedBodySize || e.transferSize]));
  console.log(route, JSON.stringify(Object.fromEntries(Object.entries(sizes).map(([k,v]) => [k, (v/1024).toFixed(1)+"KB"]))), "LCP", lcp, "ms", JSON.stringify(fonts));
  await p.close();
}
await b.close(); server.kill();
