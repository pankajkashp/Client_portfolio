import { cn } from "@/lib/cn";
import type { DoorKind } from "./door-looks";

const rivets = "bg-[radial-gradient(circle,rgba(233,226,211,0.45)_1.2px,transparent_1.8px)] bg-[length:10px_10px]";
const tufts = "bg-[radial-gradient(circle,rgba(200,150,62,0.55)_1.4px,rgba(12,11,10,0.35)_2.4px,transparent_3.6px)] bg-[length:14px_14px]";

const Glass = ({ className }: { className?: string }) => (
  <span className={cn("absolute overflow-hidden bg-[linear-gradient(160deg,rgba(233,226,211,0.16),rgba(12,11,10,0.85)_55%)]", className)}>
    <span className="absolute -left-1/4 top-0 h-full w-1/3 rotate-12 bg-paper/10" />
  </span>
);

const Cinema = () => (
  <>
    <span className={cn("absolute inset-x-[10%] bottom-[16%] top-[42%] border border-ink/50 shadow-[inset_0_0_14px_rgba(12,11,10,0.6)]", tufts)} />
    <span className="absolute left-1/2 top-[12%] aspect-square w-[50%] -translate-x-1/2 rounded-full border-[5px] border-brass shadow-[0_0_0_2px_rgba(12,11,10,0.6),inset_0_0_10px_rgba(12,11,10,0.9)]">
      <Glass className="inset-0 rounded-full" />
    </span>
    <span className="absolute inset-x-0 bottom-0 h-[9%] border-t border-brass/60 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brass)_75%,var(--ink)),color-mix(in_srgb,var(--brass)_45%,var(--ink)))]" />
    <span className="absolute right-[9%] top-[50%] h-[14%] w-[7%] rounded-full bg-[linear-gradient(90deg,var(--brass-deep),var(--brass),var(--brass-deep))] shadow-[0_2px_6px_rgba(12,11,10,0.7)]" />
  </>
);

const Lab = () => (
  <>
    {[8, 37, 70].map((top) => (
      <span key={top} className={cn("absolute inset-x-[6%] h-[3.5%] border-y border-ink/50", rivets)} style={{ top: `${top}%` }} />
    ))}
    <span className="absolute left-1/2 top-[14%] h-[18%] w-[44%] -translate-x-1/2 border-[3px] border-[color-mix(in_srgb,var(--steel)_60%,var(--ink))]">
      <Glass className="inset-0" />
      <span className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(138,133,124,0.35)_0_1px,transparent_1px_7px),repeating-linear-gradient(90deg,rgba(138,133,124,0.35)_0_1px,transparent_1px_7px)]" />
    </span>
    <span className="absolute inset-x-[8%] top-[52%] h-[3%] rounded-full bg-[linear-gradient(180deg,var(--paper),var(--steel))] opacity-80 shadow-[0_3px_6px_rgba(12,11,10,0.7)]" />
    <span className="absolute left-[8%] top-[52%] h-[6%] w-[5%] -translate-y-1/4 bg-steel" />
    <span className="absolute right-[8%] top-[52%] h-[6%] w-[5%] -translate-y-1/4 bg-steel" />
    <span className="absolute bottom-[8%] left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.2em] text-paper/55">STUDIO · 02</span>
  </>
);

const Deco = () => (
  <>
    <span className="absolute inset-x-[8%] top-[3%] h-[20%] overflow-hidden rounded-t-full border-[3px] border-brass bg-ink">
      <span className="absolute inset-0 bg-[repeating-conic-gradient(from_-90deg_at_50%_100%,rgba(200,150,62,0.85)_0deg_1.5deg,transparent_1.5deg_15deg)]" />
      <span className="absolute bottom-0 left-1/2 aspect-square w-[22%] -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-brass bg-ink" />
    </span>
    {[27, 61].map((top) => (
      <span key={top} className="absolute inset-x-[14%] h-[30%] border border-ink/35 shadow-[inset_0_0_0_4px_rgba(12,11,10,0.06),inset_0_0_0_5px_rgba(12,11,10,0.25)]" style={{ top: `${top}%` }} />
    ))}
    <span className="absolute right-[8%] top-[55%] aspect-square w-[11%] rounded-full bg-[radial-gradient(circle_at_35%_35%,var(--paper),var(--brass)_40%,var(--brass-deep))] shadow-[0_2px_5px_rgba(12,11,10,0.6)]" />
    <span className="absolute inset-x-0 bottom-0 h-[5%] bg-ink/25" />
  </>
);

const Lacquer = () => (
  <>
    <span className="absolute inset-[6%] border border-brass/70" />
    <span className="absolute inset-[8%] border border-brass/25" />
    <span className="absolute inset-y-[8%] left-1/2 w-px -translate-x-1/2 bg-brass/40" />
    {[38, 46, 54].map((top) => (
      <span key={top} className="absolute left-1/2 aspect-square w-[34%] -translate-x-1/2 rotate-45 border-b border-r border-brass/80" style={{ top: `${top}%` }} />
    ))}
    <span className="absolute right-[12%] top-[46%] h-[16%] w-[4%] bg-[linear-gradient(90deg,var(--brass-deep),var(--paper),var(--brass))]" />
  </>
);

const Theatre = () => (
  <>
    <span className="absolute inset-[7%] grid grid-cols-2 grid-rows-3 gap-[6%]">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="border border-ink/40 shadow-[inset_2px_2px_0_rgba(233,226,211,0.08),inset_-3px_-3px_0_rgba(12,11,10,0.35),inset_0_0_0_6px_rgba(12,11,10,0.12)]" />
      ))}
    </span>
    <span className="absolute right-[6%] top-[49%] h-[3%] w-[22%] rounded-full bg-[linear-gradient(180deg,var(--paper),var(--brass)_40%,var(--brass-deep))] shadow-[0_2px_5px_rgba(12,11,10,0.7)]" />
    <span className="absolute right-[10%] top-[47%] aspect-square w-[8%] rounded-full bg-brass" />
  </>
);

const details: Record<DoorKind, () => React.ReactElement> = { cinema: Cinema, lab: Lab, deco: Deco, lacquer: Lacquer, theatre: Theatre };

export const DoorDetail = ({ kind }: { kind: DoorKind }) => {
  const Detail = details[kind];
  return <Detail />;
};

export const Bulbs = ({ lit }: { lit: boolean }) => (
  <span className="absolute -top-[5%] inset-x-[-6%] flex h-[4%] items-center justify-between border border-brass/50 bg-ink px-[6%]">
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <span key={i} className={cn("aspect-square w-[7%] rounded-full", lit ? "bg-paper shadow-[0_0_8px_2px_rgba(200,150,62,0.8)]" : "bg-paper/25")} />
    ))}
  </span>
);

export const Lamp = ({ lit, rec }: { lit: boolean; rec?: boolean }) => (
  <span className="absolute -top-[7%] left-1/2 flex -translate-x-1/2 flex-col items-center">
    <span className={cn("h-[14px] w-[44px] rounded-t-full border border-b-0 border-brass/70", rec ? (lit ? "bg-rec shadow-[0_6px_24px_6px_rgba(229,55,45,0.45)]" : "bg-[color-mix(in_srgb,var(--rec)_45%,var(--ink))]") : lit ? "bg-paper shadow-[0_6px_30px_8px_rgba(200,150,62,0.55)]" : "bg-[color-mix(in_srgb,var(--paper)_15%,var(--ink))]")} />
    <span className="h-[3px] w-[56px] bg-brass" />
  </span>
);
