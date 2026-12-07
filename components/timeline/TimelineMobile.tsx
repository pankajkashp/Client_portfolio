"use client";

import { useEffect, useRef, useState } from "react";
import { Label, Poster } from "@/components/ui";
import { cn } from "@/lib/cn";
import { framesToTimecode } from "@/lib/timecode";
import type { TimelineClip } from "./clips";
import { Monitor } from "./Monitor";
import { useMonitorState } from "./use-monitor-state";

export const TimelineMobile = ({ clips }: { clips: TimelineClip[] }) => {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { active, inView, observe, toggle, play, onStolen } = useMonitorState();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => observe(e.isIntersecting), {
      rootMargin: "-30% 0px -30% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [observe]);

  const select = (i: number) => {
    setIndex(Math.min(Math.max(i, 0), clips.length - 1));
    play();
  };

  const clip = clips[index];

  return (
    <div ref={root} className="grid gap-6 md:hidden">
      <div className="sticky top-16 z-10 -mx-(--gutter) bg-ink/95 px-(--gutter) pb-4 pt-2">
        <Monitor
          clip={clip}
          index={index}
          count={clips.length}
          videoId="timeline-mobile"
          playing={active}
          live={inView}
          timecode={framesToTimecode(clip.durationSec * 24)}
          onToggle={toggle}
          onStep={(dir) => select(index + dir)}
          onStolen={onStolen}
        />
      </div>
      <ol aria-label="Clips" className="grid border-t border-ink-line">
        {clips.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              aria-current={i === index ? "true" : undefined}
              onClick={() => select(i)}
              className={cn("grid w-full grid-cols-[3px_72px_1fr_auto] items-center gap-3 border-b border-ink-line py-3 pr-2 text-left", i === index && "bg-ink-raised")}
            >
              <span className={cn("h-full", i === index ? "bg-rec" : "bg-transparent")} />
              <Poster seed={c.seed} aspect="16:9" src={c.poster} sizes="72px" />
              <span className="grid min-w-0 gap-1">
                <span className="truncate font-display text-[1.125rem] font-bold uppercase leading-none">{c.title}</span>
                <Label>
                  {i % 2 === 0 ? "V1" : "V2"} · {c.category}
                </Label>
              </span>
              <span className="font-mono text-[11px] tabular-nums text-paper-dim">{framesToTimecode(c.durationSec * 24)}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};
