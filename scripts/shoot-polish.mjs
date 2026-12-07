import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3000";
await mkdir("reports", { recursive: true });
const browser = await chromium.launch();
const at = (page, sel, frac, off = 0) =>
  page.evaluate(
    ([s, f, o]) => {
      const el = document.querySelector(s);
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + f * Math.max(el.offsetHeight - window.innerHeight, 0) + o);
    },
    [sel, frac, off],
  );
try {
  for (const [label, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport, isMobile: label === "mobile" });
    await ctx.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
    const p = await ctx.newPage();
    await p.goto(base, { waitUntil: "networkidle" });
    await p.waitForTimeout(2500);
    await p.screenshot({ path: `reports/phase5g-hero-${label}.png` });
    await at(p, "#showreel", 0, 40);
    await p.waitForTimeout(2200);
    await p.screenshot({ path: `reports/phase5g-stats-${label}.png` });
    if (label === "desktop") {
      for (const f of [0.15, 0.95]) {
        await at(p, "[class*='h-[150svh]']", f);
        await p.waitForTimeout(900);
        await p.screenshot({ path: `reports/phase5g-tunnel-${Math.round(f * 100)}-desktop.png` });
      }
    }
    await at(p, "#work", 0, 160);
    await p.waitForTimeout(3500);
    await p.screenshot({ path: `reports/phase5g-work-${label}.png` });
    await ctx.close();
  }
} finally {
  await browser.close();
}
