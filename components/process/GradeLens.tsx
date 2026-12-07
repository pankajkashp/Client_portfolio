"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { hasFinePointer, prefersReducedMotion } from "@/lib/env";
import type { GradePair } from "@/lib/types";
import { useClientValue } from "@/lib/use-client-value";

const LOG = "saturate(0.28) contrast(0.68) brightness(1.14) sepia(0.06)";
const RADIUS = 150;

export const GradeLens = ({ pair }: { pair: GradePair }) => {
  const lens = useClientValue(() => hasFinePointer() && !prefersReducedMotion(), false);
  const box = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0.5, y: 0.5, r: 0 });
  const [split, setSplit] = useState(50);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!lens || !el) return;
    const cur = { x: 0.5, y: 0.5, r: 0 };
    let raf = 0;
    const tick = () => {
      const t = target.current;
      cur.x += (t.x - cur.x) * 0.16;
      cur.y += (t.y - cur.y) * 0.16;
      cur.r += (t.r - cur.r) * 0.12;
      el.style.setProperty("--lx", `${(cur.x * 100).toFixed(2)}%`);
      el.style.setProperty("--ly", `${(cur.y * 100).toFixed(2)}%`);
      el.style.setProperty("--lr", `${cur.r.toFixed(1)}px`);
      const moving = Math.abs(t.x - cur.x) + Math.abs(t.y - cur.y) + Math.abs(t.r - cur.r) / 100 > 0.001;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, r: RADIUS };
      kick();
    };
    const leave = () => {
      target.current = { ...target.current, r: 0 };
      kick();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [lens]);

  if (!pair.graded) return null;

  const mask = full ? "none" : lens ? "radial-gradient(circle var(--lr, 0px) at var(--lx, 50%) var(--ly, 50%), #000 calc(100% - 24px), transparent 100%)" : "none";
  const clip = !lens && !full ? `inset(0 0 0 ${split}%)` : "none";

  return (
    <figure className="grid gap-4">
      <div ref={box} className="relative aspect-video overflow-hidden border border-ink/25 bg-ink" data-cursor={lens ? "open" : undefined}>
        {pair.raw ? (
          <Image src={pair.raw} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        ) : (
          <Image src={pair.graded} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" style={{ filter: LOG }} />
        )}
        <div className="absolute inset-0" style={{ maskImage: mask, WebkitMaskImage: mask, clipPath: clip }}>
          <Image src={pair.graded} alt={pair.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        </div>
        {!lens && !full ? <span aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-brass" style={{ left: `${split}%` }} /> : null}
        <span className="absolute left-3 top-3 bg-ink/70 px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-paper md:left-4 md:top-4">RAW · LOG</span>
        <span className="absolute right-3 top-3 bg-ink/70 px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-brass md:right-4 md:top-4">GRADED</span>
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono text-label uppercase text-ink/70">
          {lens ? "Move over the frame to grade it" : "Slide to compare"}
          {pair.placeholder ? " · Demo look on a desk still" : ""}
        </span>
        <span className="flex items-center gap-4">
          {!lens ? (
            <input
              type="range"
              min={0}
              max={100}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              aria-label="Raw to graded split"
              className="w-40 accent-[var(--brass-deep)]"
            />
          ) : null}
          <button
            type="button"
            aria-pressed={full}
            onClick={() => setFull((f) => !f)}
            className={cn("min-h-11 border px-4 font-mono text-label uppercase transition-colors duration-200", full ? "border-ink bg-ink text-paper" : "border-ink/40 text-ink hover:border-ink")}
          >
            {full ? "Show raw" : "Show graded"}
          </button>
        </span>
      </figcaption>
    </figure>
  );
};
