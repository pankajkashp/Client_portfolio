import sharp from "sharp";

const src = "assets-src/ref/person.png";
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;

const ramp = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));

for (let i = 0; i < data.length; i += channels) {
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  let hue = 0;
  if (d) hue = max === r ? ((g - b) / d) * 60 : max === g ? 120 + ((b - r) / d) * 60 : 240 + ((r - g) / d) * 60;
  const h = hue > 180 ? hue - 360 : hue;
  const warm = d ? ramp(h, -6, 7) * (1 - ramp(h, 48, 75)) : 0;
  const l = 0.3 * r + 0.59 * g + 0.11 * b;
  const tint = [l * 1.14, l * 0.98, l * 0.74];
  [r, g, b].forEach((v, c) => {
    data[i + c] = Math.min(255, v * warm * 0.94 + (tint[c] * 0.6 + v * 0.4) * (1 - warm) + l * 0.06 * warm);
  });
}

const crops = [
  { name: "wide", x: 0, w: 1, out: 1922, quality: 80 },
  { name: "tablet", x: 0.24, w: 0.76, out: 1100, quality: 74 },
  { name: "phone", x: 0.37, w: 0.47, out: 760, quality: 68 },
];

for (const c of crops) {
  const box = { left: Math.round(width * c.x), top: 0, width: Math.floor(width * c.w), height };
  const file = await sharp(data, { raw: info })
    .extract(box)
    .resize(c.out, null, { withoutEnlargement: true })
    .webp({ quality: c.quality })
    .toFile(`public/photos/piyush-studio-${c.name}.webp`);
  console.log(c.name, file.width, file.height, `${Math.round(file.size / 1024)} KB`);
}
