import type Lenis from "lenis";
import { loadGsap, loadScrollTrigger } from "./gsap";

let instance: Lenis | null = null;

export const getLenis = (): Lenis | null => instance;

export const startLenis = async (): Promise<() => void> => {
  const [{ default: LenisCtor }, ScrollTrigger, gsap] = await Promise.all([import("lenis"), loadScrollTrigger(), loadGsap()]);
  const lenis = new LenisCtor({ lerp: 0.1, anchors: { offset: -72 }, allowNestedScroll: false, stopInertiaOnNavigate: true });
  instance = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
    instance = null;
  };
};
