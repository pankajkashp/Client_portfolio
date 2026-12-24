"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { connection, prefersReducedMotion, whenIdle } from "@/lib/env";
import { playLoopAudio } from "@/lib/loop-audio";
import { useSoundOn } from "@/lib/sound-pref";
import { canAutoPreview, videoController, type VideoSources } from "@/lib/video-controller";

type LoopVideoProps = { id: string; sources: VideoSources; className?: string; desktopOnly?: boolean; active?: boolean; audio?: string };

export const LoopVideo = ({ id, sources, className, desktopOnly = false, active = true, audio }: LoopVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const sound = useSoundOn();

  useEffect(() => {
    if (!audio || !sound || !playing || !ref.current) return;
    return playLoopAudio(audio, ref.current);
  }, [audio, sound, playing]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const wide = () => !desktopOnly || window.matchMedia("(min-width: 768px)").matches;
    const ok = () => wide() && canAutoPreview({ reducedMotion: prefersReducedMotion(), connection: connection() });
    let visible = false;
    let failed = false;
    const sync = () => {
      const current = videoController.activeId();
      if (active && visible && ok() && !document.hidden && current === null && !failed) {
        void videoController.request(id, el, sources).then((on) => {
          failed = !on;
          setPlaying(on);
        });
      } else if ((!active || !visible || document.hidden) && current === id) {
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
    const cancel = active ? whenIdle(() => io.observe(el), 1500) : () => {};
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
      setPlaying(false);
    };
  }, [id, sources, desktopOnly, active]);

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
