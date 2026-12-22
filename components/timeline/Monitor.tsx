"use client";

import type { Ref, VideoHTMLAttributes } from "react";
import { Icon, Label, Poster, RecDot } from "@/components/ui";
import { setWorkParams } from "@/components/work/work-url";
import { cn } from "@/lib/cn";
import type { FilmShot } from "@/lib/reels";

export type Film = {
  id: string;
  title: string;
  label: string;
  seed: number;
  poster: { w640: string; w1280: string; alt: string } | null;
  mp4: string;
  shots: FilmShot[];
};

type MonitorProps = {
  film: Film;
  index: number;
  playing: boolean;
  shown: boolean;
  videoRef: Ref<HTMLVideoElement>;
  bind: VideoHTMLAttributes<HTMLVideoElement>;
  tcRef?: Ref<HTMLSpanElement>;
  onToggle: () => void;
  onStep: (dir: -1 | 1) => void;
  className?: string;
};

const TransportButton = ({ label, icon, onClick, pressed }: { label: string; icon: "prev" | "next" | "play" | "pause"; onClick: () => void; pressed?: boolean }) => (
  <button
    type="button"
    aria-label={label}
    aria-pressed={pressed}
    onClick={onClick}
    className="grid size-11 place-content-center border border-ink-line text-paper transition-colors duration-200 hover:border-brass hover:text-brass"
  >
    <Icon name={icon} className="size-4" />
  </button>
);

const pad = (n: number) => String(n).padStart(2, "0");

export const Monitor = ({ film, index, playing, shown, videoRef, bind, tcRef, onToggle, onStep, className }: MonitorProps) => (
  <div className={cn("grid gap-3", className)}>
    <div className="relative border border-ink-line bg-ink-raised p-2 md:p-3">
      <div className="relative aspect-video overflow-hidden bg-ink">
        <Poster seed={film.seed} aspect="16:9" src={film.poster} sizes="(min-width: 768px) 50vw, 100vw" className="!absolute inset-0 !aspect-auto size-full" />
        <video ref={videoRef} muted playsInline preload="none" aria-hidden="true" tabIndex={-1} {...bind} className={cn("absolute inset-0 size-full object-cover transition-opacity duration-300", shown ? "opacity-100" : "opacity-0")} />
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-ink/60 to-transparent" />
        <span className="absolute left-3 top-3 md:left-5 md:top-5">
          <RecDot label="Program" blink={false} />
        </span>
        <span className="absolute right-3 top-3 font-mono text-[10px] tracking-[0.14em] text-paper md:right-5 md:top-5">
          SHOT {pad(index + 1)}/{pad(film.shots.length)}
        </span>
        <span ref={tcRef} className="absolute bottom-3 right-3 bg-ink/70 px-2 py-1 font-mono text-label tabular-nums text-paper md:bottom-5 md:right-5">
          00:00:00:00
        </span>
      </div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <div className="grid min-w-0 gap-1">
        <span className="truncate font-display text-[1.375rem] font-extrabold uppercase leading-none md:text-[1.5rem]">{film.title}</span>
        <Label>{film.label}</Label>
      </div>
      <div className="flex items-center gap-1">
        <TransportButton label="Previous shot" icon="prev" onClick={() => onStep(-1)} />
        <TransportButton label={playing ? "Pause" : "Play"} icon={playing ? "pause" : "play"} onClick={onToggle} pressed={playing} />
        <TransportButton label="Next shot" icon="next" onClick={() => onStep(1)} />
        <button
          type="button"
          onClick={() => setWorkParams({ p: film.id }, "push")}
          className="ml-2 inline-flex min-h-11 items-center bg-brass px-4 font-mono text-label uppercase text-ink transition-colors duration-200 hover:bg-brass-deep"
        >
          Watch full
        </button>
      </div>
    </div>
  </div>
);
