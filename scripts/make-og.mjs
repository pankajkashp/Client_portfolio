import { spawn } from "node:child_process";
import { chromium } from "playwright";

const port = 3103;
const server = spawn("npx", ["next", "start", "-p", String(port)], { stdio: "ignore" });
try {
  const end = Date.now() + 30000;
  while (Date.now() < end) {
    try {
      if ((await fetch(`http://localhost:${port}/og`)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
  await page.goto(`http://localhost:${port}/og`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/og.jpg", type: "jpeg", quality: 84, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  await browser.close();
  console.log("public/og.jpg");
} finally {
  server.kill();
}
