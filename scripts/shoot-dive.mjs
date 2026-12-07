import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
await c.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
const p = await c.newPage();
await p.goto(base, { waitUntil: "load" });
await p.waitForTimeout(3500);
await p.evaluate(() => window.scrollTo(0, document.getElementById("work").getBoundingClientRect().top + scrollY + 60));
await p.waitForTimeout(1200);
const door = p.locator("#work button[data-cursor=open]").nth(1);
await door.hover();
await p.waitForTimeout(1500);
await p.screenshot({ path: "reports/dive-0-hover.png" });
const cdp = await c.newCDPSession(p);
await cdp.send("Animation.enable");
await cdp.send("Animation.setPlaybackRate", { playbackRate: 0.2 });
await door.click();
for (const [i, ms] of [[1, 1500], [2, 1500], [3, 1500], [4, 6000]]) {
  await p.waitForTimeout(ms);
  await p.screenshot({ path: `reports/dive-${i}.png` });
}
await b.close();
