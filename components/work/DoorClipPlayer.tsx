"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { isLowData, prefersReducedMotion } from "@/lib/env";
import type { DoorClip } from "@/lib/types";

const OPEN_RATE = 2.4;
const CLOSE_RATE = 3.5;

export const DoorClipPlayer = ({ clip, open, alt, className }: { clip: DoorClip; open: boolean; alt: string; className?: string }) => {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || isLowData()) {
      const id = window.setTimeout(() => setStill(true), 0);
      return () => window.clearTimeout(id);
    }
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "100% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v || !near) return;
    let raf = 0;
    let last = 0;
    const step = (now: number) => {
      const dur = v.duration;
      if (!dur || Number.isNaN(dur) || v.readyState < 1) {
        raf = requestAnimationFrame(step);
        return;
      }
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      const end = Math.max(dur - 0.05, 0);
      const goal = open ? end : 0;
      const next = open ? Math.min(goal, v.currentTime + dt * OPEN_RATE) : Math.max(goal, v.currentTime - dt * CLOSE_RATE);
      if (Math.abs(next - v.currentTime) > 0.001 && !v.seeking) v.currentTime = next;
      if (Math.abs(next - goal) > 0.001 || v.seeking) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [open, near]);

  return (
    <div ref={box} data-door="clip" className={cn("door-clip relative overflow-hidden", clip.aspect === "9:16" ? "aspect-[9/16]" : "aspect-video", className)}>
      <Image src={still && open ? clip.open : clip.poster} alt={alt} fill sizes="(min-width: 768px) 330px, 40vw" className="object-cover" />
      {near && !still ? <video ref={video} src={clip.mp4} muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} className="absolute inset-0 size-full object-cover" /> : null}
    </div>
  );
};
