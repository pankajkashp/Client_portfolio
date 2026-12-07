import type { Aspect } from "@/lib/types";

export type TimelineClip = {
  id: string;
  title: string;
  label: string;
  category: string;
  aspect: Aspect;
  durationSec: number;
  seed: number;
  poster: { w640: string; w1280: string; alt: string } | null;
  preview: { mp4: string; webm?: string } | null;
};

export type PlacedClip = TimelineClip & { track: "V1" | "V2"; x: number; width: number; startSec: number };

const GAP = 6;

export const clipWidth = (sec: number) => Math.round(Math.min(Math.max(Math.sqrt(sec) * 28, 140), 440));

export const placeClips = (clips: TimelineClip[]) => {
  let x = 0;
  let sec = 0;
  const placed: PlacedClip[] = clips.map((c, i) => {
    const width = clipWidth(c.durationSec);
    const p: PlacedClip = { ...c, track: i % 2 === 0 ? "V1" : "V2", x, width, startSec: sec };
    x += width + GAP;
    sec += c.durationSec;
    return p;
  });
  return { placed, width: Math.max(x - GAP, 1), seconds: sec };
};

export const clipAt = (placed: PlacedClip[], px: number) => {
  for (let i = placed.length - 1; i >= 0; i -= 1) if (px >= placed[i].x) return i;
  return 0;
};

export const secondsAt = (placed: PlacedClip[], px: number) => {
  const c = placed[clipAt(placed, px)];
  const t = Math.min(Math.max((px - c.x) / c.width, 0), 1);
  return c.startSec + t * c.durationSec;
};

export const centerOf = (c: PlacedClip, total: number) => (c.x + c.width / 2) / total;
