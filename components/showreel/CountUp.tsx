"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/env";

const pad = (n: number) => String(n).padStart(2, "0");

export const CountUp = ({ value, duration = 1400 }: { value: number; duration?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || value <= 0) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = pad(Math.round(eased * value));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        el.textContent = pad(0);
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return <span ref={ref}>{pad(value)}</span>;
};
