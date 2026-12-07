let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

export const soundOn = () => typeof window !== "undefined" && window.localStorage.getItem("pu-sound") === "on";

const audio = () => {
  if (!ctx) {
    ctx = new AudioContext();
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return { ac: ctx, buffer: noise as AudioBuffer };
};

const burst = (ac: AudioContext, buffer: AudioBuffer, at: number, len: number, type: BiquadFilterType, from: number, to: number, peak: number) => {
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = type;
  filter.Q.value = type === "bandpass" ? 9 : 0.7;
  filter.frequency.setValueAtTime(from, at);
  filter.frequency.exponentialRampToValueAtTime(to, at + len);
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(peak, at + Math.min(0.04, len / 3));
  gain.gain.exponentialRampToValueAtTime(0.0001, at + len);
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start(at, Math.random() * 0.5, len + 0.05);
};

let last = 0;

export const doorOpen = () => {
  if (!soundOn()) return;
  const now = performance.now();
  if (now - last < 250) return;
  last = now;
  const { ac, buffer } = audio();
  const t = ac.currentTime + 0.01;
  burst(ac, buffer, t, 0.035, "highpass", 2400, 3200, 0.35);
  burst(ac, buffer, t + 0.05, 0.55, "bandpass", 420, 980, 0.12);
  burst(ac, buffer, t + 0.12, 0.4, "bandpass", 700, 520, 0.06);
};

export const tick = () => {
  if (!soundOn()) return;
  const { ac, buffer } = audio();
  burst(ac, buffer, ac.currentTime + 0.005, 0.025, "highpass", 3000, 3600, 0.18);
};
