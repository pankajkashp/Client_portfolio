"use client";

import { useEffect } from "react";
import { isLowData, prefersReducedMotion, whenIdle } from "@/lib/env";
import { startLenis } from "@/lib/lenis";
import { bindPageVisibility, videoController } from "@/lib/video-controller";

export const SmoothScroll = () => {
  useEffect(() => bindPageVisibility(videoController, document), []);

  useEffect(() => {
    if (prefersReducedMotion() || isLowData()) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    const cancelIdle = whenIdle(() => {
      void startLenis().then((s) => {
        if (cancelled) s();
        else stop = s;
      });
    });
    return () => {
      cancelled = true;
      cancelIdle();
      stop?.();
    };
  }, []);
  return null;
};
