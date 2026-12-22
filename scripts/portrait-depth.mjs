import sharp from "sharp";

const src = "public/photos/piyush-cut-1100.webp";
const out = "public/photos/piyush-relief.webp";
const W = 440;
const H = 408;
const K = 1100 / W;

const { data } = await sharp(src).resize(W, H, { fit: "fill" }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const N = W * H;
const at = (x, y) => Math.min(H - 1, Math.max(0, y)) * W + Math.min(W - 1, Math.max(0, x));

const blur = (input, r, passes = 3) => {
  let a = input;
  for (let p = 0; p < passes; p++) {
    for (const [dx, dy] of [[1, 0], [0, 1]]) {
      const b = new Float32Array(N);
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          let s = 0;
          for (let i = -r; i <= r; i++) s += a[at(x + dx * i, y + dy * i)];
          b[y * W + x] = s / (2 * r + 1);
        }
      a = b;
    }
  }
  return a;
};

const alpha = new Float32Array(N);
const lum = new Float32Array(N);
for (let i = 0; i < N; i++) {
  alpha[i] = data[i * 4 + 3] / 255;
  lum[i] = ((data[i * 4] * 0.72 + data[i * 4 + 1] * 0.2 + data[i * 4 + 2] * 0.08) / 255) * alpha[i];
}

const dist = new Float32Array(N);
for (let i = 0; i < N; i++) dist[i] = alpha[i] > 0.5 ? 1e6 : 0;
const relax = (x, y, steps) => {
  const i = y * W + x;
  for (const [dx, dy, c] of steps) {
    const nx = x + dx;
    const ny = y + dy;
    if (nx < 0 || nx >= W || ny < 0 || ny >= H) continue;
    dist[i] = Math.min(dist[i], dist[ny * W + nx] + c);
  }
};
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) relax(x, y, [[-1, 0, 1], [0, -1, 1], [-1, -1, 1.41], [1, -1, 1.41]]);
for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) relax(x, y, [[1, 0, 1], [0, 1, 1], [1, 1, 1.41], [-1, 1, 1.41]]);

const dome = (x, y, cx, cy, rx, ry) => Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2 - ((y - cy) / ry) ** 2));
const bump = (x, y, cx, cy, sx, sy) => Math.exp(-(((x - cx) / sx) ** 2) - ((y - cy) / sy) ** 2);
const smax = (a, b, k) => Math.log(Math.exp(a * k) + Math.exp(b * k)) / k;

const fine = blur(lum, 1, 2);
const wide = blur(lum, 5, 2);
let shape = new Float32Array(N);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const px = x * K;
    const py = y * K;
    const e = Math.min(1, (dist[i] * K) / 130);
    const round = Math.sqrt(1 - (1 - e) ** 2);
    const torso = 0.2 * round + 0.24 * dome(px, py, 550, 1010, 640, 470);
    const head = 0.12 * round + 0.62 * dome(px, py, 553, 315, 255, 300);
    const nose = 0.1 * bump(px, py, 555, 392, 40, 42) + 0.05 * bump(px, py, 555, 335, 30, 60);
    const face = nose + 0.03 * bump(px, py, 552, 465, 75, 32) + 0.04 * bump(px, py, 552, 555, 70, 40) - 0.035 * (bump(px, py, 470, 325, 48, 26) + bump(px, py, 640, 325, 48, 26)) + 0.025 * (bump(px, py, 455, 415, 55, 50) + bump(px, py, 655, 415, 55, 50));
    shape[i] = smax(torso, head, 14) + face;
  }
shape = blur(shape, 3, 2);

const depth = new Float32Array(N);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const skin = Math.min(1, 1.6 * bump(x * K, y * K, 555, 420, 190, 190));
    depth[i] = shape[i] + (fine[i] - wide[i]) * 0.11 * (1 - skin) * Math.min(1, dist[i] / 10);
  }

let lo = Infinity;
let hi = -Infinity;
for (const d of depth) {
  lo = Math.min(lo, d);
  hi = Math.max(hi, d);
}
const px = Buffer.alloc(N * 3);
const slope = 110;
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const nx = (depth[at(x - 1, y)] - depth[at(x + 1, y)]) * 0.5 * slope;
    const ny = (depth[at(x, y + 1)] - depth[at(x, y - 1)]) * 0.5 * slope;
    const len = Math.hypot(nx, ny, 1);
    px[i * 3] = Math.round((nx / len) * 127.5 + 127.5);
    px[i * 3 + 1] = Math.round((ny / len) * 127.5 + 127.5);
    px[i * 3 + 2] = Math.round(((depth[i] - lo) / (hi - lo)) * 255);
  }
const info = await sharp(px, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: 90, smartSubsample: true }).toFile(out);
console.log(`${out} ${Math.round(info.size / 1024)} KB`);

const cols = 136;
const cover = blur(alpha, 8, 2);
const broad = blur(lum, 8, 2);
const unit = 1100 / cols;
const rows = Math.round(1021 / unit);
const cells = Buffer.alloc(cols * rows * 4);
const light = [0.5, 0.5, 0.9].map((v) => v / Math.hypot(0.5, 0.5, 0.9));
const ramp = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const blend = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const low = [125, 94, 43];
const mid = [203, 156, 74];
const high = [232, 223, 207];
for (let y = 0; y < rows; y++)
  for (let x = 0; x < cols; x++) {
    const i = at(Math.round(((x + 0.5) / cols) * W), Math.round(((y + 0.5) / rows) * H));
    if (alpha[i] < 0.5) continue;
    const n = [px[i * 3], px[i * 3 + 1], px[i * 3 + 2]].map((v) => v / 127.5 - 1);
    const size = Math.hypot(...n) || 1;
    const lit = Math.max(0, n.reduce((s, v, k) => s + (v / size) * light[k], 0));
    const around = broad[i] / Math.max(cover[i], 0.05);
    const crisp = Math.min(1, Math.max(0, lum[i] + (lum[i] - around) * 0.65));
    const tone = (ramp(0.14, 0.9, crisp) * (0.66 + 0.5 * lit) + 0.16 * lit) * (0.66 + 0.34 * ramp(0.34, 0.5, 1 - (y + 0.5) / rows));
    const c = blend(blend(low, mid, ramp(0, 0.42, tone)), high, ramp(0.38, 0.85, tone)).map(Math.round);
    cells.set([...c, Math.round(255 * Math.min(1, 0.5 + 0.6 * tone))], (y * cols + x) * 4);
  }
const still = await sharp(cells, { raw: { width: cols, height: rows, channels: 4 } }).webp({ quality: 80 }).toFile("public/photos/piyush-dots.webp");
console.log(`public/photos/piyush-dots.webp ${Math.round(still.size / 1024)} KB`);
