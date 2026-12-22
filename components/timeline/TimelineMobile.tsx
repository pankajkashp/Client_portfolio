"use client";

import { useEffect, useRef, useState } from "react";
import { connection, prefersReducedMotion } from "@/lib/env";
import { cn } from "@/lib/cn";
import { framesToTimecode } from "@/lib/timecode";
import { canAutoPreview, videoController } from "@/lib/video-controller";
import { shotAt } from "./clips";
import { Monitor, type Film } from "./Monitor";
import { useFilm } from "./use-film";

export const TimelineMobile = ({ film }: { film: Film }) => {
  const root = useRef<HTMLDivElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const held = useRef(false);
  const [index, setIndex] = useState(0);
  const { video, playing, shown, scrub, play, pause, bind } = useFilm("timeline-mobile", film.mp4);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return void pause();
        const auto = canAutoPreview({ reducedMotion: prefersReducedMotion(), connection: connection() });
        if (auto && !held.current && videoController.activeId() === null) play();
      },
      { rootMargin: "-30% 0px -30% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pause, play]);

  const onTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const t = e.currentTarget.currentTime;
    setIndex(shotAt(film.shots, t));
    if (tc.current) tc.current.textContent = framesToTimecode(Math.round(t * 24));
  };

  const select = (i: number) => {
    const next = Math.min(Math.max(i, 0), film.shots.length - 1);
    held.current = false;
    setIndex(next);
    scrub(film.shots[next].at + 0.05);
    play();
  };

  const toggle = () => {
    held.current = playing;
    if (playing) pause();
    else play();
  };

  return (
    <div ref={root} className="grid gap-5 md:hidden">
      <Monitor film={film} index={index} playing={playing} shown={shown} videoRef={video} bind={{ ...bind, onTimeUpdate, loop: true }} tcRef={tc} onToggle={toggle} onStep={(dir) => select(index + dir)} />
      <ol aria-label="Shots" className="-mx-(--gutter) flex gap-1 overflow-x-auto px-(--gutter) [scrollbar-width:none]">
        {film.shots.map((s, i) => (
          <li key={s.label} className="shrink-0">
            <button type="button" aria-current={i === index ? "true" : undefined} onClick={() => select(i)} className={cn("grid gap-2 border p-1.5 text-left", i === index ? "border-brass" : "border-ink-line")}>
              <span aria-hidden="true" className="block h-[60px] w-[107px] bg-cover bg-left" style={{ backgroundImage: `url(${s.strip})` }} />
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper">{s.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};
