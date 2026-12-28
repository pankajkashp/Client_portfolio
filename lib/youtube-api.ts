export type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
};

type YTEvent = { target: YTPlayer; data: number };

type YTOptions = {
  videoId: string;
  host?: string;
  playerVars?: Record<string, string | number>;
  events?: {
    onReady?: (e: YTEvent) => void;
    onStateChange?: (e: YTEvent) => void;
    onError?: (e: YTEvent) => void;
  };
};

type YTNamespace = { loaded?: number; Player: new (el: HTMLElement, opts: YTOptions) => YTPlayer };

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export const YT_STATE = { ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3 } as const;

const API_LIMIT_MS = 10000;

let loading: Promise<YTNamespace> | null = null;

export const loadYouTube = (): Promise<YTNamespace> => {
  if (window.YT?.loaded && window.YT.Player) return Promise.resolve(window.YT);
  loading ??= new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      window.clearTimeout(limit);
      if (window.YT) resolve(window.YT);
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    const fail = () => {
      loading = null;
      s.remove();
      reject(new Error("youtube api failed"));
    };
    const limit = window.setTimeout(fail, API_LIMIT_MS);
    s.onerror = () => {
      window.clearTimeout(limit);
      fail();
    };
    document.head.appendChild(s);
  });
  return loading;
};
