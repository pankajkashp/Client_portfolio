import { audioContext } from "./sfx";

const buffers = new Map<string, Promise<AudioBuffer>>();

const load = (ac: AudioContext, src: string) => {
  const hit = buffers.get(src);
  if (hit) return hit;
  const next = fetch(src)
    .then((r) => r.arrayBuffer())
    .then((b) => ac.decodeAudioData(b));
  next.catch(() => buffers.delete(src));
  buffers.set(src, next);
  return next;
};

const whenRunning = (ac: AudioContext) =>
  new Promise<void>((resolve) => {
    if (ac.state === "running") {
      resolve();
      return;
    }
    const check = () => {
      if (ac.state !== "running") return;
      ac.removeEventListener("statechange", check);
      resolve();
    };
    ac.addEventListener("statechange", check);
  });

export const playLoopAudio = (src: string, video: HTMLVideoElement): (() => void) => {
  const ac = audioContext();
  const gain = ac.createGain();
  gain.gain.value = 0;
  gain.connect(ac.destination);
  let node: AudioBufferSourceNode | null = null;
  let buffer: AudioBuffer | null = null;
  let stopped = false;
  let seen = 0;

  const start = () => {
    if (!buffer || stopped) return;
    node?.stop();
    node = ac.createBufferSource();
    node.buffer = buffer;
    node.loop = true;
    node.connect(gain);
    node.start(0, video.currentTime % buffer.duration);
  };

  const onTime = () => {
    if (video.currentTime < seen) start();
    seen = video.currentTime;
  };

  void Promise.all([load(ac, src), whenRunning(ac)])
    .then(([decoded]) => {
      if (stopped) return;
      buffer = decoded;
      start();
      gain.gain.setTargetAtTime(0.38, ac.currentTime, 0.25);
      video.addEventListener("timeupdate", onTime);
    })
    .catch(() => {});

  return () => {
    stopped = true;
    video.removeEventListener("timeupdate", onTime);
    gain.gain.cancelScheduledValues(ac.currentTime);
    gain.gain.setTargetAtTime(0, ac.currentTime, 0.12);
    node?.stop(ac.currentTime + 0.7);
  };
};
