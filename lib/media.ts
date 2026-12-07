import type { Aspect, Project, VideoSource } from "./types";

const fixtures = process.env.NEXT_PUBLIC_MEDIA_FIXTURE === "1";

const key = (aspect: Aspect) => aspect.replace(":", "x");

export const previewFor = (p: Pick<Project, "placeholder" | "preview" | "aspect">): { mp4: string; webm?: string } | null => {
  if (!p.placeholder) return p.preview;
  return fixtures ? { mp4: `/dev-media/preview-${key(p.aspect)}.mp4` } : null;
};

export const videoFor = (p: Pick<Project, "placeholder" | "video" | "aspect">): VideoSource | null => {
  if (!p.placeholder) return p.video;
  return fixtures ? { kind: "hls", url: `/dev-media/hls-${key(p.aspect)}/index.m3u8` } : null;
};

export const posterFor = (p: Pick<Project, "placeholder" | "poster">) => (p.placeholder ? null : p.poster);
