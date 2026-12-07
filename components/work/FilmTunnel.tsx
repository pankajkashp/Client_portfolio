"use client";

import { useEffect, useRef } from "react";
import { Poster } from "@/components/ui";
import type { Aspect } from "@/lib/types";

type TunnelFrame = { id: string; seed: number; aspect: Aspect; poster: { w640: string; w1280: string; alt: string } | null };

const PER_RING = 6;
const DEPTH = 700;
const RADIUS = 520;

export const FilmTunnel = ({ frames }: { frames: TunnelFrame[] }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const rig = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const rings = Math.ceil(frames.length / PER_RING);
  const travel = rings * DEPTH;

  useEffect(() => {
    const w = wrap.current;
    const r = rig.current;
    const t = title.current;
    if (!w || !r || !t) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      if (w.offsetParent === null) return;
      const box = w.getBoundingClientRect();
      const total = box.height - window.innerHeight;
      const p = total > 0 ? Math.min(Math.max(-box.top / total, 0), 1) : 0;
      r.style.transform = `translate3d(0,0,${(p * travel).toFixed(1)}px) rotateZ(${(p * 24).toFixed(2)}deg)`;
      t.style.opacity = String(Math.min(Math.max((p - 0.55) / 0.3, 0), 1));
      t.style.transform = `scale(${(0.9 + p * 0.1).toFixed(3)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [travel]);

  return (
    <div ref={wrap} aria-hidden="true" className="relative hidden h-[150svh] md:block motion-reduce:hidden">
      <div className="sticky top-0 h-svh overflow-hidden [perspective:900px]">
        <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_50%_50%,rgba(200,150,62,0.12),transparent_70%)]" />
        <div ref={rig} className="absolute left-1/2 top-1/2 size-0 will-change-transform [transform-style:preserve-3d]">
          {frames.map((f, i) => {
            const ring = Math.floor(i / PER_RING);
            const a = ((i % PER_RING) / PER_RING) * Math.PI * 2 + ring * 0.5;
            const x = Math.cos(a) * RADIUS;
            const y = Math.sin(a) * RADIUS * 0.62;
            const z = -ring * DEPTH - 300;
            return (
              <div
                key={f.id}
                className="absolute w-[300px] -translate-x-1/2 -translate-y-1/2 border border-brass/30 bg-ink p-1.5"
                style={{ transform: `translate3d(${x.toFixed(0)}px,${y.toFixed(0)}px,${z}px) rotateZ(${((a * 180) / Math.PI / 12).toFixed(1)}deg)` }}
              >
                <Poster seed={f.seed} aspect="16:9" src={f.poster} sizes="300px" />
              </div>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_50%,transparent_40%,var(--ink)_95%)]" />
        <div ref={title} className="absolute inset-0 grid place-content-center text-center opacity-0">
          <span className="font-mono text-label uppercase tracking-[0.14em] text-brass">Next · the work</span>
          <span className="mt-3 font-display text-display-l font-extrabold uppercase leading-none text-paper">
            Roll <span className="accent normal-case">tape.</span>
          </span>
        </div>
      </div>
    </div>
  );
};
