import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const media = /\.(mp4|webm|m3u8|m4s)(\?|$)/;
const browser = await chromium.launch();
const results = [];
const check = (name, ok, detail) => {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}  ${detail}`);
};

try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => sessionStorage.setItem("pu-intro", "skip"));
  const page = await ctx.newPage();
  const urls = [];
  page.on("request", (r) => {
    if (media.test(r.url())) urls.push(r.url().replace(base, ""));
  });
  const playing = () => page.evaluate(() => [...document.querySelectorAll("video")].filter((v) => !v.paused && !v.ended && v.readyState > 1).length);

  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(4000);
  check("0 video requests on load", urls.length === 0, `${urls.length} requests`);

  await page.evaluate(() => document.getElementById("work").scrollIntoView());
  await page.waitForTimeout(1500);
  const cards = page.locator("#work article a[data-cursor=play]");
  const before = urls.length;
  await cards.nth(0).hover();
  await page.waitForTimeout(1500);
  const distinct = new Set(urls.slice(before));
  check("1 preview after hovering one card", distinct.size === 1, [...distinct].join(", "));
  check("1 video playing", (await playing()) === 1, `${await playing()} playing`);

  let worst = 0;
  for (let round = 0; round < 3; round += 1) {
    for (let i = 0; i < 6; i += 1) {
      await cards.nth(i).hover();
      await page.waitForTimeout(60 + i * 40);
      worst = Math.max(worst, await playing());
    }
  }
  await page.waitForTimeout(800);
  worst = Math.max(worst, await playing());
  check("never 2 playing while hovering fast", worst <= 1, `max ${worst}`);

  await cards.nth(1).click();
  await page.waitForTimeout(3500);
  const modal = await page.evaluate(() => ({ open: Boolean(document.querySelector("dialog[open]")), url: location.search }));
  check("card opens case modal with ?p", modal.open && modal.url.includes("p="), modal.url);
  check("only the player plays in the modal", (await playing()) === 1, `${await playing()} playing`);
  await page.mouse.move(5, 5);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(600);
  const left = await page.evaluate(() => [...document.querySelectorAll("video")].filter((v) => !v.paused).map((v) => v.currentSrc.split("/").slice(-2).join("/")));
  if (left.length) console.log("still playing:", left.join(", "));
  check("ESC closes and clears ?p", !(await page.evaluate(() => location.search.includes("p="))), await page.evaluate(() => location.search || "(none)"));
  check("nothing playing after close", (await playing()) === 0, `${await playing()} playing`);
  await ctx.close();
} finally {
  await browser.close();
}
process.exit(results.every((r) => r.ok) ? 0 : 1);
