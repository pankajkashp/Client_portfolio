"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Stat } from "@/lib/types";

type StatPanelProps = { stat: Stat; big?: boolean; className?: string; children: ReactNode };

const strip = Array.from({ length: 10 }, (_, i) => i);

export const StatPanel = ({ stat, big = false, className, children }: StatPanelProps) => {
  const root = useRef<HTMLLIElement>(null);
  const [on, setOn] = useState(false);
  const digits = String(stat.value).split("").map(Number);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li ref={root} data-on={on} className={cn("stat-panel relative isolate flex flex-col justify-end overflow-hidden border border-ink-line bg-ink-raised p-5 md:p-8", className)}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {children}
      </div>
      <p className="grid max-w-none gap-3">
        <span className="sr-only">
          {stat.value}
          {stat.suffix} {stat.label}
        </span>
        <span aria-hidden="true" className={cn("flex items-baseline font-display font-extrabold leading-none text-paper", big ? "text-[clamp(9rem,21vw,19rem)]" : "text-[clamp(7rem,8.6vw,8rem)]")}>
          {digits.map((d, i) => (
            <span key={i} className="relative h-[1em] overflow-hidden">
              <span className="invisible">{d}</span>
              <span className="number-roll absolute left-1/2 top-0 grid w-max -translate-x-1/2 justify-items-center" style={{ "--to": d, "--i": i } as React.CSSProperties}>
                {strip.map((n) => (
                  <span key={n} className="h-[1em] leading-none">
                    {n}
                  </span>
                ))}
              </span>
            </span>
          ))}
          {stat.suffix ? <span className="number-plus text-brass">{stat.suffix}</span> : null}
        </span>
        <span aria-hidden="true" className={cn("font-display font-extrabold uppercase leading-none text-paper", big ? "text-h2" : "text-h3")}>
          {stat.label}
        </span>
      </p>
    </li>
  );
};
