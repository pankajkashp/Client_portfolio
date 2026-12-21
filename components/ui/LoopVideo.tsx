"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { connection, prefersReducedMotion, whenIdle } from "@/lib/env";
import { canAutoPreview, videoController, type VideoSources } from "@/lib/video-controller";

type LoopVideoProps = { id: string; sources: VideoSources; className?: string; desktopOnly?: boolean };

export const LoopVideo = ({ id, sources, className, desktopOnly = false }: LoopVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const wide = () => !desktopOnly || window.matchMedia("(min-width: 768px)").matches;
    const ok = () => wide() && canAutoPreview({ reducedMotion: prefersReducedMotion(), connection: connection() });
    let visible = false;
    let failed = false;
    const sync = () => {
      const active = videoController.activeId();
      if (visible && ok() && !document.hidden && active === null && !failed) {
        void videoController.request(id, el, sources).then((on) => {
          failed = !on;
          setPlaying(on);
        });
      } else if ((!visible || document.hidden) && active === id) {
        videoController.release(id);
        setPlaying(false);
      }
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        sync();
      },
      { rootMargin: "-35% 0px -35% 0px" },
    );
    const cancel = whenIdle(() => io.observe(el), 1500);
    const off = videoController.subscribe((current) => {
      if (current !== id) setPlaying(false);
      if (current === null) sync();
    });
    const onVisibility = () => sync();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancel();
      io.disconnect();
      off();
      document.removeEventListener("visibilitychange", onVisibility);
      videoController.release(id);
    };
  }, [id, sources, desktopOnly]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={cn("absolute inset-0 size-full object-cover transition-opacity duration-1000", playing ? "opacity-100" : "opacity-0", className)}
    />
  );
};
