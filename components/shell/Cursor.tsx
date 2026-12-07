"use client";

import { useEffect, useRef, useState } from "react";
import { useClientValue } from "@/lib/use-client-value";
import { hasFinePointer, prefersReducedMotion } from "@/lib/env";
import { cn } from "@/lib/cn";

type Mode = "default" | "play" | "open" | "drag" | "link" | "hidden";

const words: Partial<Record<Mode, string>> = { play: "PLAY", open: "OPEN", drag: "DRAG" };

const modeFor = (target: EventTarget | null): Mode => {
  if (!(target instanceof Element)) return "default";
  if (target.closest("input, textarea, select, [contenteditable='true']")) return "hidden";
  const flagged = target.closest<HTMLElement>("[data-cursor]");
  if (flagged) return (flagged.dataset.cursor as Mode) ?? "default";
  if (target.closest("a, button, [role='button'], [role='tab']")) return "link";
  return "default";
};

export const Cursor = () => {
  const enabled = useClientValue(() => hasFinePointer() && !prefersReducedMotion(), false);
  const [mode, setMode] = useState<Mode>("default");
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = now - last;
      last = now;
      const k = 1 - Math.exp(-dt / 80);
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      if (el.current) el.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const over = (e: PointerEvent) => setMode(modeFor(e.target));
    const leave = () => setMode("hidden");
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;
  const big = mode in words;
  const size = big ? 56 : mode === "link" ? 16 : 24;

  return (
    <div ref={el} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90]">
      <div
        className={cn("relative -translate-x-1/2 -translate-y-1/2 transition-[width,height,opacity] duration-200 ease-out", mode === "hidden" && "opacity-0")}
        style={{ width: size, height: size }}
      >
        {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
          <span key={c} className={cn("absolute size-1.5", c, big ? "border-brass" : "border-paper")} />
        ))}
        {big ? (
          <span className="absolute inset-0 grid place-content-center gap-1 justify-items-center">
            <span className="size-1.5 animate-[rec-blink_1s_steps(1)_infinite] rounded-full bg-rec" />
            <span className="font-mono text-[9px] tracking-[0.14em] text-paper">{words[mode]}</span>
          </span>
        ) : null}
      </div>
    </div>
  );
};
