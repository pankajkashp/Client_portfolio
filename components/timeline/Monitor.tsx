"use client";

import type { Ref } from "react";
import { Icon, Label, Poster, RecDot } from "@/components/ui";
import { setWorkParams } from "@/components/work/work-url";
import { cn } from "@/lib/cn";
import { framesToTimecode } from "@/lib/timecode";
import type { TimelineClip } from "./clips";
import { MonitorVideo } from "./MonitorVideo";

type MonitorProps = {
  clip: TimelineClip;
  index: number;
  count: number;
  videoId: string;
  playing: boolean;
  live: boolean;
  timecode: string;
  tcRef?: Ref<HTMLSpanElement>;
  onToggle: () => void;
  onStep: (dir: -1 | 1) => void;
  onStolen: () => void;
  className?: string;
};

const frameBox = { "16:9": "aspect-video w-full", "9:16": "aspect-[9/16] h-full", "1:1": "aspect-square h-full" } as const;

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

export const Monitor = ({ clip, index, count, videoId, playing, live, timecode, tcRef, onToggle, onStep, onStolen, className }: MonitorProps) => (
  <div className={cn("grid gap-3", className)}>
    <div className="relative border border-ink-line bg-ink-raised p-2 md:p-3">
      <div className="relative grid aspect-video place-items-center overflow-hidden bg-ink">
        <div className={cn("relative max-h-full max-w-full overflow-hidden", frameBox[clip.aspect])}>
          <Poster seed={clip.seed} aspect={clip.aspect} src={clip.poster} sizes="(min-width: 768px) 50vw, 100vw" className="!absolute inset-0 !aspect-auto size-full" />
          {live && playing && clip.preview ? <MonitorVideo key={clip.id} id={videoId} sources={clip.preview} onStolen={onStolen} /> : null}
        </div>
        <span aria-hidden="true" className="pointer-events-none absolute inset-[6%] border border-dashed border-paper/20" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-[11%] border border-dashed border-paper/10" />
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-4 w-px -translate-1/2 bg-paper/30" />
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-px w-4 -translate-1/2 bg-paper/30" />
        <span className="absolute left-3 top-3 md:left-5 md:top-5">
          <RecDot label="Program" blink={false} />
        </span>
        <span className="absolute right-3 top-3 font-mono text-[10px] tracking-[0.14em] text-paper-dim md:right-5 md:top-5">
          CLIP {String(index + 1).padStart(2, "0")}/{String(count).padStart(2, "0")}
        </span>
        <span ref={tcRef} className="absolute bottom-3 right-3 font-mono text-label tabular-nums text-paper md:bottom-5 md:right-5">
          {timecode}
        </span>
      </div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <div className="grid min-w-0 gap-1" aria-live="polite">
        <span className="truncate font-display text-[1.375rem] font-extrabold uppercase leading-none md:text-[1.5rem]">{clip.title}</span>
        <Label>
          {clip.label} · {framesToTimecode(clip.durationSec * 24)}
        </Label>
      </div>
      <div className="flex items-center gap-1">
        <TransportButton label="Previous clip" icon="prev" onClick={() => onStep(-1)} />
        <TransportButton label={playing ? "Pause preview" : "Play preview"} icon={playing ? "pause" : "play"} onClick={onToggle} pressed={playing} />
        <TransportButton label="Next clip" icon="next" onClick={() => onStep(1)} />
        <button
          type="button"
          onClick={() => setWorkParams({ p: clip.id }, "push")}
          className="ml-2 inline-flex min-h-11 items-center border border-brass px-4 font-mono text-label uppercase text-brass transition-colors duration-200 hover:bg-brass hover:text-ink"
        >
          Watch full
        </button>
      </div>
    </div>
  </div>
);
