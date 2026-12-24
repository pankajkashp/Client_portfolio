"use client";

import { cn } from "@/lib/cn";
import { setSound, useSoundOn } from "@/lib/sound-pref";

export const SoundToggle = ({ className }: { className?: string }) => {
  const on = useSoundOn();

  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => setSound(!on)}
      className={cn("flex min-h-11 items-center gap-2 font-mono text-label uppercase text-paper-dim hover:text-paper", className)}
    >
      <span aria-hidden="true" className="flex h-3 items-end gap-[2px]">
        {[5, 9, 6, 11].map((h, i) => (
          <span key={i} className={cn("w-[2px] bg-current", on ? "opacity-100" : "opacity-40")} style={{ height: on ? h : 2 }} />
        ))}
      </span>
      Sound {on ? "on" : "off"}
    </button>
  );
};
