import { cn } from "@/lib/cn";
import { gear, type GearKind } from "./gear";

type Spot = { kind: GearKind; top: string; side: "left" | "right"; inset: string; size: number; turn: number; brass?: boolean; desktop?: boolean };

const spots: Spot[] = [
  { kind: "lens", top: "6%", side: "right", inset: "-4%", size: 380, turn: -8 },
  { kind: "zoom", top: "11%", side: "left", inset: "-3%", size: 420, turn: 8, desktop: true },
  { kind: "camera", top: "17%", side: "right", inset: "-1%", size: 400, turn: -4, brass: true },
  { kind: "card", top: "22%", side: "left", inset: "2%", size: 210, turn: -12 },
  { kind: "tape", top: "27%", side: "right", inset: "1%", size: 340, turn: 6, desktop: true },
  { kind: "headphones", top: "32%", side: "left", inset: "-2%", size: 300, turn: 10 },
  { kind: "light", top: "37%", side: "right", inset: "0%", size: 300, turn: -6, brass: true },
  { kind: "battery", top: "42%", side: "left", inset: "1%", size: 280, turn: 6, desktop: true },
  { kind: "wave", top: "47%", side: "right", inset: "2%", size: 340, turn: 0, desktop: true },
  { kind: "canister", top: "52%", side: "left", inset: "-5%", size: 340, turn: 14 },
  { kind: "gimbal", top: "57%", side: "right", inset: "1%", size: 280, turn: -10 },
  { kind: "safe", top: "62%", side: "left", inset: "1%", size: 310, turn: 0, brass: true, desktop: true },
  { kind: "mic", top: "67%", side: "right", inset: "-1%", size: 360, turn: -18, desktop: true },
  { kind: "monitor", top: "72%", side: "left", inset: "0%", size: 320, turn: 4 },
  { kind: "zoom", top: "77%", side: "right", inset: "-4%", size: 400, turn: -6, brass: true },
  { kind: "tripod", top: "81%", side: "left", inset: "2%", size: 250, turn: 6, desktop: true },
  { kind: "slate", top: "85%", side: "right", inset: "1%", size: 290, turn: -10, brass: true },
  { kind: "tape", top: "89%", side: "left", inset: "-2%", size: 320, turn: -8 },
  { kind: "card", top: "93%", side: "right", inset: "4%", size: 190, turn: 14, desktop: true },
  { kind: "lens", top: "96%", side: "left", inset: "-6%", size: 320, turn: 12, desktop: true },
];

export const Backdrop = () => (
  <div aria-hidden="true" className="backdrop-layer pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    {spots.map((s, i) => (
      <svg
        key={i}
        viewBox={gear[s.kind].box}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("backdrop-gear absolute h-auto", s.brass ? "text-brass opacity-[0.16]" : "text-paper opacity-[0.11]", s.desktop && "hidden md:block")}
        style={{ top: s.top, [s.side]: s.inset, width: `clamp(${Math.round(s.size * 0.55)}px, ${(s.size / 14.4).toFixed(1)}vw, ${s.size}px)`, rotate: `${s.turn}deg` }}
      >
        {gear[s.kind].draw}
      </svg>
    ))}
  </div>
);
