"use client";

import { useSyncExternalStore } from "react";
import { getLenis } from "@/lib/lenis";

export type WorkParams = { room: string | null; cat: string | null; format: string | null; p: string | null };

const EVENT = "pu:work-url";

const read = (): string => (typeof window === "undefined" ? "" : window.location.search);

const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(EVENT, cb);
  };
};

const parse = (search: string): WorkParams => {
  const q = new URLSearchParams(search);
  return { room: q.get("room"), cat: q.get("cat"), format: q.get("format"), p: q.get("p") };
};

export const useWorkParams = (): WorkParams => parse(useSyncExternalStore(subscribe, read, () => ""));

export const setWorkParams = (next: Partial<WorkParams>, mode: "push" | "replace" = "replace") => {
  const url = new URL(window.location.href);
  Object.entries(next).forEach(([k, v]) => {
    if (v) url.searchParams.set(k, v);
    else url.searchParams.delete(k);
  });
  const href = `${url.pathname}${url.search}${url.hash}`;
  if (mode === "push") window.history.pushState(window.history.state, "", href);
  else window.history.replaceState(window.history.state, "", href);
  window.dispatchEvent(new Event(EVENT));
};

export const goToWork = (cat: string | null) => {
  setWorkParams({ cat, p: null });
  const target = document.getElementById("work");
  if (!target) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(target, { offset: -72 });
  else target.scrollIntoView({ behavior: "smooth" });
};
