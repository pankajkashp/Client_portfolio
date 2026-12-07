import { colors, type ContrastPair, type ContrastUse } from "./tokens.ts";

type Rgba = { r: number; g: number; b: number; a: number };

const parse = (value: string): Rgba => {
  if (value.startsWith("#")) {
    const hex = value.slice(1);
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
      a: 1,
    };
  }
  const [r, g, b, a = "1"] = value.replace(/rgba?\(|\)/g, "").split(",");
  return { r: Number(r), g: Number(g), b: Number(b), a: Number(a) };
};

const over = (fg: Rgba, bg: Rgba): Rgba => ({
  r: fg.r * fg.a + bg.r * (1 - fg.a),
  g: fg.g * fg.a + bg.g * (1 - fg.a),
  b: fg.b * fg.a + bg.b * (1 - fg.a),
  a: 1,
});

const channel = (c: number): number => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

const luminance = ({ r, g, b }: Rgba): number => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);

const lookup = (name: string): string => {
  const token = colors.find((c) => c.name === name);
  if (!token) throw new Error(`Unknown color token: ${name}`);
  return token.value;
};

const ink = parse(lookup("ink"));

export const ratio = (fgName: string, bgName: string): number => {
  const bg = over(parse(lookup(bgName)), ink);
  const fg = over(parse(lookup(fgName)), bg);
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
};

export const thresholds: Record<ContrastUse, number> = { text: 4.5, large: 3, ui: 3 };

export type ContrastResult = ContrastPair & { ratio: number; required: number; pass: boolean };

export const check = (pair: ContrastPair): ContrastResult => {
  const value = ratio(pair.fg, pair.bg);
  const required = thresholds[pair.use];
  return { ...pair, ratio: value, required, pass: value >= required };
};
