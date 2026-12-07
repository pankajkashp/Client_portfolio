import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3000";
await mkdir("reports", { recursive: true });
const browser = await chromium.launch();
try {
  for (const [label, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport, isMobile: label === "mobile" });
    await ctx.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
    const p = await ctx.newPage();
    await p.goto(base, { waitUntil: "networkidle" });
    await p.waitForTimeout(1500);
    for (const at of [0, 0.3, 0.5, 0.65, 1]) {
      await p.evaluate((t) => {
        const el = document.querySelector("[data-portal-stage]").closest(".relative");
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + t * 0.99 * (el.offsetHeight - window.innerHeight));
      }, at);
      await p.waitForTimeout(1800);
      await p.screenshot({ path: `reports/portal-${Math.round(at * 100)}-${label}.png` });
    }
    await ctx.close();
  }
} finally {
  await browser.close();
}
