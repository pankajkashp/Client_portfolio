"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { hasFinePointer, prefersReducedMotion } from "@/lib/env";
import { useClientValue } from "@/lib/use-client-value";

type Mode = "default" | "active" | "hidden";

const modeFor = (target: EventTarget | null): Mode => {
  if (!(target instanceof Element)) return "default";
  if (target.closest("input, textarea, select, [contenteditable='true'], [data-cursor='hidden']")) return "hidden";
  return target.closest("a, button, [role='button'], [role='tab'], [data-cursor]") ? "active" : "default";
};

export const Cursor = () => {
  const enabled = useClientValue(() => hasFinePointer() && !prefersReducedMotion(), false);
  const [mode, setMode] = useState<Mode>("hidden");
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      if (el.current) el.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };
    const over = (e: PointerEvent) => setMode(modeFor(e.target));
    const leave = () => setMode("hidden");
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      root.removeEventListener("pointerleave", leave);
      root.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={el} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90]">
      <span
        className={cn(
          "absolute -left-5 -top-5 size-10 rounded-full border-[1.5px] border-paper bg-brass shadow-[0_0_0_1px_rgba(12,11,10,0.6)] transition-[scale,opacity,background-color] duration-200 ease-out",
          mode === "active" ? "scale-100 bg-brass/25" : "scale-[0.3]",
          mode === "hidden" && "opacity-0",
        )}
      />
    </div>
  );
};
