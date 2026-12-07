"use client";

import { useCallback, useState } from "react";
import { connection, prefersReducedMotion } from "@/lib/env";
import { canAutoPreview } from "@/lib/video-controller";

export const useMonitorState = () => {
  const [inView, setInView] = useState(false);
  const [auto, setAuto] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [forced, setForced] = useState(false);

  const observe = useCallback((visible: boolean) => {
    setInView(visible);
    setAuto(canAutoPreview({ reducedMotion: prefersReducedMotion(), connection: connection() }));
  }, []);

  const active = playing && (auto || forced);

  const toggle = () => {
    if (active) {
      setPlaying(false);
      return;
    }
    setPlaying(true);
    setForced(true);
  };

  const play = useCallback(() => setPlaying(true), []);
  const onStolen = useCallback(() => setPlaying(false), []);

  return { active, inView, observe, toggle, play, onStolen };
};
