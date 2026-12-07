import { copyFile, mkdir, readdir, readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { basename, extname, join } from "node:path";
import sharp from "sharp";
import { ffmpeg, kb, parseArgs, probe } from "./lib/media.mjs";

const args = parseArgs(process.argv.slice(2));
const src = args.src ?? "assets-src";
const out = args.out ?? "out-assets";
const toPublic = args.public === "true";
const LIMITS = { preview: 1.5 * 1024 * 1024, poster1280: 140 * 1024, poster640: 60 * 1024, photo: 150 * 1024 };
const rows = [];
const failures = [];

const readCuts = async () => {
  const file = join(src, "videos", "cuts.json");
  return existsSync(file) ? JSON.parse(await readFile(file, "utf8")) : {};
};

const size = async (f) => (await stat(f)).size;

const record = (kind, file, bytes, limit) => {
  const ok = bytes <= limit;
  rows.push({ kind, file, size: kb(bytes), limit: kb(limit), ok: ok ? "ok" : "OVER" });
  if (!ok) failures.push(file);
};

const poster = async (input, id, at) => {
  for (const [w, q, limit] of [[1280, 78, LIMITS.poster1280], [640, 72, LIMITS.poster640]]) {
    const file = join(out, "posters", `${id}-${w}.webp`);
    const scale = `scale=${w}:-2`;
    let quality = q;
    await ffmpeg(["-ss", String(at), "-i", input, "-frames:v", "1", "-vf", scale, "-c:v", "libwebp", "-quality", String(quality), file]);
    while ((await size(file)) > limit && quality > 40) {
      quality -= 8;
      await ffmpeg(["-ss", String(at), "-i", input, "-frames:v", "1", "-vf", scale, "-c:v", "libwebp", "-quality", String(quality), file]);
    }
    record("poster", file, await size(file), limit);
  }
};

const preview = async (input, id, start, vertical) => {
  const scale = vertical ? "scale=-2:960,setsar=1,fps=24" : "scale=720:-2,setsar=1,fps=24";
  const encoders = [
    { ext: "mp4", crf: 28, args: (crf) => ["-c:v", "libx264", "-profile:v", "main", "-crf", String(crf), "-preset", "veryfast", "-pix_fmt", "yuv420p", "-movflags", "+faststart"] },
    { ext: "webm", crf: 38, args: (crf) => ["-c:v", "libvpx-vp9", "-crf", String(crf), "-b:v", "0", "-row-mt", "1", "-deadline", "good", "-cpu-used", "4"] },
  ];
  for (const enc of encoders) {
    const file = join(out, "previews", `${id}.${enc.ext}`);
    let crf = enc.crf;
    const encode = () => ffmpeg(["-ss", String(start), "-t", "5", "-i", input, "-an", "-vf", scale, ...enc.args(crf), file]);
    await encode();
    while ((await size(file)) > LIMITS.preview && crf < enc.crf + 12) {
      crf += 4;
      await encode();
    }
    record("preview", file, await size(file), LIMITS.preview);
  }
};

const grade = (img) =>
  img
    .recomb([
      [1.04, 0.02, 0],
      [0.01, 1.0, 0.01],
      [0, 0.02, 0.92],
    ])
    .linear(0.9, 14)
    .modulate({ saturation: 0.88 });

const vignette = (w, h) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><radialGradient id="v" cx="50%" cy="50%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.32"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#v)"/></svg>`,
  );

const photos = async () => {
  const dir = join(src, "photos");
  if (!existsSync(dir)) return;
  const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f)).sort();
  const target = toPublic ? join("public", "photos") : join(out, "photos");
  await mkdir(target, { recursive: true });
  let n = 1;
  for (const f of files) {
    const nn = String(n++).padStart(2, "0");
    for (const w of [1600, 800, 400]) {
      const file = join(target, `piyush-${nn}-${w}.webp`);
      const base = sharp(join(dir, f)).rotate().flatten({ background: "#0C0B0A" }).resize({ width: w, withoutEnlargement: true });
      const graded = await grade(base).toBuffer({ resolveWithObject: true });
      let quality = 80;
      const encode = () =>
        sharp(graded.data)
          .composite([{ input: vignette(graded.info.width, graded.info.height), blend: "multiply" }])
          .webp({ quality })
          .toFile(file);
      await encode();
      while ((await size(file)) > LIMITS.photo && quality > 45) {
        quality -= 7;
        await encode();
      }
      record("photo", file, await size(file), LIMITS.photo);
    }
  }
};

const videos = async () => {
  const dir = join(src, "videos");
  if (!existsSync(dir)) return;
  const cuts = await readCuts();
  const files = (await readdir(dir)).filter((f) => /\.(mp4|mov|m4v|mkv)$/i.test(f)).sort();
  await mkdir(join(out, "posters"), { recursive: true });
  await mkdir(join(out, "previews"), { recursive: true });
  for (const f of files) {
    const id = basename(f, extname(f)).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const input = join(dir, f);
    const meta = await probe(input);
    const vertical = meta.height > meta.width;
    const cut = cuts[id] ?? {};
    const at = cut.posterAt ?? Math.min(1.5, Math.max(meta.duration / 3, 0));
    const start = cut.previewStart ?? Math.max(0, Math.min(meta.duration * 0.25, meta.duration - 5));
    await poster(input, id, at);
    await preview(input, id, start, vertical);
    if (toPublic) {
      await mkdir("public/posters", { recursive: true });
      for (const w of [640, 1280]) await copyFile(join(out, "posters", `${id}-${w}.webp`), join("public", "posters", `${id}-${w}.webp`));
    }
  }
};

await videos();
await photos();
if (rows.length === 0) console.log(`assets: nothing found in ${src}/videos or ${src}/photos`);
else console.table(rows);
if (failures.length) {
  console.error(`assets: ${failures.length} file(s) over limit`);
  process.exit(1);
}
