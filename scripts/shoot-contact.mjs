import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const name = process.argv.find((a) => a.startsWith("--name="))?.split("=")[1] ?? "contact";
await mkdir("reports", { recursive: true });
const browser = await chromium.launch();
const results = [];
const toTop = (page, sel, off) => page.evaluate(([s, o]) => window.scrollTo(0, document.querySelector(s).getBoundingClientRect().top + window.scrollY + o), [sel, off]);

try {
  for (const [label, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport, isMobile: label === "mobile", hasTouch: label === "mobile" });
    await ctx.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
    const p = await ctx.newPage();
    await p.goto(base, { waitUntil: "networkidle" });
    await p.waitForTimeout(1500);
    await toTop(p, "#about", -20);
    await p.waitForTimeout(1200);
    await p.screenshot({ path: `reports/${name}-about-${label}.png` });
    await toTop(p, "#process", 0);
    await p.waitForTimeout(800);
    await p.screenshot({ path: `reports/${name}-process-${label}.png` });
    await toTop(p, "#process figure", -200);
    await p.waitForTimeout(800);
    await p.screenshot({ path: `reports/${name}-grade-${label}.png` });
    await toTop(p, "#contact", -20);
    await p.waitForTimeout(800);
    await p.screenshot({ path: `reports/${name}-contact-${label}.png` });
    const links = await p.locator("#contact a[href^='https://wa.me'], #contact a[href^='mailto:']").count();
    results.push({ label, links });
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.table(results);
