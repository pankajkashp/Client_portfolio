import { execFileSync, spawn } from "node:child_process";
import { mkdir, readFile } from "node:fs/promises";
import { chromium } from "playwright";

const port = 3101;
const url = process.env.LH_URL ?? `http://localhost:${port}${process.argv[2] ?? "/"}`;
const server = process.env.LH_URL ? null : spawn("npx", ["next", "start", "-p", String(port)], { stdio: "ignore" });

const waitFor = async (target, ms = 30000) => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      if ((await fetch(target)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server not reachable: ${target}`);
};

try {
  await waitFor(url);
  await mkdir("reports", { recursive: true });
  const chromePath = process.env.CHROME_PATH ?? chromium.executablePath();
  const scores = [];
  for (const run of [1, 2, 3]) {
    const out = `reports/lh-mobile-${run}.json`;
    execFileSync(
      "npx",
      ["--yes", "lighthouse", url, "--quiet", "--output=json", `--output-path=${out}`, "--form-factor=mobile", "--throttling-method=simulate", "--chrome-flags=--headless=new"],
      { stdio: "inherit", env: { ...process.env, CHROME_PATH: chromePath } },
    );
    const json = JSON.parse(await readFile(out, "utf8"));
    scores.push({
      perf: Math.round(json.categories.performance.score * 100),
      a11y: Math.round(json.categories.accessibility.score * 100),
      bp: Math.round(json.categories["best-practices"].score * 100),
      seo: Math.round(json.categories.seo.score * 100),
      lcp: Math.round(json.audits["largest-contentful-paint"].numericValue),
      cls: json.audits["cumulative-layout-shift"].numericValue,
    });
  }
  const median = (k) => scores.map((s) => s[k]).sort((a, b) => a - b)[1];
  console.table(scores);
  console.log("median", { perf: median("perf"), a11y: median("a11y"), bp: median("bp"), seo: median("seo"), lcp: median("lcp"), cls: median("cls") });
} finally {
  server?.kill();
}
