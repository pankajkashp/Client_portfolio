"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { clockToTimecode } from "@/lib/timecode";

type TimecodeClockProps = { className?: string };

export const TimecodeClock = ({ className }: TimecodeClockProps) => {
  const [value, setValue] = useState("--:--:--:--");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => setValue(clockToTimecode(new Date()));
    tick();
    const id = window.setInterval(tick, reduce ? 1000 : 1000 / 12);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time aria-label="Local time" className={cn("font-mono tabular-nums tracking-[0.04em]", className)}>
      {value}
    </time>
  );
};
