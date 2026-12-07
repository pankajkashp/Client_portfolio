"use client";

import { useEffect, useRef, useState } from "react";
import { connection, prefersReducedMotion, whenIdle } from "@/lib/env";
import { canAutoPreview, videoController, type VideoSources } from "@/lib/video-controller";

const ID = "hero-loop";

export const HeroLoop = ({ sources }: { sources: VideoSources }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ok = () => window.matchMedia("(min-width: 768px)").matches && canAutoPreview({ reducedMotion: prefersReducedMotion(), connection: connection() });
    let visible = false;
    const sync = () => {
      if (visible && ok() && !document.hidden && videoController.activeId() === null) {
        void videoController.request(ID, el, sources).then(setPlaying);
      } else if (!visible && videoController.activeId() === ID) {
        videoController.release(ID);
        setPlaying(false);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    const cancel = whenIdle(() => io.observe(el), 2500);
    const off = videoController.subscribe((id) => {
      if (id !== ID) setPlaying(false);
    });
    return () => {
      cancel();
      io.disconnect();
      off();
      videoController.release(ID);
    };
  }, [sources]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${playing ? "opacity-60" : "opacity-0"}`}
    />
  );
};
