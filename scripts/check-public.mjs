import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";

const LIMIT = 1.6 * 1024 * 1024;
const problems = [];

const walk = async (dir) => {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) await walk(p);
    else if ((await stat(p)).size > LIMIT) problems.push(`${p} is over 1.6 MB`);
  }
};

const findPlaceholders = (node, path, file) => {
  if (Array.isArray(node)) node.forEach((n, i) => findPlaceholders(n, `${path}[${i}]`, file));
  else if (node && typeof node === "object") {
    if (node.placeholder === true) problems.push(`${file}${path} is placeholder`);
    for (const [k, v] of Object.entries(node)) if (k !== "placeholder") findPlaceholders(v, `${path}.${k}`, file);
  } else if (typeof node === "string" && /PLACEHOLDER|SAMPLE:/.test(node)) problems.push(`${file}${path} has placeholder text`);
};

await walk("public");

if (process.env.STRICT_CONTENT === "1") {
  for (const f of (await readdir("data")).filter((n) => n.endsWith(".json") && !n.includes(".schema."))) {
    findPlaceholders(JSON.parse(await readFile(join("data", f), "utf8")), "", f);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\ncheck: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`check: public/ ok${process.env.STRICT_CONTENT === "1" ? ", no placeholder content" : ""}`);
