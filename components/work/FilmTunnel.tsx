"use client";

import { useEffect, useRef, useState } from "react";
import { Poster } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Aspect } from "@/lib/types";
import { ToolRow, ToolTitle } from "./ToolRow";

type TunnelFrame = { id: string; seed: number; aspect: Aspect; poster: { w640: string; w1280: string; alt: string } | null };

const PER_RING = 8;
const DEPTH = 380;
const RADIUS = 560;

export const FilmTunnel = ({ frames }: { frames: TunnelFrame[] }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const rig = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const rings = Math.ceil(frames.length / PER_RING);
  const travel = rings * DEPTH;

  useEffect(() => {
    const w = wrap.current;
    if (!w) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setNear(true);
      io.disconnect();
    }, { rootMargin: "150% 0px" });
    io.observe(w);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const w = wrap.current;
    const r = rig.current;
    const t = title.current;
    if (!w || !r || !t) return;
    const tools = [...t.querySelectorAll<HTMLElement>("[data-tool]")];
    let raf = 0;
    let prev = -1;
    const read = () => {
      raf = 0;
      if (w.offsetParent === null) return;
      const box = w.getBoundingClientRect();
      const total = box.height - window.innerHeight;
      const p = total > 0 ? Math.min(Math.max(-box.top / total, 0), 1) : 0;
      if (p === prev) return;
      prev = p;
      r.style.transform = `translate3d(0,0,${(p * travel).toFixed(1)}px) rotateZ(${(p * 24).toFixed(2)}deg)`;
      t.style.opacity = String(Math.min(Math.max((p - 0.35) / 0.25, 0), 1));
      t.style.transform = `scale(${(0.9 + p * 0.1).toFixed(3)})`;
      tools.forEach((tool, i) => {
        tool.style.opacity = String(Math.min(Math.max((p - 0.5 - i * 0.04) / 0.08, 0.12), 1));
      });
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
    <div ref={wrap} className="relative hidden h-[150svh] md:block motion-reduce:hidden">
      <div className="sticky top-0 h-svh overflow-hidden [perspective:900px]">
        <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_50%_50%,rgba(200,150,62,0.12),transparent_70%)]" />
        <div ref={rig} aria-hidden="true" className="absolute left-1/2 top-1/2 size-0 will-change-transform [transform-style:preserve-3d]">
          {frames.map((f, i) => {
            const ring = Math.floor(i / PER_RING);
            const a = ((i % PER_RING) / PER_RING) * Math.PI * 2 + ring * 0.4;
            const rad = RADIUS * (ring % 2 ? 0.82 : 1);
            const x = Math.cos(a) * rad;
            const y = Math.sin(a) * rad * 0.62;
            const z = -ring * DEPTH - 200;
            const tall = f.aspect === "9:16";
            return (
              <div
                key={f.id}
                className={cn("absolute -translate-x-1/2 -translate-y-1/2 border border-brass/30 bg-ink p-1.5", tall ? "w-[170px]" : "w-[320px]")}
                style={{ transform: `translate3d(${x.toFixed(0)}px,${y.toFixed(0)}px,${z}px) rotateZ(${((a * 180) / Math.PI / 12).toFixed(1)}deg)` }}
              >
                <Poster seed={f.seed} aspect={tall ? "9:16" : "16:9"} src={near ? f.poster : null} eager sizes={tall ? "170px" : "320px"} />
              </div>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_50%,transparent_40%,var(--ink)_95%)]" />
        <div ref={title} className="absolute inset-0 flex flex-col items-center justify-center gap-10 bg-[radial-gradient(48%_38%_at_50%_52%,var(--ink)_55%,transparent)] px-(--gutter) pt-18 opacity-0">
          <ToolTitle />
          <ToolRow className="w-full max-w-[960px]" />
        </div>
      </div>
    </div>
  );
};
