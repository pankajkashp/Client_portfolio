"use client";

import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import type { HeroPhoto } from "@/lib/types";
import { ClapStandIn } from "./ClapStandIn";
import { HeroStage } from "./HeroStage";
import { ReelStandIn } from "./ReelStandIn";
import { Viewfinder } from "./Viewfinder";

const set = (el: HTMLElement, x: number, y: number) => {
  el.style.setProperty("--tx", x.toFixed(3));
  el.style.setProperty("--ty", y.toFixed(3));
};

export const HeroPortrait = ({ photo, className }: { photo: HeroPhoto; className?: string }) => {
  const root = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !root.current) return;
    const r = root.current.getBoundingClientRect();
    set(root.current, ((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  const leave = () => {
    if (root.current) set(root.current, 0, 0);
  };

  return (
    <div ref={root} onPointerMove={move} onPointerLeave={leave} className={cn("group relative [perspective:1200px]", className)}>
      <div className="absolute inset-0 transition-transform duration-500 ease-out [transform:translate3d(calc(var(--tx,0)*-8px),calc(var(--ty,0)*-6px),0)_rotateY(calc(var(--tx,0)*-4deg))_rotateX(calc(var(--ty,0)*3deg))] motion-reduce:transform-none">
        <Viewfinder className="size-full" />
      </div>
      {photo.src ? (
        <HeroStage portrait={photo.map && photo.relief ? { map: photo.map, relief: photo.relief } : null} className="size-full">
          <div className="pointer-events-none absolute -left-[14%] bottom-0 w-[128%] transition-transform duration-500 ease-out [transform:translate3d(calc(var(--tx,0)*14px),calc(var(--ty,0)*8px),0)] motion-reduce:transform-none">
            <Image
              src={photo.src}
              alt={photo.alt.replace(/^PLACEHOLDER:\s*/, "")}
              width={136}
              height={126}
              loading="eager"
              unoptimized
              className="dot-still h-auto w-full"
            />
          </div>
          <div aria-hidden="true" className="absolute -bottom-[6%] -left-[42%] hidden h-[58%] w-[70%] md:block">
            <ReelStandIn className="absolute left-[8%] top-[6%] w-[66%]" />
            <ClapStandIn className="absolute bottom-[6%] right-[2%] w-[50%] rotate-6" />
          </div>
        </HeroStage>
      ) : null}
    </div>
  );
};
