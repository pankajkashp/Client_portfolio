"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/env";
import { PortalOpen } from "./portal-open";

const WORD = "POTENTIAL";
const PORTAL_INDEX = 6;

type Fit = { fontSize: number; cx: number; cy: number; scale: number };

const fit = (svg: SVGSVGElement, text: SVGTextElement, w: number, h: number): Fit => {
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  text.setAttribute("x", String(w / 2));
  text.setAttribute("y", String(h / 2));
  text.setAttribute("font-size", "100");
  const length = text.getComputedTextLength() || 1;
  const fontSize = Math.min((100 * w * 0.9) / length, h * 0.8);
  text.setAttribute("font-size", String(fontSize));
  const box = text.getExtentOfChar(PORTAL_INDEX);
  const stem = Math.max(box.width * 0.42, 1);
  return { fontSize, cx: box.x + box.width / 2, cy: box.y + box.height / 2, scale: Math.max(w / stem, h / (box.height * 0.6)) * 1.25 };
};

export const LetterPortal = ({ children }: { children: React.ReactNode }) => {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const text = useRef<SVGTextElement>(null);
  const mask = useRef<SVGTextElement>(null);
  const maskZoom = useRef<SVGGElement>(null);
  const strokeZoom = useRef<SVGGElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = root.current;
    const s = svg.current;
    const t = text.current;
    const m = mask.current;
    const mz = maskZoom.current;
    const sz = strokeZoom.current;
    if (!el || !s || !t || !m || !mz || !sz) return;
    let alive = true;
    let kill = () => {};

    const layout = () => {
      const host = s.parentElement ?? s;
      if (!t.isConnected || t.getNumberOfChars() <= PORTAL_INDEX || !host.clientWidth || !host.clientHeight) return f;
      const next = fit(s, t, host.clientWidth, host.clientHeight);
      m.setAttribute("x", t.getAttribute("x") ?? "0");
      m.setAttribute("y", t.getAttribute("y") ?? "0");
      m.setAttribute("font-size", String(next.fontSize));
      return next;
    };

    const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
    const inOut = (v: number) => (v < 0.5 ? 2 * v * v : 1 - (-2 * v + 2) ** 2 / 2);
    const meta = el.querySelector<HTMLElement>("[data-portal-meta]");
    const stage = el.querySelector<HTMLElement>("[data-portal-stage]");
    const ink = el.querySelector<SVGRectElement>("[data-portal-ink]");
    const reveals = [...el.querySelectorAll<HTMLElement>("[data-portal-reveal]")];
    let f: Fit | null = null;
    let raf = 0;
    let live = false;
    let shown = -1;
    let last = 0;

    const target = () => {
      const box = el.getBoundingClientRect();
      const total = box.height - window.innerHeight;
      return total > 0 ? clamp(-box.top / total) : 0;
    };

    const paint = (now: number) => {
      raf = 0;
      if (!f || !live) return;
      const goal = target();
      if (goal === shown) {
        last = 0;
        return;
      }
      const dt = last ? Math.min(now - last, 64) : 16;
      last = now;
      shown = shown < 0 ? goal : shown + (goal - shown) * (1 - Math.exp(-dt / 140));
      if (Math.abs(goal - shown) < 0.0008) shown = goal;
      else raf = requestAnimationFrame(paint);
      if (shown === goal) last = 0;
      const p = shown;
      const k = inOut(clamp((p - 0.1) / 0.62));
      const z = Math.exp(k * Math.log(Math.max(f.scale, 1)));
      const zoom = `translate(${f.cx.toFixed(2)} ${f.cy.toFixed(2)}) scale(${z.toFixed(4)}) translate(${(-f.cx).toFixed(2)} ${(-f.cy).toFixed(2)})`;
      mz.setAttribute("transform", zoom);
      sz.setAttribute("transform", zoom);
      s.style.visibility = p > 0.5 ? "hidden" : "visible";
      t.style.opacity = String(1 - clamp((p - 0.2) / 0.12));
      if (ink) ink.style.opacity = String(1 - inOut(clamp((p - 0.24) / 0.26)));
      if (meta) {
        meta.style.opacity = String(1 - clamp(p / 0.12));
        meta.style.transform = `translateY(${(-20 * clamp(p / 0.12)).toFixed(1)}px)`;
      }
      if (stage) stage.style.scale = (1.12 - 0.12 * p).toFixed(4);
      const r = 1 - (1 - clamp((p - 0.74) / 0.16)) ** 2;
      reveals.forEach((node, i) => {
        node.style.opacity = String(r);
        if (i > 0) node.style.transform = `translateY(${(30 * (1 - r)).toFixed(1)}px)`;
      });
    };
    let inside = false;
    const gate = () => {
      const box = el.getBoundingClientRect();
      const next = box.top <= window.innerHeight * 0.45 && box.bottom >= window.innerHeight * 0.5;
      if (next === inside) return;
      inside = next;
      setOpen(next);
    };
    const onScroll = () => {
      gate();
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const relayout = () => {
      f = layout();
      shown = -1;
      onScroll();
    };

    const start = async () => {
      await document.fonts.ready;
      if (!alive) return;
      f = layout();
      if (prefersReducedMotion()) return;
      live = true;
      gate();
      paint(performance.now());
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", relayout);
      kill = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", relayout);
      };
    };

    void start();
    const ro = new ResizeObserver(() => relayout());
    ro.observe(s);
    return () => {
      alive = false;
      ro.disconnect();
      kill();
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="relative h-[220svh] md:h-[260svh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div data-portal-stage className="absolute inset-0 scale-[1.12] will-change-transform">
          <PortalOpen value={open}>{children}</PortalOpen>
        </div>
        <svg ref={svg} className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <mask id="portal-mask" maskUnits="userSpaceOnUse" x="-100%" y="-100%" width="300%" height="300%">
              <rect x="-100%" y="-100%" width="300%" height="300%" fill="white" />
              <g ref={maskZoom}>
                <text ref={mask} textAnchor="middle" dominantBaseline="central" className="portal-word" fill="black">
                  {WORD}
                </text>
              </g>
            </mask>
          </defs>
          <rect data-portal-ink x="-100%" y="-100%" width="300%" height="300%" fill="var(--ink)" mask="url(#portal-mask)" />
          <g ref={strokeZoom}>
            <text ref={text} textAnchor="middle" dominantBaseline="central" className="portal-word" fill="none" stroke="var(--brass)" strokeOpacity="0.35" strokeWidth="1" vectorEffect="non-scaling-stroke">
              {WORD}
            </text>
          </g>
        </svg>
        <div data-portal-meta className="pointer-events-none absolute inset-x-0 bottom-[8%] flex flex-col items-center gap-3 text-center">
          <span className="font-mono text-label uppercase tracking-[0.14em] text-brass">Scroll · step inside</span>
          <span className="h-10 w-px bg-paper-dim" />
        </div>
      </div>
    </div>
  );
};
