import type { ReactNode } from "react";
import { Poster } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Aspect } from "@/lib/types";
import { Bulbs, DoorDetail, Lamp } from "./DoorDetail";
import { doorLook } from "./door-looks";

type DoorStandInProps = {
  index: number;
  number: string;
  title: string;
  open?: boolean;
  near?: boolean;
  seed: number;
  aspect: Aspect;
  poster?: { w640: string; w1280: string; alt: string } | null;
  inside?: ReactNode;
  className?: string;
};

export const DoorStandIn = ({ index, number, title, open = false, near = false, seed, aspect, poster = null, inside, className }: DoorStandInProps) => {
  const look = doorLook(index);
  const lit = open || near;
  return (
    <div className={cn("relative aspect-[5/11] [perspective:1200px]", className)} data-door={look.kind}>
      {look.kind === "theatre" ? <Bulbs lit={lit} /> : <Lamp lit={lit} rec={look.kind === "lab"} />}
      <div
        className={cn("absolute inset-0 border-[7px] bg-ink shadow-[0_30px_60px_-20px_rgba(12,11,10,0.9)] transition-shadow duration-500", lit && "shadow-[0_0_50px_0_rgba(200,150,62,0.3),0_30px_60px_-20px_rgba(12,11,10,0.9)]")}
        style={{ borderColor: look.frame }}
      >
        <span className="pointer-events-none absolute -inset-[7px] border border-paper/10" />
        <div className="absolute inset-0 overflow-hidden">
          <Poster seed={seed} aspect={aspect} src={poster} sizes="320px" className="!absolute inset-0 !aspect-auto size-full" />
          {inside}
          <span className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_100%,rgba(200,150,62,0.35),transparent_70%)]" />
        </div>
        <div
          className={cn(
            "absolute inset-0 origin-left shadow-[inset_0_0_0_1px_rgba(12,11,10,0.6),inset_0_0_24px_rgba(12,11,10,0.45)] transition-transform duration-[900ms] ease-in-out [transform-style:preserve-3d]",
            open ? "[transform:rotateY(-72deg)] motion-reduce:opacity-0" : near ? "[transform:rotateY(-9deg)]" : "",
            "motion-reduce:!transform-none motion-reduce:transition-opacity",
          )}
          style={{ background: look.leaf }}
        >
          <DoorDetail kind={look.kind} />
          <span
            className={cn(
              "absolute left-1/2 -translate-x-1/2 border px-2 py-0.5 font-mono text-[11px] tracking-[0.14em]",
              look.ink ? "border-ink/60 bg-paper/40 text-ink" : "border-brass/70 bg-ink/40 text-brass",
              look.kind === "deco" ? "top-[24.5%]" : look.kind === "cinema" ? "top-[3%]" : "top-[1.5%]",
            )}
          >
            {number}
          </span>
        </div>
      </div>
      {title ? <span className="absolute -bottom-10 left-0 right-0 text-center font-display text-[1.125rem] font-bold uppercase leading-none text-paper">{title}</span> : null}
    </div>
  );
};
