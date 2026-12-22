import data from "@/data/reels.json";

export type FilmShot = { label: string; at: number; sec: number; strip: string };
export type Reels = {
  film: { projectId: string; mp4: string; shots: FilmShot[] };
};

export const reels: Reels = data;
