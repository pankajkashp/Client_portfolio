import type { ReactNode } from "react";

export type GearKind = "camera" | "lens" | "battery" | "card" | "mic" | "headphones" | "canister" | "safe" | "wave" | "tripod" | "slate" | "monitor" | "tape" | "zoom" | "light" | "gimbal";

const mono = { fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: 1.5 } as const;

const ticks = (cx: number, cy: number, r1: number, r2: number, n: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return <line key={i} x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a) * r2} y2={cy + Math.sin(a) * r2} />;
  });

const bars = [14, 32, 22, 48, 30, 58, 40, 26, 52, 36, 18, 44, 60, 34, 24, 46, 28, 54, 20, 38, 12, 30];

export const gear: Record<GearKind, { box: string; draw: ReactNode }> = {
  camera: {
    box: "0 0 240 160",
    draw: (
      <>
        <rect x="88" y="44" width="110" height="78" rx="4" />
        <path d="M110 44 V30 H176 V44 M118 30 V22 H168 V30" />
        <rect x="198" y="58" width="26" height="40" rx="3" />
        <rect x="56" y="58" width="32" height="48" />
        <rect x="40" y="52" width="16" height="60" />
        <path d="M40 52 L8 38 V126 L40 112" />
        <circle cx="180" cy="62" r="4" />
        <line x1="104" y1="104" x2="150" y2="104" />
        <line x1="104" y1="112" x2="134" y2="112" />
        <path d="M120 122 V140 M166 122 V140 M100 140 H186" />
      </>
    ),
  },
  lens: {
    box: "0 0 200 200",
    draw: (
      <>
        <circle cx="100" cy="100" r="88" />
        <circle cx="100" cy="100" r="72" />
        <circle cx="100" cy="100" r="54" />
        <circle cx="100" cy="100" r="34" />
        <circle cx="100" cy="100" r="14" />
        {ticks(100, 100, 72, 80, 48)}
        <text x="100" y="24" textAnchor="middle" style={mono} stroke="none" fill="currentColor">
          50MM 1:1.4
        </text>
      </>
    ),
  },
  battery: {
    box: "0 0 220 120",
    draw: (
      <>
        <rect x="10" y="20" width="180" height="80" rx="8" />
        <rect x="190" y="44" width="14" height="32" rx="2" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={26 + i * 40} y="38" width="30" height="44" fill={i < 3 ? "currentColor" : "none"} fillOpacity="0.35" />
        ))}
        <text x="26" y="112" style={mono} stroke="none" fill="currentColor">
          14.8V · 98WH
        </text>
      </>
    ),
  },
  card: {
    box: "0 0 120 160",
    draw: (
      <>
        <path d="M20 10 H84 L104 30 V150 H20 Z" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={30 + i * 12} y="18" width="7" height="20" />
        ))}
        <text x="62" y="110" textAnchor="middle" style={{ ...mono, fontSize: 14 }} stroke="none" fill="currentColor">
          256GB
        </text>
        <text x="62" y="128" textAnchor="middle" style={mono} stroke="none" fill="currentColor">
          V90 · A001
        </text>
      </>
    ),
  },
  mic: {
    box: "0 0 260 80",
    draw: (
      <>
        <rect x="20" y="26" width="200" height="28" rx="14" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={50 + i * 12} y1="32" x2={50 + i * 12} y2="48" />
        ))}
        <rect x="220" y="30" width="30" height="20" rx="3" />
        <path d="M120 54 V70 H150 V54" />
      </>
    ),
  },
  headphones: {
    box: "0 0 200 180",
    draw: (
      <>
        <path d="M36 112 V92 A64 64 0 0 1 164 92 V112" />
        <path d="M48 112 V96 A52 52 0 0 1 152 96 V112" />
        <rect x="22" y="104" width="34" height="60" rx="12" />
        <rect x="144" y="104" width="34" height="60" rx="12" />
      </>
    ),
  },
  canister: {
    box: "0 0 200 200",
    draw: (
      <>
        <circle cx="100" cy="100" r="86" />
        <circle cx="100" cy="100" r="78" />
        {ticks(100, 100, 78, 86, 60)}
        <circle cx="100" cy="100" r="22" />
        <text x="100" y="70" textAnchor="middle" style={{ ...mono, fontSize: 12 }} stroke="none" fill="currentColor">
          35MM · 400FT
        </text>
        <text x="100" y="140" textAnchor="middle" style={mono} stroke="none" fill="currentColor">
          ROLL A001
        </text>
      </>
    ),
  },
  safe: {
    box: "0 0 240 140",
    draw: (
      <>
        <path d="M10 30 V10 H30 M210 10 H230 V30 M230 110 V130 H210 M30 130 H10 V110" />
        <rect x="34" y="22" width="172" height="96" strokeDasharray="4 6" />
        <path d="M120 58 V82 M108 70 H132" />
        <text x="36" y="16" style={mono} stroke="none" fill="currentColor">
          2.39:1
        </text>
      </>
    ),
  },
  wave: {
    box: "0 0 260 80",
    draw: (
      <>
        <line x1="0" y1="40" x2="260" y2="40" strokeOpacity="0.5" />
        {bars.map((h, i) => (
          <line key={i} x1={8 + i * 11.5} y1={40 - h / 2} x2={8 + i * 11.5} y2={40 + h / 2} />
        ))}
      </>
    ),
  },
  tripod: {
    box: "0 0 160 220",
    draw: (
      <>
        <rect x="52" y="10" width="56" height="26" rx="4" />
        <line x1="108" y1="22" x2="150" y2="40" />
        <rect x="70" y="36" width="20" height="28" />
        <path d="M80 64 L24 210 M80 64 L136 210 M80 64 V204" />
        <path d="M46 150 H114" />
      </>
    ),
  },
  slate: {
    box: "0 0 200 170",
    draw: (
      <>
        <path d="M14 46 L176 14 L182 38 L20 70 Z" />
        <rect x="16" y="70" width="168" height="90" />
        <path d="M16 100 H184 M16 130 H184 M72 100 V160 M128 100 V160" />
        <text x="24" y="92" style={mono} stroke="none" fill="currentColor">
          PROD. POTENTIAL INTO BRANDS
        </text>
      </>
    ),
  },
  monitor: {
    box: "0 0 240 170",
    draw: (
      <>
        <rect x="10" y="10" width="220" height="130" rx="4" />
        <rect x="22" y="22" width="196" height="106" />
        <path d="M22 96 H218" strokeOpacity="0.6" />
        <rect x="40" y="104" width="44" height="10" />
        <rect x="88" y="104" width="70" height="10" />
        <rect x="162" y="104" width="40" height="10" />
        <line x1="120" y1="96" x2="120" y2="128" />
        <path d="M100 140 L92 160 H148 L140 140" />
      </>
    ),
  },
  tape: {
    box: "0 0 260 170",
    draw: (
      <>
        <rect x="10" y="10" width="240" height="150" rx="10" />
        <rect x="34" y="30" width="192" height="76" rx="6" />
        <circle cx="82" cy="68" r="24" />
        <circle cx="178" cy="68" r="24" />
        {ticks(82, 68, 10, 18, 6)}
        {ticks(178, 68, 10, 18, 6)}
        <rect x="112" y="56" width="36" height="24" />
        <path d="M60 160 L74 126 H186 L200 160" />
        <circle cx="96" cy="144" r="5" />
        <circle cx="164" cy="144" r="5" />
        <text x="40" y="24" style={mono} stroke="none" fill="currentColor">
          REEL 03 · SCENE 12
        </text>
      </>
    ),
  },
  zoom: {
    box: "0 0 300 140",
    draw: (
      <>
        <path d="M10 30 H40 V110 H10 Z" />
        <path d="M40 22 H170 V118 H40 Z" />
        <path d="M170 14 H250 V126 H170 Z" />
        <path d="M250 8 H290 V132 H250 Z" />
        {Array.from({ length: 22 }, (_, i) => (
          <line key={i} x1={60 + i * 4.5} y1="22" x2={60 + i * 4.5} y2="40" />
        ))}
        {Array.from({ length: 14 }, (_, i) => (
          <line key={`f${i}`} x1={180 + i * 5} y1="100" x2={180 + i * 5} y2="126" />
        ))}
        <text x="60" y="80" style={mono} stroke="none" fill="currentColor">
          24-70MM T2.9
        </text>
        <text x="180" y="66" style={mono} stroke="none" fill="currentColor">
          ∞ 10 5 3 2
        </text>
      </>
    ),
  },
  light: {
    box: "0 0 200 260",
    draw: (
      <>
        <rect x="30" y="20" width="140" height="120" rx="12" />
        <circle cx="100" cy="80" r="46" />
        <circle cx="100" cy="80" r="34" />
        <circle cx="100" cy="80" r="22" />
        <circle cx="100" cy="80" r="10" />
        <path d="M30 40 L8 30 V130 L30 120" />
        <path d="M170 40 L192 30 V130 L170 120" />
        <path d="M60 140 L100 176 L140 140" />
        <line x1="100" y1="176" x2="100" y2="240" />
        <path d="M60 252 L100 240 L140 252" />
        <text x="40" y="14" style={mono} stroke="none" fill="currentColor">
          5600K · 60%
        </text>
      </>
    ),
  },
  gimbal: {
    box: "0 0 200 260",
    draw: (
      <>
        <rect x="40" y="30" width="110" height="64" rx="6" />
        <circle cx="132" cy="62" r="20" />
        <circle cx="132" cy="62" r="11" />
        <path d="M30 20 V104 H160" />
        <path d="M160 104 V130 H100" />
        <circle cx="100" cy="140" r="12" />
        <rect x="86" y="152" width="28" height="96" rx="12" />
        <circle cx="100" cy="176" r="6" />
        <line x1="92" y1="200" x2="108" y2="200" />
        <line x1="92" y1="210" x2="108" y2="210" />
      </>
    ),
  },
};
