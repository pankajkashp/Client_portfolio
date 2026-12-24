"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { afterTouch, canRunWebGL, whenIdle } from "@/lib/env";

const HeroScene = lazy(() => import("@/components/three/HeroScene").then((m) => ({ default: m.HeroScene })));

export const HeroStage = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const root = useRef<HTMLDivElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [near, setNear] = useState(true);
  const [compact, setCompact] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const start = () => {
      if (!canRunWebGL()) return;
      setCompact(small);
      setAllowed(true);
    };
    const cancel = small ? afterTouch(start, 4000) : whenIdle(start, 2000);
    const io = new IntersectionObserver(
      ([entry]) => {
        setNear(entry.isIntersecting);
        if (!entry.isIntersecting) setReady(false);
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(el);
    return () => {
      cancel();
      io.disconnect();
    };
  }, []);

  const live = allowed && near;

  return (
    <div ref={root} className={cn("relative", className)} data-hero-3d={live && ready ? "on" : "off"}>
      <div className={cn("absolute inset-0 transition-opacity duration-700", live && ready ? "opacity-0" : "opacity-100")}>{children}</div>
      {live ? (
        <Suspense fallback={null}>
          <div aria-hidden="true" className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
            <HeroScene compact={compact} onReady={() => setReady(true)} />
          </div>
        </Suspense>
      ) : null}
    </div>
  );
};
