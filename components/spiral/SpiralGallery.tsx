"use client";

import { Icon, Label, Poster } from "@/components/ui";
import { setWorkParams } from "@/components/work/work-url";
import { cn } from "@/lib/cn";
import type { Aspect } from "@/lib/types";
import { useSpiral } from "./use-spiral";

export type SpiralFrame = { id: string; title: string; label: string; seed: number; aspect: Aspect; poster: { w640: string; w1280: string; alt: string } | null };

const round = "grid size-12 shrink-0 place-content-center border border-ink-line text-paper transition-colors duration-200 hover:border-brass hover:text-brass";

export const SpiralGallery = ({ frames }: { frames: SpiralFrame[] }) => {
  const { stage, cards, front, near, step, bring, wasDragged, handlers } = useSpiral(frames.length);
  const current = frames[front];
  const open = (id: string) => setWorkParams({ p: id }, "push");

  const pick = (i: number) => {
    if (wasDragged()) return;
    if (i === front) open(frames[i].id);
    else bring(i);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  };

  return (
    <div role="group" aria-label="Spin through the work. Left and right arrow keys move one video." onKeyDown={onKeyDown}>
      <div
        ref={stage}
        aria-hidden="true"
        data-cursor="drag"
        {...handlers}
        className="relative h-[480px] cursor-grab touch-pan-y select-none overflow-hidden [mask-image:linear-gradient(transparent,black_14%,black_86%,transparent)] [perspective:1400px] md:h-[540px]"
      >
        <div className="absolute left-1/2 top-1/2 size-0 [transform-style:preserve-3d]">
          {frames.map((f, i) => (
            <div
              key={f.id}
              ref={(el) => {
                cards.current[i] = el;
              }}
              onClick={() => pick(i)}
              className={cn(
                "absolute border border-paper/20 bg-ink p-1.5 opacity-0 will-change-transform",
                f.aspect === "9:16" ? "w-[130px] md:w-[176px]" : "w-[230px] md:w-[340px]",
              )}
            >
              <Poster seed={f.seed} aspect={f.aspect} src={near ? f.poster : null} eager sizes={f.aspect === "9:16" ? "(min-width: 768px) 176px, 130px" : "(min-width: 768px) 340px, 230px"} className="pointer-events-none" />
              <span className={cn("pointer-events-none absolute -inset-px border border-brass transition-opacity duration-200", i === front ? "opacity-100" : "opacity-0")} />
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto flex max-w-xl items-center justify-between gap-4 px-(--gutter)">
        <button type="button" aria-label="Previous video" onClick={() => step(-1)} className={round}>
          <Icon name="prev" className="size-4" />
        </button>
        <button type="button" onClick={() => open(current.id)} className="group grid min-h-12 min-w-0 justify-items-center gap-1 text-center">
          <span className="font-display text-[1.5rem] font-extrabold uppercase leading-none transition-colors duration-200 group-hover:text-brass md:text-[2rem]" aria-live="polite">
            <span className="sr-only">Watch </span>
            {current.label}
            <span className="sr-only">, {current.title}</span>
          </span>
          <Label>Click to play</Label>
        </button>
        <button type="button" aria-label="Next video" onClick={() => step(1)} className={round}>
          <Icon name="next" className="size-4" />
        </button>
      </div>
    </div>
  );
};
