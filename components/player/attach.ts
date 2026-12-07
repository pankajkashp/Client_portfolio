import type { VideoSource } from "@/lib/types";

type Detach = () => void;

const noop = () => undefined;

export const attachSource = async (el: HTMLVideoElement, source: Exclude<VideoSource, { kind: "youtube" }>, signal: AbortSignal): Promise<Detach> => {
  const token = Math.random().toString(36).slice(2);
  el.dataset.attach = token;
  const own = () => el.dataset.attach === token;
  if (source.kind === "file" || el.canPlayType("application/vnd.apple.mpegurl")) {
    el.src = source.url;
    return () => {
      if (!own()) return;
      el.removeAttribute("src");
      el.load();
    };
  }
  const { default: Hls } = await import("hls.js/light");
  if (signal.aborted || !own()) return noop;
  if (!Hls.isSupported()) {
    el.src = source.url;
    return () => {
      if (own()) el.removeAttribute("src");
    };
  }
  const hls = new Hls({ capLevelToPlayerSize: true, startLevel: -1, maxBufferLength: 20 });
  hls.loadSource(source.url);
  hls.attachMedia(el);
  return () => hls.destroy();
};
