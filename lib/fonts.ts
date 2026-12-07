import { Big_Shoulders, Instrument_Serif, JetBrains_Mono } from "next/font/google";

export const display = Big_Shoulders({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  display: "swap",
  variable: "--nf-display",
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "Impact", "sans-serif"],
});

export const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--nf-serif",
  preload: false,
});

export const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--nf-mono",
});

export const fontVariables = `${display.variable} ${serif.variable} ${mono.variable}`;
