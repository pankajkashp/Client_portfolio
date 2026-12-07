import { Poster } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Aspect } from "@/lib/types";

type DoorStandInProps = { number: string; title: string; open?: boolean; near?: boolean; seed: number; aspect: Aspect; className?: string };

export const DoorStandIn = ({ number, title, open = false, near = false, seed, aspect, className }: DoorStandInProps) => (
  <div className={cn("relative aspect-[5/11] [perspective:1200px]", className)}>
    <div
      className={cn(
        "absolute inset-0 border-[6px] bg-ink transition-shadow",
        open || near ? "border-brass/80 shadow-[0_0_40px_0_rgba(200,150,62,0.35),inset_0_0_30px_rgba(200,150,62,0.25)]" : "border-[color-mix(in_srgb,var(--brass)_16%,var(--ink))]",
      )}
    >
      <div className="absolute inset-0 overflow-hidden">
        <Poster seed={seed} aspect={aspect} className="!absolute inset-0 !aspect-auto size-full" />
        <span className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_100%,rgba(200,150,62,0.35),transparent_70%)]" />
      </div>
      <div
        className={cn(
          "absolute inset-0 origin-left border border-[color-mix(in_srgb,var(--brass)_24%,var(--ink))] bg-[linear-gradient(90deg,color-mix(in_srgb,var(--brass)_10%,var(--ink)),color-mix(in_srgb,var(--brass)_17%,var(--ink))_40%,color-mix(in_srgb,var(--brass)_8%,var(--ink)))] shadow-[inset_0_0_0_10px_rgba(12,11,10,0.35)] transition-transform duration-[900ms] ease-in-out",
          open ? "[transform:rotateY(-72deg)]" : near ? "[transform:rotateY(-8deg)]" : "",
        )}
      >
        <span className="absolute inset-x-[14%] top-[8%] h-[38%] border border-paper/8" />
        <span className="absolute inset-x-[14%] bottom-[8%] h-[38%] border border-paper/8" />
        <span className="absolute right-[10%] top-1/2 h-[8%] w-1.5 -translate-y-1/2 rounded-full bg-brass shadow-[0_0_8px_rgba(200,150,62,0.6)]" />
        <span className="absolute left-1/2 top-[3%] -translate-x-1/2 border border-brass/70 px-2 py-0.5 font-mono text-[11px] tracking-[0.14em] text-brass">{number}</span>
      </div>
    </div>
    <p className="absolute -bottom-10 left-0 right-0 text-center font-display text-[1.125rem] font-bold uppercase leading-none text-paper">{title}</p>
  </div>
);
