export type ColorToken = { name: string; value: string; role: string };

export const colors: ColorToken[] = [
  { name: "ink", value: "#0C0B0A", role: "Background" },
  { name: "ink-raised", value: "#151311", role: "Raised surface" },
  { name: "ink-line", value: "rgba(233,226,211,0.12)", role: "1px borders" },
  { name: "paper", value: "#E9E2D3", role: "Type, inverted band" },
  { name: "paper-dim", value: "rgba(233,226,211,0.72)", role: "Body on ink" },
  { name: "brass", value: "#C8963E", role: "Action, focus, active" },
  { name: "brass-deep", value: "#A97B2B", role: "Action hover" },
  { name: "rec", value: "#E5372D", role: "REC dot, live, playhead" },
  { name: "steel", value: "#8A857C", role: "Labels, captions" },
];

export type ContrastUse = "text" | "large" | "ui";

export type ContrastPair = { fg: string; bg: string; use: ContrastUse; note: string };

export const contrastPairs: ContrastPair[] = [
  { fg: "paper", bg: "ink", use: "text", note: "Body and titles" },
  { fg: "paper", bg: "ink-raised", use: "text", note: "Text on raised" },
  { fg: "paper-dim", bg: "ink", use: "text", note: "Body copy" },
  { fg: "paper-dim", bg: "ink-raised", use: "text", note: "Body on raised" },
  { fg: "brass", bg: "ink", use: "text", note: "Labels, links" },
  { fg: "brass", bg: "ink-raised", use: "text", note: "Labels on raised" },
  { fg: "ink", bg: "brass", use: "text", note: "Primary button" },
  { fg: "ink", bg: "brass-deep", use: "text", note: "Primary hover" },
  { fg: "steel", bg: "ink", use: "text", note: "Captions" },
  { fg: "steel", bg: "ink-raised", use: "text", note: "Captions on raised" },
  { fg: "ink", bg: "paper", use: "text", note: "Process band" },
  { fg: "rec", bg: "ink", use: "large", note: "Dots, icons, 18px+ bold only" },
  { fg: "rec", bg: "ink-raised", use: "large", note: "Dots, icons on raised" },
  { fg: "brass", bg: "ink", use: "ui", note: "Focus ring" },
  { fg: "paper", bg: "ink", use: "ui", note: "Focus ring on brass button" },
  { fg: "paper-dim", bg: "ink", use: "ui", note: "Field underline, ghost border" },
];

export const typeScale = [
  { token: "display-xl", spec: "clamp(4rem, 13vw, 11rem) / 0.84" },
  { token: "display-l", spec: "clamp(3rem, 8vw, 7rem) / 0.88" },
  { token: "h2", spec: "clamp(2.25rem, 5vw, 4.5rem) / 0.92" },
  { token: "h3", spec: "clamp(1.5rem, 2.4vw, 2rem) / 1.05" },
  { token: "body-l", spec: "clamp(1.25rem, 1.6vw, 1.5rem) / 1.4" },
  { token: "body", spec: "1.125rem / 1.5" },
  { token: "label", spec: "0.75rem mono, 0.14em" },
] as const;

export const spacing = [8, 16, 24, 32, 48, 72, 112, 168];

export const easings = [
  { name: "out", value: "cubic-bezier(0.2, 0.7, 0.1, 1)" },
  { name: "inOut", value: "cubic-bezier(0.7, 0, 0.2, 1)" },
  { name: "steps", value: "steps(2)" },
];

export const durations = [
  { name: "hover", ms: 200 },
  { name: "ui", ms: 400 },
  { name: "reveal", ms: 800 },
  { name: "hero", ms: 1200 },
];
