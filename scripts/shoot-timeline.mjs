import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const name = process.argv.find((a) => a.startsWith("--name="))?.split("=")[1] ?? "timeline";
await mkdir("reports", { recursive: true });
const browser = await chromium.launch();
const playing = (page) => page.evaluate(() => [...document.querySelectorAll("video")].filter((v) => !v.paused).length);
const results = [];

try {
  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await desk.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
  const d = await desk.newPage();
  await d.goto(base, { waitUntil: "networkidle" });
  await d.waitForTimeout(2000);
  for (const [label, p] of [["start", 0.02], ["middle", 0.5], ["end", 0.97]]) {
    await d.evaluate((at) => {
      const w = document.querySelector("#timeline [role=group]").parentElement;
      const top = w.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, top + at * (w.offsetHeight - window.innerHeight));
    }, p);
    await d.waitForTimeout(2200);
    const clip = await d.locator("#timeline [aria-live]").first().textContent();
    const n = await playing(d);
    results.push({ shot: `desktop-${label}`, clip, playing: n });
    await d.screenshot({ path: `reports/${name}-${label}-desktop.png` });
  }

  const mob = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await mob.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
  const m = await mob.newPage();
  await m.goto(base, { waitUntil: "networkidle" });
  await m.waitForTimeout(2000);
  await m.evaluate(() => {
    const list = document.querySelector("#timeline ol");
    window.scrollTo(0, list.getBoundingClientRect().top + window.scrollY - 440);
  });
  await m.waitForTimeout(800);
  await m.locator("#timeline ol button").nth(4).tap();
  await m.waitForTimeout(2000);
  results.push({ shot: "mobile", clip: await m.locator("#timeline .md\\:hidden [aria-live]").textContent(), playing: await playing(m), scrollX: await m.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) });
  await m.screenshot({ path: `reports/${name}-mobile.png` });
} finally {
  await browser.close();
}

console.table(results);
if (results.some((r) => r.playing > 1)) {
  console.error("timeline: more than one video playing");
  process.exit(1);
}
