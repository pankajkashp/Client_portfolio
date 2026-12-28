import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const DIR = "public/posters";
const WIDTHS = [96, 160, 240, 320, 480, 960];

const sources = (await readdir(DIR)).filter((f) => f.endsWith("-1280.webp"));
let bytes = 0;
await Promise.all(
  sources.flatMap((f) =>
    WIDTHS.map(async (w) => {
      const out = join(DIR, f.replace("-1280.webp", `-${w}.webp`));
      await sharp(join(DIR, f)).resize({ width: w }).webp({ quality: w > 480 ? 78 : 76, effort: 6 }).toFile(out);
      const { size } = await stat(out);
      bytes += size;
    }),
  ),
);
console.log(`thumbs: ${sources.length} posters, ${WIDTHS.length} sizes, ${Math.round(bytes / 1024)} KB`);
