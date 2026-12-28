"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/env";

const STEP = 36;
const DRAG_PX = 210;
const HOVER_PX = 340;
const SETTLE_MS = 220;
const ENTRY_TURNS = 6;

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const mod = (v: number, n: number) => ((v % n) + n) % n;

export const useSpiral = (count: number) => {
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const wide = useRef(0);
  const pos = useRef(0);
  const goal = useRef(0);
  const raf = useRef(0);
  const last = useRef(0);
  const drag = useRef<{ x: number; from: number; lastX: number; at: number; speed: number; moved: boolean } | null>(null);
  const hoverX = useRef<number | null>(null);
  const settle = useRef(0);
  const dragged = useRef(false);
  const [front, setFront] = useState(0);
  const [near, setNear] = useState(false);

  const place = useCallback(() => {
    const width = wide.current;
    if (!width) return;
    const small = width < 768;
    const radius = small ? width * 0.52 : Math.min(width * 0.44, 640);
    const rise = small ? 26 : 32;
    cards.current.forEach((el, i) => {
      if (!el) return;
      const u = mod(i - pos.current + count / 2, count) - count / 2;
      const angle = u * STEP;
      const rad = (angle * Math.PI) / 180;
      const depth = Math.cos(rad);
      const turn = depth < 0 ? angle + 180 : angle;
      el.style.transform = `translate(-50%, -50%) translate3d(${(Math.sin(rad) * radius).toFixed(1)}px, ${(u * rise).toFixed(1)}px, ${((depth - 1) * radius).toFixed(1)}px) rotateY(${turn.toFixed(2)}deg)`;
      el.style.opacity = ((0.22 + 0.78 * clamp((depth + 0.35) / 1.2)) * clamp((count / 2 - Math.abs(u)) / 1.5)).toFixed(3);
    });
    const next = mod(Math.round(pos.current), count);
    setFront((prev) => (prev === next ? prev : next));
  }, [count]);

  const run = useCallback(() => {
    if (raf.current) return;
    if (prefersReducedMotion()) {
      pos.current = goal.current;
      place();
      return;
    }
    last.current = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last.current, 64);
      last.current = now;
      const gap = goal.current - pos.current;
      const done = Math.abs(gap) < 0.002;
      pos.current = done ? goal.current : pos.current + gap * (1 - Math.exp(-dt / 170));
      place();
      raf.current = done ? 0 : requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [place]);

  const step = useCallback(
    (by: number) => {
      goal.current = Math.round(goal.current) + by;
      run();
    },
    [run],
  );

  const bring = useCallback(
    (i: number) => {
      const at = Math.round(goal.current);
      step(mod(i - at + Math.floor(count / 2), count) - Math.floor(count / 2));
    },
    [count, step],
  );

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    wide.current = el.clientWidth;
    if (!prefersReducedMotion()) pos.current = goal.current - ENTRY_TURNS;
    goal.current = Math.round(goal.current);
    place();
    const load = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        load.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    const enter = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        run();
        enter.disconnect();
      },
      { threshold: 0.35 },
    );
    const size = new ResizeObserver(() => {
      wide.current = el.clientWidth;
      place();
    });
    load.observe(el);
    enter.observe(el);
    size.observe(el);
    return () => {
      load.disconnect();
      enter.disconnect();
      size.disconnect();
      window.clearTimeout(settle.current);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [place, run]);

  const snap = () => {
    goal.current = Math.round(goal.current);
    run();
  };

  const follow = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const from = hoverX.current;
    hoverX.current = e.clientX;
    if (from === null) return;
    goal.current -= (e.clientX - from) / HOVER_PX;
    run();
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(snap, SETTLE_MS);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    window.clearTimeout(settle.current);
    hoverX.current = null;
    dragged.current = false;
    drag.current = { x: e.clientX, from: goal.current, lastX: e.clientX, at: e.timeStamp, speed: 0, moved: false };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (drag.current && e.pointerType === "mouse" && e.buttons === 0) onPointerEnd();
    const d = drag.current;
    if (!d) {
      follow(e);
      return;
    }
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    d.speed = (e.clientX - d.lastX) / Math.max(e.timeStamp - d.at, 1);
    d.lastX = e.clientX;
    d.at = e.timeStamp;
    goal.current = d.from - dx / DRAG_PX;
    run();
  };

  const onPointerEnd = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (!d.moved) {
      snap();
      return;
    }
    goal.current = Math.round(goal.current - Math.max(-3, Math.min(3, d.speed * 1.2)));
    run();
  };

  const onPointerLeave = () => {
    hoverX.current = null;
  };

  return {
    stage,
    cards,
    front,
    near,
    step,
    bring,
    wasDragged: () => dragged.current,
    handlers: { onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd, onPointerLeave },
  };
};
