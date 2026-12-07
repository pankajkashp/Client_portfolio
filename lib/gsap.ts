import type { gsap as GsapCore } from "gsap";

export type Gsap = typeof GsapCore;
export type GsapTimeline = ReturnType<Gsap["timeline"]>;

let core: Promise<Gsap> | null = null;
let scrollTrigger: Promise<typeof import("gsap/ScrollTrigger").ScrollTrigger> | null = null;

export const loadGsap = () => {
  core ??= import("gsap").then((m) => m.gsap);
  return core;
};

export const loadScrollTrigger = () => {
  scrollTrigger ??= Promise.all([loadGsap(), import("gsap/ScrollTrigger")]).then(([g, { ScrollTrigger }]) => {
    g.registerPlugin(ScrollTrigger);
    return ScrollTrigger;
  });
  return scrollTrigger;
};
