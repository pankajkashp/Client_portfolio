"use client";

import { useEffect, useState, type RefObject } from "react";
import { afterTouch, isLowData } from "@/lib/env";
import { warmYouTube } from "@/lib/youtube-warm";

const IDLE_MS = 3500;

export const useWarm = (ref: RefObject<HTMLElement | null>) => {
  const [warm, setWarm] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setWarm(true);
        near.disconnect();
      },
      { rootMargin: "200% 0px" },
    );
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      warmYouTube();
      seen.disconnect();
    });
    near.observe(el);
    seen.observe(el);
    const cancel = isLowData() ? undefined : afterTouch(() => setWarm(true), IDLE_MS);
    return () => {
      near.disconnect();
      seen.disconnect();
      cancel?.();
    };
  }, [ref]);

  return warm;
};
