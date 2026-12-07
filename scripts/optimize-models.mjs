import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import { kb, parseArgs } from "./lib/media.mjs";

const run = promisify(execFile);
const args = parseArgs(process.argv.slice(2));
const src = args.src ?? "assets-src/models";
const out = args.out ?? "public/models";
const LIMIT = 1.5 * 1024 * 1024;

const licensed = async (file) => {
  const md = await readFile("docs/ASSETS.md", "utf8");
  const row = md.split("\n").find((l) => l.startsWith(`| ${file} |`));
  if (!row) return false;
  const cells = row.split("|").map((c) => c.trim());
  return Boolean(cells[1] && cells[4] && !/PENDING/i.test(cells[2]) && /yes/i.test(cells[6] ?? ""));
};

const hasToktx = async () => {
  try {
    await run("toktx", ["--version"]);
    return true;
  } catch {
    return false;
  }
};

if (!existsSync(src)) {
  console.log(`models: ${src} not found, nothing to do`);
  process.exit(0);
}

const files = (await readdir(src)).filter((f) => f.endsWith(".glb"));
if (files.length === 0) {
  console.log(`models: no .glb in ${src}`);
  process.exit(0);
}

await mkdir(out, { recursive: true });
const ktx2 = await hasToktx();
const cli = join("node_modules", ".bin", "gltf-transform");
const rows = [];
let failed = false;

for (const f of files) {
  if (args["skip-licence"] !== "true" && !(await licensed(f))) {
    rows.push({ file: f, size: "-", ok: "NO LICENCE ROW" });
    failed = true;
    continue;
  }
  const input = join(src, f);
  const output = join(out, f);
  await run(cli, ["optimize", input, output, "--compress", "draco", "--texture-compress", "webp", "--texture-size", "1024", "--simplify", "false"]);
  if (ktx2) await run(cli, ["etc1s", output, output]);
  const bytes = (await stat(output)).size;
  const ok = bytes <= LIMIT;
  if (!ok) failed = true;
  rows.push({ file: f, before: kb((await stat(input)).size), after: kb(bytes), textures: ktx2 ? "KTX2" : "WebP 1024", ok: ok ? "ok" : "OVER 1.5 MB" });
}

console.table(rows);
if (failed) process.exit(1);
