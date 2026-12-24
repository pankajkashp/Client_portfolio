import { blobSource } from "./blob-source.ts";

export type PlayableVideo = {
  src: string;
  paused: boolean;
  muted: boolean;
  play: () => Promise<void> | void;
  pause: () => void;
  load: () => void;
  removeAttribute: (name: string) => void;
  canPlayType: (type: string) => string;
};

export type VideoSources = { mp4: string; webm?: string };

export type VideoController = {
  request: (id: string, el: PlayableVideo, sources: VideoSources) => Promise<boolean>;
  release: (id: string) => void;
  claim: (id: string, stop: () => void) => void;
  pauseAll: () => void;
  activeId: () => string | null;
  subscribe: (fn: (id: string | null) => void) => () => void;
};

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

export type Environment = {
  reducedMotion: boolean;
  connection?: NetworkInfo;
};

export const canAutoPreview = ({ reducedMotion, connection }: Environment): boolean => {
  if (reducedMotion) return false;
  if (connection?.saveData) return false;
  return !["slow-2g", "2g"].includes(connection?.effectiveType ?? "");
};

export const pickSource = (el: PlayableVideo, sources: VideoSources): string =>
  sources.webm && el.canPlayType('video/webm; codecs="vp9"') !== "" ? sources.webm : sources.mp4;

const unload = (el: PlayableVideo): void => {
  el.pause();
  el.removeAttribute("src");
  el.load();
};

export const createVideoController = (resolve?: (src: string) => Promise<string>): VideoController => {
  let active: { id: string; stop: () => void } | null = null;
  const listeners = new Set<(id: string | null) => void>();
  const emit = () => listeners.forEach((fn) => fn(active?.id ?? null));

  const release = (id: string) => {
    if (!active || active.id !== id) return;
    active.stop();
    active = null;
    emit();
  };

  const request = async (id: string, el: PlayableVideo, sources: VideoSources) => {
    if (active && active.id !== id) active.stop();
    const mine = { id, stop: () => unload(el) };
    active = mine;
    el.muted = true;
    const picked = pickSource(el, sources);
    emit();
    try {
      const src = resolve ? await resolve(picked) : picked;
      if (active !== mine) return false;
      if (el.src !== src) el.src = src;
      await el.play();
      return active?.id === id;
    } catch {
      if (active?.id === id) release(id);
      return false;
    }
  };

  const claim = (id: string, stop: () => void) => {
    if (active && active.id !== id) active.stop();
    active = { id, stop };
    emit();
  };

  const pauseAll = () => {
    if (!active) return;
    active.stop();
    active = null;
    emit();
  };

  return {
    request,
    release,
    claim,
    pauseAll,
    activeId: () => active?.id ?? null,
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
};

export const videoController = createVideoController(blobSource);

export const bindPageVisibility = (controller: VideoController, doc: Pick<Document, "addEventListener" | "removeEventListener" | "visibilityState">): (() => void) => {
  const onChange = () => {
    if (doc.visibilityState === "hidden") controller.pauseAll();
  };
  doc.addEventListener("visibilitychange", onChange);
  return () => doc.removeEventListener("visibilitychange", onChange);
};

let quietUntil = 0;

export const quietPreviews = (ms = 800) => {
  quietUntil = Date.now() + ms;
};

export const previewsQuiet = () => Date.now() < quietUntil;
