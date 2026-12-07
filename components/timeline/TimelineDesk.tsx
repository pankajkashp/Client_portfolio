"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/env";
import { getLenis } from "@/lib/lenis";
import { framesToTimecode } from "@/lib/timecode";
import { centerOf, clipAt, placeClips, secondsAt, type TimelineClip } from "./clips";
import { Monitor } from "./Monitor";
import { Tracks } from "./Tracks";
import { useMonitorState } from "./use-monitor-state";

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);

export const TimelineDesk = ({ clips }: { clips: TimelineClip[] }) => {
  const { placed, width } = useMemo(() => placeClips(clips), [clips]);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const progress = useRef(0);
  const reduced = useRef(false);
  const drag = useRef<{ x: number; p: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const [index, setIndex] = useState(0);
  const { active, inView, observe, toggle, play, onStolen } = useMonitorState();

  const apply = useCallback(() => {
    const el = content.current;
    if (!el) return;
    const view = el.parentElement?.clientWidth ?? 0;
    const px = progress.current * width;
    el.style.transform = `translate3d(${view * 0.38 - px}px,0,0)`;
    const i = clipAt(placed, px);
    setIndex((prev) => (prev === i ? prev : i));
    if (tc.current) tc.current.textContent = framesToTimecode(Math.round(secondsAt(placed, px) * 24));
  }, [placed, width]);

  useEffect(() => {
    const w = wrap.current;
    const s = stage.current;
    if (!w || !s) return;
    reduced.current = prefersReducedMotion();
    let raf = 0;
    const read = () => {
      raf = 0;
      if (w.offsetParent === null) return;
      if (!reduced.current) {
        const r = w.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        progress.current = total > 0 ? clamp(-r.top / total) : 0;
      }
      apply();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const io = new IntersectionObserver(([e]) => observe(e.isIntersecting), { threshold: 0.5 });
    io.observe(s);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
    };
  }, [apply, observe]);

  const seek = useCallback(
    (p: number, smooth: boolean) => {
      const target = clamp(p);
      const w = wrap.current;
      if (reduced.current || !w) {
        progress.current = target;
        apply();
        return;
      }
      const y = w.getBoundingClientRect().top + window.scrollY + target * (w.offsetHeight - window.innerHeight);
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(y, smooth ? { duration: 0.9 } : { immediate: true });
      else window.scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
    },
    [apply],
  );

  const pick = useCallback(
    (i: number) => {
      if (dragged.current) return;
      const next = Math.min(Math.max(i, 0), placed.length - 1);
      seek(centerOf(placed[next], width), true);
      play();
    },
    [placed, seek, width, play],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      pick(index + (e.key === "ArrowRight" ? 1 : -1));
    } else if (e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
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
    if (d.moved) seek(d.p - dx / width, false);
  };

  const endDrag = () => {
    drag.current = null;
    window.setTimeout(() => {
      dragged.current = false;
    }, 0);
  };

  return (
    <div ref={wrap} className="relative hidden min-w-0 md:block md:h-[320svh] motion-reduce:md:h-auto">
      <div
        ref={stage}
        role="group"
        aria-label="Edit timeline. Arrow keys step clips, Space plays or pauses the preview."
        onKeyDown={onKeyDown}
        className="sticky top-0 flex h-svh flex-col justify-center gap-6 pb-6 pt-20 motion-reduce:static motion-reduce:h-auto"
      >
        <Monitor
          className="mx-auto w-full max-w-[min(880px,calc((100svh-430px)*16/9))]"
          clip={placed[index]}
          index={index}
          count={placed.length}
          videoId="timeline-desk"
          playing={active}
          live={inView}
          timecode={framesToTimecode(0)}
          tcRef={tc}
          onToggle={toggle}
          onStep={(dir) => pick(index + dir)}
          onStolen={onStolen}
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
