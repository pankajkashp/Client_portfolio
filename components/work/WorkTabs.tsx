"use client";

import { Icon, Poster } from "@/components/ui";
import { cn } from "@/lib/cn";
import { categoryLabels } from "@/lib/content";
import { posterFor } from "@/lib/media";
import type { Category, Project } from "@/lib/types";

export type Format = "short" | "long";

export const formatOf = (p: Project): Format => (p.aspect === "16:9" ? "long" : "short");

const covers: Partial<Record<Category, string>> = { microdrama: "microdrama-4" };

const formatLabels: Record<Format, string> = { short: "Short form", long: "Long form" };

export const CategoryTabs = ({ used, projects, active, eager = false, onPick }: { used: Category[]; projects: Project[]; active: Category; eager?: boolean; onPick: (c: Category) => void }) => (
  <div role="group" aria-label="Pick a work type" className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
    {used.map((c, i) => {
      const items = projects.filter((p) => p.category === c);
      const face = items.find((p) => p.id === covers[c]) ?? items[0];
      const on = c === active;
      return (
        <button
          key={c}
          type="button"
          aria-pressed={on}
          onClick={() => onPick(c)}
          className={cn(
            "group relative flex flex-col overflow-hidden border text-left max-md:first:col-span-2 transition-[border-color,translate] duration-200 ease-out hover:-translate-y-1 active:translate-y-0 motion-reduce:transform-none",
            on ? "border-brass" : "border-paper/30 hover:border-brass",
          )}
        >
          <span aria-hidden="true" className="relative block h-20 w-full overflow-hidden md:h-36">
            <span className={cn("absolute inset-0 transition-[opacity,scale] duration-500 ease-out group-hover:scale-105 group-hover:opacity-100 motion-reduce:transition-none", on ? "opacity-100" : "opacity-75")}>
              <Poster seed={face.order} aspect="16:9" src={posterFor(face)} eager={eager} sizes={`(min-width: 1440px) 440px, (min-width: 768px) 32vw, ${i ? "50vw" : "100vw"}`} className={cn("!aspect-auto size-full", covers[c] && "[&_img]:object-[50%_18%]")} />
            </span>
            <span className={cn("absolute right-2 top-2 px-2 py-1 font-mono text-label", on ? "bg-brass text-ink" : "bg-ink/80 text-paper")}>
              {items.length} {items.length === 1 ? "video" : "videos"}
            </span>
          </span>
          <span className={cn("flex min-h-14 w-full items-center justify-between gap-2 px-3 py-2 transition-colors duration-200 md:min-h-18 md:px-5", on ? "bg-brass text-ink" : "bg-ink-raised text-paper group-hover:bg-paper group-hover:text-ink")}>
            <span className="font-display text-[1.25rem] font-extrabold uppercase leading-none md:text-[clamp(1.5rem,2.3vw,2.125rem)]">{categoryLabels[c]}</span>
            <Icon name="arrow" className={cn("size-5 transition-[rotate] duration-200 md:size-6", on && "rotate-90")} />
          </span>
        </button>
      );
    })}
  </div>
);

export const FormatTabs = ({ counts, active, onPick }: { counts: Record<Format, number>; active: Format; onPick: (f: Format) => void }) => (
  <div role="group" aria-label="Pick a length" className="grid grid-cols-2 gap-2 md:flex md:gap-3">
    {(["short", "long"] as const).map((f) => {
      const on = f === active;
      return (
        <button
          key={f}
          type="button"
          aria-pressed={on}
          onClick={() => onPick(f)}
          className={cn("flex min-h-14 items-center justify-between gap-4 border-2 px-4 font-display text-[1.25rem] font-extrabold uppercase leading-none transition-colors duration-200 md:min-h-16 md:min-w-64 md:px-6 md:text-[1.75rem]", on ? "border-paper bg-paper text-ink" : "border-paper/40 text-paper hover:border-brass hover:text-brass")}
        >
          {formatLabels[f]}
          <span className="font-mono text-label font-medium tabular-nums">{counts[f]}</span>
        </button>
      );
    })}
  </div>
);
