const loaded = () =>
  document.readyState === "complete" ? Promise.resolve() : new Promise<void>((r) => window.addEventListener("load", () => r(), { once: true }));

export const pageReady = (): Promise<void> => Promise.all([document.fonts.ready, loaded()]).then(() => undefined);

export const within = (p: Promise<void>, ms: number): Promise<void> =>
  Promise.race([p, new Promise<void>((r) => window.setTimeout(r, Math.max(ms, 0)))]);
