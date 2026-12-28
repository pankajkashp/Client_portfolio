"use client";

import { useEffect, useRef } from "react";

export const ScrollScale = () => {
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const text = label.current;
    if (!el || !text) return;
    let raf = 0;
    let total = 0;
    let shown = "";
    const paint = () => {
      raf = 0;
      const p = total > 0 ? Math.min(Math.max(window.scrollY / total, 0), 1) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      const next = `${Math.round(p * 100)}%`;
      if (next !== shown) text.textContent = next;
      shown = next;
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const measure = () => {
      total = document.documentElement.scrollHeight - window.innerHeight;
      queue();
    };
    measure();
    const size = new ResizeObserver(measure);
    size.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="scroll-scale pointer-events-none absolute inset-x-0 bottom-0 h-3.5">
      <span className="scroll-ticks absolute inset-x-0 bottom-0 h-1.5" />
      <span className="scroll-ticks scroll-ticks-near absolute inset-x-0 bottom-0 h-3.5" />
      <span className="scroll-fill absolute inset-x-0 -bottom-px h-[3px] origin-left bg-brass" />
      <span className="scroll-head absolute inset-x-0 top-full mt-px block">
        <span ref={label} className="scroll-tag block w-max min-w-10 bg-brass px-1.5 py-1 text-center font-mono text-[0.6875rem] font-medium leading-none tabular-nums text-ink">
          0%
        </span>
      </span>
    </div>
  );
};
