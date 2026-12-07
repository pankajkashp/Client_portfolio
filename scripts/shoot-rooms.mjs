import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const b = await chromium.launch();
for (const [n, v] of [["desktop", { viewport: { width: 1440, height: 900 } }], ["mobile", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]]) {
  const c = await b.newContext(v);
  await c.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
  const p = await c.newPage();
  await p.goto(base, { waitUntil: "load" });
  await p.waitForTimeout(3500);
  await p.evaluate(() => window.scrollTo(0, document.querySelector("#work button[data-cursor=open]").getBoundingClientRect().top + scrollY - 140));
  await p.waitForTimeout(1200);
  const doors = p.locator("#work button[data-cursor=open]");
  if (n === "desktop") await doors.nth(1).hover();
  await p.waitForTimeout(1200);
  await p.locator("#work button[data-cursor=open]").first().locator("xpath=..").screenshot({ path: `reports/rooms-hover-${n}.png` });
  await doors.nth(1).click();
  await p.waitForTimeout(2200);
  await p.screenshot({ path: `reports/rooms-ai-${n}.png` });
  await c.close();
}
await b.close();
