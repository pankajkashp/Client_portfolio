"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { connection, prefersReducedMotion } from "@/lib/env";
import { getLenis } from "@/lib/lenis";
import { framesToTimecode } from "@/lib/timecode";
import { canAutoPreview, videoController } from "@/lib/video-controller";
import { placeShots, shotAt } from "./clips";
import { Monitor, type Film } from "./Monitor";
import { Tracks } from "./Tracks";
import { useFilm } from "./use-film";

const IDLE_MS = 700;
const clamp = (v: number) => Math.min(Math.max(v, 0), 1);

export const TimelineDesk = ({ film }: { film: Film }) => {
  const { placed, seconds, width } = useMemo(() => placeShots(film.shots), [film.shots]);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const progress = useRef(0);
  const held = useRef(false);
  const drag = useRef<{ x: number; p: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const [index, setIndex] = useState(0);
  const { video, playing, shown, load, scrub, play, pause, bind } = useFilm("timeline-desk", film.mp4);

  const draw = useCallback(() => {
    const el = content.current;
    if (!el) return;
    const view = el.parentElement?.clientWidth ?? 0;
    const t = progress.current * seconds;
    el.style.transform = `translate3d(${view * 0.38 - progress.current * width}px,0,0)`;
    const i = shotAt(film.shots, t);
    setIndex((prev) => (prev === i ? prev : i));
    if (tc.current) tc.current.textContent = framesToTimecode(Math.round(t * 24));
  }, [film.shots, seconds, width]);

  const place = useCallback(
    (p: number) => {
      progress.current = clamp(p);
      draw();
      scrub(Math.min(progress.current * seconds, seconds - 0.05));
    },
    [draw, scrub, seconds],
  );

  const pinned = useCallback(() => {
    const r = wrap.current?.getBoundingClientRect();
    return Boolean(r && r.height > window.innerHeight && r.top <= 0 && r.bottom >= window.innerHeight);
  }, []);

  const scrollTo = useCallback((p: number, smooth: boolean) => {
    const w = wrap.current;
    if (!w) return;
    const y = w.getBoundingClientRect().top + window.scrollY + clamp(p) * (w.offsetHeight - window.innerHeight);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, smooth ? { duration: 0.7 } : { immediate: true });
    else window.scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
  }, []);

  const settle = useCallback(() => {
    if (pause() && pinned()) scrollTo(progress.current, false);
  }, [pause, pinned, scrollTo]);

  useEffect(() => {
    const w = wrap.current;
    const s = stage.current;
    if (!w || !s) return;
    const still = prefersReducedMotion();
    const auto = canAutoPreview({ reducedMotion: still, connection: connection() });
    let raf = 0;
    let idle = 0;
    const read = () => {
      raf = 0;
      if (w.offsetParent === null || still) return draw();
      const r = w.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      place(total > 0 ? -r.top / total : 0);
    };
    const wake = () => {
      if (pinned() && !held.current && !drag.current && progress.current < 0.98 && videoController.activeId() === null && !document.querySelector("dialog[open]")) play();
    };
    const onScroll = () => {
      window.clearTimeout(idle);
      if (auto) idle = window.setTimeout(wake, IDLE_MS);
      pause();
      if (!raf) raf = requestAnimationFrame(read);
    };
    const near = new IntersectionObserver(([e]) => e.isIntersecting && auto && load(), { rootMargin: "60% 0px" });
    read();
    near.observe(s);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", draw);
    window.addEventListener("wheel", settle, { passive: true, capture: true });
    window.addEventListener("touchstart", settle, { passive: true, capture: true });
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      near.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", draw);
      window.removeEventListener("wheel", settle, { capture: true });
      window.removeEventListener("touchstart", settle, { capture: true });
    };
  }, [draw, load, pause, pinned, place, play, settle]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const follow = () => {
      const v = video.current;
      if (!v || v.paused) return;
      progress.current = clamp(v.currentTime / seconds);
      draw();
      raf = requestAnimationFrame(follow);
    };
    raf = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(raf);
  }, [draw, playing, seconds, video]);

  const go = (p: number, smooth: boolean) => {
    pause();
    if (prefersReducedMotion()) place(p);
    else scrollTo(p, smooth);
  };

  const pick = (i: number) => {
    if (dragged.current) return;
    const next = placed[Math.min(Math.max(i, 0), placed.length - 1)];
    go((next.at + 0.05) / seconds, true);
  };

  const toggle = () => {
    if (playing) {
      held.current = true;
      settle();
      return;
    }
    held.current = false;
    if (progress.current > 0.98) place(0);
    play();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      pick(index + (e.key === "ArrowRight" ? 1 : -1));
    } else if (e.key === " " && e.target === e.currentTarget) {
      e.preventDefault();
      toggle();
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    settle();
    dragged.current = false;
    drag.current = { x: e.clientX, p: progress.current, moved: false };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.moved) go(d.p - dx / width, false);
  };

  const endDrag = () => {
    drag.current = null;
    window.setTimeout(() => {
      dragged.current = false;
    }, 0);
  };

  return (
    <div ref={wrap} className="relative hidden min-w-0 md:block md:h-[220svh] motion-reduce:md:h-auto">
      <div
        ref={stage}
        role="group"
        tabIndex={0}
        aria-label="Edit timeline of one film. Arrow keys step shots, Space plays or pauses."
        onKeyDown={onKeyDown}
        className="sticky top-0 flex h-svh flex-col justify-center gap-5 pb-4 pt-20 motion-reduce:static motion-reduce:h-auto"
      >
        <Monitor
          className="mx-auto w-full max-w-[min(960px,calc((100svh-390px)*16/9))]"
          film={film}
          index={index}
          playing={playing}
          shown={shown}
          videoRef={video}
          bind={bind}
          tcRef={tc}
          onToggle={toggle}
          onStep={(dir) => pick(index + dir)}
        />
        <div
          data-cursor="drag"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="touch-pan-y select-none border border-ink-line bg-ink-raised/70"
        >
          <Tracks placed={placed} width={width} active={index} contentRef={content} onPick={pick} />
        </div>
      </div>
    </div>
  );
};
