"use client";

import { useCallback, useRef, useState } from "react";
import { videoController } from "@/lib/video-controller";

export const useFilm = (id: string, src: string) => {
  const video = useRef<HTMLVideoElement>(null);
  const want = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState(false);

  const load = useCallback(() => {
    const v = video.current;
    if (!v || v.getAttribute("src")) return;
    v.setAttribute("src", src);
    v.preload = "auto";
    v.load();
  }, [src]);

  const flush = useCallback(() => {
    const v = video.current;
    if (!v || want.current === null || v.seeking || v.readyState < 1) return;
    const t = want.current;
    want.current = null;
    if (Math.abs(v.currentTime - t) > 0.02) v.currentTime = t;
  }, []);

  const scrub = useCallback(
    (t: number) => {
      want.current = t;
      flush();
    },
    [flush],
  );

  const pause = useCallback(() => {
    const v = video.current;
    if (!v || v.paused) return false;
    v.pause();
    return true;
  }, []);

  const play = useCallback(() => {
    const v = video.current;
    if (!v) return;
    load();
    videoController.claim(id, () => v.pause());
    void v.play().catch(() => videoController.release(id));
  }, [id, load]);

  const bind = {
    onLoadedMetadata: flush,
    onSeeked: () => {
      setShown(true);
      flush();
    },
    onPlaying: () => {
      setShown(true);
      setPlaying(true);
    },
    onPause: () => {
      setPlaying(false);
      videoController.release(id);
    },
  };

  return { video, playing, shown, load, scrub, play, pause, bind };
};
