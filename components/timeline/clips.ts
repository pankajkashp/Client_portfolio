import type { FilmShot } from "@/lib/reels";

export type PlacedShot = FilmShot & { track: "V1" | "V2"; x: number; width: number };

const PX_PER_SEC = 50;

export const placeShots = (shots: FilmShot[]) => {
  const placed: PlacedShot[] = shots.map((s, i) => ({ ...s, track: i % 2 === 0 ? "V1" : "V2", x: s.at * PX_PER_SEC, width: s.sec * PX_PER_SEC }));
  const seconds = shots.reduce((sum, s) => sum + s.sec, 0);
  return { placed, seconds, width: Math.max(seconds * PX_PER_SEC, 1) };
};

export const shotAt = (shots: FilmShot[], sec: number) => {
  for (let i = shots.length - 1; i >= 0; i -= 1) if (sec >= shots[i].at) return i;
  return 0;
};

export const secondsAt = (px: number) => px / PX_PER_SEC;
