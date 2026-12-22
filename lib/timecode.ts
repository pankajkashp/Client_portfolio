export const FPS = 24;

const pad = (n: number): string => String(n).padStart(2, "0");

export const framesToTimecode = (totalFrames: number, fps: number = FPS): string => {
  const safe = Math.max(0, Math.floor(totalFrames));
  const frames = safe % fps;
  const totalSeconds = Math.floor(safe / fps);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
};

export const secondsToTimecode = (seconds: number, fps: number = FPS): string =>
  framesToTimecode(seconds * fps, fps);

export const clockToTimecode = (date: Date, fps: number = FPS): string => {
  const frames = Math.floor((date.getMilliseconds() / 1000) * fps);
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}:${pad(frames)}`;
};

export const runtime = (seconds: number): string => {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};
