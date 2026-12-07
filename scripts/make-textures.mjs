import { mkdir, stat } from "node:fs/promises";
import sharp from "sharp";

const out = "public/textures";
await mkdir(out, { recursive: true });

const hash = (x, y, seed) => {
  const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return s - Math.floor(s);
};

const smooth = (t) => t * t * (3 - 2 * t);

const noise = (x, y, seed, period) => {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = smooth(x - xi);
  const yf = smooth(y - yi);
  const w = (v) => ((v % period) + period) % period;
  const a = hash(w(xi), w(yi), seed);
  const b = hash(w(xi + 1), w(yi), seed);
  const c = hash(w(xi), w(yi + 1), seed);
  const d = hash(w(xi + 1), w(yi + 1), seed);
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
};

const fbm = (x, y, seed, period) => {
  let v = 0;
  let amp = 0.5;
  let f = 1;
  for (let o = 0; o < 5; o++) {
    v += amp * noise(x * f, y * f, seed + o, period * f);
    amp *= 0.5;
    f *= 2;
  }
  return v;
};

const walnut = async () => {
  const size = 1024;
  const data = Buffer.alloc(size * size * 3);
  const dark = [38, 24, 16];
  const mid = [74, 48, 30];
  const light = [104, 70, 44];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const warp = fbm(u * 4, v * 1.5, 3, 4) * 2.2;
      const rings = Math.sin((u * 26 + warp * 3.2) * Math.PI * 2) * 0.5 + 0.5;
      const streak = fbm(u * 64, v * 2, 9, 64);
      const pores = hash(x, Math.floor(y / 3), 5) > 0.985 ? 0.55 : 1;
      let t = Math.pow(rings, 2.2) * 0.65 + streak * 0.35;
      t = Math.min(Math.max(t, 0), 1);
      const base = t < 0.5 ? mid.map((m, i) => dark[i] + (m - dark[i]) * (t / 0.5)) : light.map((l, i) => mid[i] + (l - mid[i]) * ((t - 0.5) / 0.5));
      const i = (y * size + x) * 3;
      data[i] = base[0] * pores;
      data[i + 1] = base[1] * pores;
      data[i + 2] = base[2] * pores;
    }
  }
  const file = `${out}/walnut-1k.webp`;
  await sharp(data, { raw: { width: size, height: size, channels: 3 } }).webp({ quality: 72 }).toFile(file);
  return file;
};

const grain = async () => {
  const size = 256;
  const data = Buffer.alloc(size * size * 2);
  for (let i = 0; i < size * size; i++) {
    const g = Math.round(hash(i % size, Math.floor(i / size), 17) * 255);
    data[i * 2] = g;
    data[i * 2 + 1] = 255;
  }
  const file = `${out}/grain-256.png`;
  await sharp(data, { raw: { width: size, height: size, channels: 2 } }).toColourspace("b-w").png({ compressionLevel: 9, palette: true, colours: 4, effort: 10 }).toFile(file);
  return file;
};

const limits = { "walnut-1k.webp": 150 * 1024, "grain-256.png": 20 * 1024 };
let failed = false;
for (const file of [await walnut(), await grain()]) {
  const bytes = (await stat(file)).size;
  const limit = limits[file.split("/").pop()];
  const ok = bytes <= limit;
  if (!ok) failed = true;
  console.log(`${file}  ${(bytes / 1024).toFixed(1)} KB  ${ok ? "ok" : "OVER"}`);
}
if (failed) process.exit(1);
