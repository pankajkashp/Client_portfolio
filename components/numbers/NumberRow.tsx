"use client";

import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/lib/types";

type NumberRowProps = { stat: Stat; cells: number; note: string };

const strip = Array.from({ length: 10 }, (_, i) => i);

export const NumberRow = ({ stat, cells, note }: NumberRowProps) => {
  const root = useRef<HTMLLIElement>(null);
  const [on, setOn] = useState(false);
  const digits = String(stat.value).split("").map(Number);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setOn(true);
        io.disconnect();
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li ref={root} data-on={on} className="number-row grid gap-5 border-t border-ink-line py-7 md:grid-cols-12 md:items-center md:gap-10 md:py-6">
      <p className="flex max-w-none items-baseline font-display text-[clamp(7rem,9.6vw,9.5rem)] font-extrabold leading-none text-paper md:col-span-4">
        <span className="sr-only">
          {stat.value}
          {stat.suffix} {stat.label}
        </span>
        {digits.map((d, i) => (
          <span key={i} aria-hidden="true" className="h-[1em] overflow-hidden">
            <span className="number-roll grid" style={{ "--to": d, "--i": i } as React.CSSProperties}>
              {strip.map((n) => (
                <span key={n} className="h-[1em] leading-none">
                  {n}
                </span>
              ))}
            </span>
          </span>
        ))}
        {stat.suffix ? (
          <span aria-hidden="true" className="number-plus text-brass">
            {stat.suffix}
          </span>
        ) : null}
      </p>
      <div aria-hidden="true" className="grid gap-4 md:col-span-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <span className="font-display text-h3 font-extrabold uppercase text-paper">{stat.label}</span>
          <span className="font-mono text-label uppercase text-steel">{note}</span>
        </div>
        <div className="flex h-14 gap-[2px] border-y border-ink-line py-1.5 md:h-20 md:gap-1 md:py-2">
          {Array.from({ length: cells }, (_, i) => (
            <span key={i} className="relative flex-1 overflow-hidden bg-ink-raised">
              <span className="number-cell absolute inset-0 bg-brass" style={{ "--c": (i / cells).toFixed(3) } as React.CSSProperties} />
            </span>
          ))}
        </div>
      </div>
    </li>
  );
};
