type NetworkInformation = { saveData?: boolean; effectiveType?: string };

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const connection = (): NetworkInformation | undefined =>
  typeof navigator !== "undefined" ? (navigator as Navigator & { connection?: NetworkInformation }).connection : undefined;

export const isLowData = (): boolean => {
  const c = connection();
  return Boolean(c?.saveData) || ["slow-2g", "2g", "3g"].includes(c?.effectiveType ?? "");
};

export const isVeryLowData = (): boolean => {
  const c = connection();
  return Boolean(c?.saveData) || ["slow-2g", "2g"].includes(c?.effectiveType ?? "");
};

export const hasFinePointer = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const whenIdle = (fn: () => void, timeout = 1500): (() => void) => {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(fn, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = globalThis.setTimeout(fn, timeout);
  return () => globalThis.clearTimeout(id);
};

export const afterTouch = (fn: () => void, wait: number): (() => void) => {
  const events = ["pointerdown", "touchstart", "scroll"] as const;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const stop = () => {
    clearTimeout(timer);
    window.removeEventListener("load", arm);
    events.forEach((e) => window.removeEventListener(e, go));
  };
  const go = () => {
    stop();
    fn();
  };
  const arm = () => {
    timer = setTimeout(go, wait);
  };
  events.forEach((e) => window.addEventListener(e, go, { passive: true }));
  if (document.readyState === "complete") arm();
  else window.addEventListener("load", arm, { once: true });
  return stop;
};

export const canRunWebGL = (): boolean => {
  if (prefersReducedMotion() || isVeryLowData()) return false;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (memory !== undefined && memory <= 2) return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
};
