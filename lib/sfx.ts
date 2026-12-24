import { soundOn } from "./sound-pref";

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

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

export const audioContext = () => audio().ac;

export const shutter = () => {
  if (!soundOn()) return;
  const { ac, buffer } = audio();
  const t = ac.currentTime + 0.005;
  burst(ac, buffer, t, 0.03, "highpass", 2600, 3400, 0.22);
  burst(ac, buffer, t + 0.012, 0.05, "lowpass", 900, 300, 0.2);
  burst(ac, buffer, t + 0.085, 0.035, "highpass", 2000, 2800, 0.17);
  burst(ac, buffer, t + 0.095, 0.06, "lowpass", 700, 240, 0.16);
};
