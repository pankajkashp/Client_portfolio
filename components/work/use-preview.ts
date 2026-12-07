"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { connection, hasFinePointer, prefersReducedMotion } from "@/lib/env";
import { canAutoPreview, previewsQuiet, videoController, type VideoSources } from "@/lib/video-controller";

const INTENT_MS = 120;

export const usePreview = (id: string, sources: VideoSources | null) => {
  const [on, setOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | null>(null);
  const card = useRef<HTMLElement | null>(null);
  const video = useRef<HTMLVideoElement | null>(null);

  const allowed = useCallback(() => sources !== null && canAutoPreview({ reducedMotion: prefersReducedMotion(), connection: connection() }), [sources]);

  const stop = useCallback(() => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = null;
    videoController.release(id);
    setOn(false);
    setPlaying(false);
  }, [id]);

  const start = useCallback(() => {
    if (!allowed() || previewsQuiet()) return;
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOn(true), INTENT_MS);
  }, [allowed]);

  useEffect(() => {
    const el = video.current;
    if (!on || !el || !sources) return;
    let alive = true;
    void videoController.request(id, el, sources).then((ok) => {
      if (alive) setPlaying(ok);
    });
    return () => {
      alive = false;
    };
  }, [on, id, sources]);

  useEffect(
    () =>
      videoController.subscribe((active) => {
        if (active !== id) {
          setOn(false);
          setPlaying(false);
        }
      }),
    [id],
  );

  useEffect(() => {
    const el = card.current;
    if (!el || hasFinePointer() || !sources) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: "-42% 0px -42% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [sources, start, stop]);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
    videoController.release(id);
  }, [id]);

  return { on, playing, card, video, start, stop };
};
