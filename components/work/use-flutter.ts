"use client";

import { useEffect, useRef } from "react";
import { loadGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/env";
import { getLenis } from "@/lib/lenis";

const MAX = 3;

export const useFlutter = <T extends HTMLElement>(active = true) => {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !active || prefersReducedMotion()) return;
    let value = 0;
    let speed = 0;
    let last = "";
    const tick = () => {
      const v = getLenis()?.velocity ?? 0;
      const target = Math.max(-MAX, Math.min(MAX, v * 0.12));
      speed += (target - value) * 0.18;
      speed *= 0.72;
      value += speed;
      const next = Math.abs(value) < 0.01 ? "0" : value.toFixed(2);
      if (next !== last) {
        el.style.setProperty("--flutter", `${next}deg`);
        last = next;
      }
    };
    let alive = true;
    let remove = () => {};
    void loadGsap().then((gsap) => {
      if (!alive) return;
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)));
      io.observe(el);
      remove = () => {
        io.disconnect();
        gsap.ticker.remove(tick);
      };
    });
    return () => {
      alive = false;
      remove();
    };
  }, [active]);
  return ref;
};
