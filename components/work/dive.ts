import { prefersReducedMotion } from "@/lib/env";

const ZOOM_MS = 820;
const HOLD_MS = 120;
const REVEAL_MS = 480;

let busy = false;

const wait = (ms: number) => new Promise((done) => window.setTimeout(done, ms));

const layer = (cls: string) => {
  const n = document.createElement("div");
  n.className = cls;
  n.setAttribute("aria-hidden", "true");
  return n;
};

const cloneDoor = (from: Element, r: DOMRect) => {
  const copy = from.cloneNode(true) as HTMLElement;
  copy.classList.add("door-zoom-copy");
  copy.style.left = `${r.left}px`;
  copy.style.top = `${r.top}px`;
  copy.style.width = `${r.width}px`;
  copy.style.height = `${r.height}px`;
  const source = from.querySelector("video");
  const video = copy.querySelector("video");
  if (source && video) {
    copy.querySelectorAll("img").forEach((img) => img.remove());
    video.muted = true;
    video.currentTime = source.currentTime;
    video.playbackRate = 2.5;
    void video.play().catch(() => undefined);
  }
  return copy;
};

export const diveInto = (from: Element | null, arrive: () => void | Promise<void>, opened = true) => {
  if (busy) return;
  if (!from || prefersReducedMotion() || typeof document.body.animate !== "function") {
    void arrive();
    return;
  }
  busy = true;
  const r = from.getBoundingClientRect();
  const root = layer("door-zoom");
  const copy = cloneDoor(from, r);
  const black = layer("door-zoom-black");
  root.append(copy, black);
  document.body.append(root);

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const dx = vw / 2 - (r.left + r.width * 0.55);
  const dy = vh / 2 - (r.top + r.height / 2);
  const reach = Math.max(vw / r.width, vh / r.height) * 2.4;

  void (async () => {
    if (!opened) await wait(140);
    copy.animate(
      [
        { transform: "translate(0, 0) scale(1)" },
        { transform: `translate(${dx * 0.6}px, ${dy * 0.6}px) scale(${1 + (reach - 1) * 0.12})`, offset: 0.45 },
        { transform: `translate(${dx}px, ${dy}px) scale(${reach})` },
      ],
      { duration: ZOOM_MS, easing: "cubic-bezier(0.5, 0, 0.85, 0.35)", fill: "forwards" },
    );
    await black.animate([{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }], { duration: ZOOM_MS, easing: "ease-in", fill: "forwards" }).finished;
    copy.remove();
    await arrive();
    await wait(HOLD_MS);
    await root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: REVEAL_MS, easing: "ease-out", fill: "forwards" }).finished;
    root.remove();
  })().finally(() => {
    busy = false;
  });
};
