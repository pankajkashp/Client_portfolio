import { contrastPairs } from "../lib/tokens.ts";
import { check } from "../lib/contrast.ts";

const results = contrastPairs.map(check);
const pad = (s, n) => String(s).padEnd(n);

console.log(pad("fg", 12) + pad("bg", 12) + pad("use", 7) + pad("ratio", 8) + pad("need", 6) + pad("AA", 6) + "note");
for (const r of results) {
  console.log(
    pad(r.fg, 12) + pad(r.bg, 12) + pad(r.use, 7) + pad(r.ratio.toFixed(2), 8) + pad(r.required, 6) + pad(r.pass ? "PASS" : "FAIL", 6) + r.note,
  );
}

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} pass`);
if (failed.length > 0) process.exit(1);
