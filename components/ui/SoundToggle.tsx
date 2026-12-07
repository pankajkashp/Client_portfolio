"use client";

import { useClientValue } from "@/lib/use-client-value";
import { cn } from "@/lib/cn";
import { tick } from "@/lib/sfx";

const KEY = "pu-sound";
const EVENT = "pu-sound-change";

export const SoundToggle = ({ className }: { className?: string }) => {
  const on = useClientValue(() => window.localStorage.getItem(KEY) === "on", false, (cb) => {
    window.addEventListener(EVENT, cb);
    window.addEventListener("storage", cb);
    return () => {
      window.removeEventListener(EVENT, cb);
      window.removeEventListener("storage", cb);
    };
  });

  const toggle = () => {
    window.localStorage.setItem(KEY, on ? "off" : "on");
    window.dispatchEvent(new Event(EVENT));
    tick();
  };

  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={toggle}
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
