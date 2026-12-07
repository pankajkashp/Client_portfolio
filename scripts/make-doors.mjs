import { existsSync } from "node:fs";
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ffmpeg, kb, parseArgs, probe } from "./lib/media.mjs";

const args = parseArgs(process.argv.slice(2));
const src = args.src ?? "assets-src/doors";
const out = "public/doors";
const LIMIT = 1.5 * 1024 * 1024;
const rooms = ["editing", "ai", "drama"];
const TRIM = { editing: 1.2, ai: 0.8, drama: 1 };
const result = {};

await mkdir(out, { recursive: true });
const files = existsSync(src) ? await readdir(src) : [];

for (const id of rooms) {
  const file = files.find((f) => f.toLowerCase().startsWith(id) && /\.(mp4|mov|m4v|webm)$/i.test(f));
  if (!file) {
    console.log(`${id}: no clip in ${src} (CSS door stays)`);
    continue;
  }
  const input = join(src, file);
  const info = await probe(input);
  const portrait = info.height >= info.width;
  const scale = portrait ? "scale=540:-2" : "scale=960:-2";
  const from = Number(args[`${id}-start`] ?? TRIM[id] ?? 0);
  const length = Math.min((info.duration || 8) - from, Number(args.max ?? 8));
  const video = join(out, `${id}.mp4`);
  let crf = 26;
  const encode = () =>
    ffmpeg(["-ss", String(from), "-i", input, "-t", String(length), "-an", "-vf", `${scale},fps=24`, "-c:v", "libx264", "-preset", "slow", "-crf", String(crf), "-g", "6", "-keyint_min", "6", "-sc_threshold", "0", "-pix_fmt", "yuv420p", "-movflags", "+faststart", video]);
  await encode();
  while ((await stat(video)).size > LIMIT && crf < 36) {
    crf += 2;
    await encode();
  }
  const poster = join(out, `${id}.webp`);
  await ffmpeg(["-ss", String(from), "-i", input, "-frames:v", "1", "-vf", scale, "-c:v", "libwebp", "-quality", "78", poster]);
  const last = join(out, `${id}-open.webp`);
  await ffmpeg(["-sseof", "-0.2", "-i", video, "-frames:v", "1", "-c:v", "libwebp", "-quality", "74", last]);
  const size = (await stat(video)).size;
  result[id] = { mp4: `/doors/${id}.mp4`, poster: `/doors/${id}.webp`, open: `/doors/${id}-open.webp`, aspect: portrait ? "9:16" : "16:9" };
  console.log(`${id}: ${kb(size)} (crf ${crf}, from ${from}s, ${length}s, ${portrait ? "9:16" : "16:9"})${size > LIMIT ? " OVER 1.5 MB" : ""}`);
}

await writeFile("data/doors.json", `${JSON.stringify(result, null, 2)}\n`);
console.log("wrote data/doors.json");
