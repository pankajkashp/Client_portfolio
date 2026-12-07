import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const name = process.argv.find((a) => a.startsWith("--name="))?.split("=")[1] ?? "work";
await mkdir("reports", { recursive: true });
const browser = await chromium.launch();

const go = async (page, id, offset = 0) => {
  await page.evaluate(([el, o]) => window.scrollTo(0, document.getElementById(el).getBoundingClientRect().top + window.scrollY + o), [id, offset]);
  await page.waitForTimeout(1800);
};

try {
  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await desk.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
  const d = await desk.newPage();
  await d.goto(base, { waitUntil: "networkidle" });
  await d.waitForTimeout(2500);
  await go(d, "work", -40);
  await d.locator("#work article a[data-cursor=play]").nth(1).hover();
  await d.waitForTimeout(1500);
  await d.screenshot({ path: `reports/${name}-grid-desktop.png` });
  await d.locator("#work article a[data-cursor=play]").nth(1).click();
  await d.waitForTimeout(3500);
  await d.screenshot({ path: `reports/${name}-case-desktop.png` });
  await d.keyboard.press("Escape");
  await d.waitForTimeout(800);
  await go(d, "words", -40);
  await d.screenshot({ path: `reports/${name}-reviews-desktop.png` });
  await go(d, "work", 120);
  await d.locator("#work button[data-cursor=open]").nth(1).click();
  await d.waitForTimeout(1500);
  await d.screenshot({ path: `reports/${name}-room-ai-desktop.png` });
  await desk.close();

  const mob = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await mob.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
  const m = await mob.newPage();
  await m.goto(base, { waitUntil: "networkidle" });
  await m.waitForTimeout(2500);
  await go(m, "work", 380);
  await m.waitForTimeout(1500);
  await m.screenshot({ path: `reports/${name}-grid-mobile.png` });
  console.log("mobile playing", await m.evaluate(() => [...document.querySelectorAll("video")].filter((v) => !v.paused).length));
  await go(m, "words", -20);
  await m.screenshot({ path: `reports/${name}-reviews-mobile.png` });
  await mob.close();
} finally {
  await browser.close();
}
