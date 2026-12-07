import Image from "next/image";
import { Grain, TimecodeClock } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { HeroPhoto } from "@/lib/types";

const Corner = ({ className }: { className: string }) => <span className={cn("absolute size-7 border-paper/80", className)} />;

export const Viewfinder = ({ photo, className }: { photo: HeroPhoto; className?: string }) => (
  <figure className={cn("relative overflow-hidden border border-ink-line bg-ink-raised", className)}>
    {photo.src ? (
      <Image
        src={photo.src}
        alt={photo.alt.replace(/^PLACEHOLDER:\s*/, "")}
        fill
        priority
        sizes="(max-width: 767px) 100vw, 40vw"
        className="vf-kenburns object-cover object-[50%_30%]"
      />
    ) : null}
    <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_40%,transparent_45%,rgba(12,11,10,0.75)_100%)]" />
    <Grain opacity={0.1} />
    <div aria-hidden="true" className="absolute inset-0">
      <span className="absolute inset-y-0 left-1/3 w-px bg-paper/10" />
      <span className="absolute inset-y-0 left-2/3 w-px bg-paper/10" />
      <span className="absolute inset-x-0 top-1/3 h-px bg-paper/10" />
      <span className="absolute inset-x-0 top-2/3 h-px bg-paper/10" />
      <span className="vf-scan absolute inset-x-0 h-24 bg-linear-to-b from-transparent via-paper/[0.06] to-transparent" />
      <span className="vf-focus absolute left-[38%] top-[22%] size-[24%] border border-brass" />
      <Corner className="left-4 top-4 border-l-2 border-t-2" />
      <Corner className="right-4 top-4 border-r-2 border-t-2" />
      <Corner className="bottom-4 left-4 border-b-2 border-l-2" />
      <Corner className="bottom-4 right-4 border-b-2 border-r-2" />
      <div className="absolute inset-x-6 top-6 flex items-center justify-between font-mono text-label uppercase text-paper">
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 animate-[rec-blink_1s_steps(1)_infinite] rounded-full bg-rec" />
          Rec
        </span>
        <TimecodeClock className="text-label text-paper" />
        <span className="text-paper-dim">4K · 24p</span>
      </div>
      <div className="absolute inset-x-6 bottom-6 flex items-end justify-between font-mono text-label uppercase text-paper-dim">
        <span className="grid gap-1">
          <span className="text-brass">Cam A</span>
          <span>ISO 800 · f/2.8 · 1/50</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="flex h-3 w-7 gap-px border border-paper/70 p-px">
            <span className="flex-1 bg-paper/80" />
            <span className="flex-1 bg-paper/80" />
            <span className="vf-batt flex-1 bg-paper/80" />
          </span>
          <span className="h-1.5 w-0.5 bg-paper/70" />
        </span>
      </div>
      <div className="absolute right-6 top-1/2 grid -translate-y-1/2 gap-1">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className={cn("vf-meter h-1 w-3", i < 2 ? "bg-rec" : i < 4 ? "bg-brass" : "bg-paper/60")} style={{ animationDelay: `${i * 90}ms` }} />
        ))}
      </div>
    </div>
  </figure>
);
