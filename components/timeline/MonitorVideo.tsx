"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { videoController, type VideoSources } from "@/lib/video-controller";

type MonitorVideoProps = { id: string; sources: VideoSources; onStolen: () => void; className?: string };

export const MonitorVideo = ({ id, sources, onStolen, className }: MonitorVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let mine = false;
    const timer = window.setTimeout(() => {
      mine = true;
      void videoController.request(id, el, sources);
    }, 350);
    const off = videoController.subscribe((active) => {
      if (mine && active !== id) {
        mine = false;
        setShown(false);
        onStolen();
      }
    });
    return () => {
      window.clearTimeout(timer);
      off();
      if (mine) videoController.release(id);
    };
  }, [id, sources, onStolen]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onPlaying={() => setShown(true)}
      className={cn("absolute inset-0 size-full object-cover transition-opacity duration-300", shown ? "opacity-100" : "opacity-0", className)}
    />
  );
};
