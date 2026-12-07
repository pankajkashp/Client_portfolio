import { Color } from "three";

export const palette = {
  ink: "#0C0B0A",
  paper: "#E9E2D3",
  brass: "#C8963E",
  rec: "#E5372D",
  steel: "#8A857C",
} as const;

export const mix = (a: string, b: string, t: number): Color => new Color(a).lerp(new Color(b), t);

export const cssVar = (name: string, fallback: string): string => {
  if (typeof document === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
};
