"use client";

import { useState } from "react";
import { Player } from "@/components/player/Player";
import { Icon, LoopVideo, Poster, Timecode } from "@/components/ui";
import type { Showreel } from "@/lib/types";

const Face = ({ reel, label }: { reel: Showreel; label: string }) => (
  <>
    <span aria-hidden="true">
      <Poster seed={0} aspect="16:9" frame="REEL 01" src={reel.poster} sizes="(min-width: 768px) 66vw, 100vw" />
      {reel.preview ? <LoopVideo id="showreel-loop" sources={reel.preview} /> : null}
    </span>
    <span aria-hidden="true" className="absolute inset-0 grid place-content-center">
      <span className="grid size-20 place-content-center rounded-full border border-paper/70 bg-ink/40 text-paper transition-transform duration-200 group-hover:scale-105 md:size-24">
        <Icon name="play" className="size-7" />
      </span>
    </span>
    <span className="absolute bottom-4 left-4 font-mono text-label uppercase text-paper">{label}</span>
    <span aria-hidden="true" className="absolute bottom-4 right-4 flex items-center gap-3 font-mono text-label text-paper">
      <Timecode frames={0} className="tc-flicker" /> / <Timecode frames={24 * reel.durationSeconds} />
    </span>
  </>
);

export const ReelPlayer = ({ reel }: { reel: Showreel }) => {
  const [on, setOn] = useState(false);
  if (!reel.videoId)
    return (
      <a href="#work" data-cursor="play" className="group relative block w-full">
        <Face reel={reel} label="See the work ↓" />
      </a>
    );
  if (on) return <Player id="showreel" source={{ kind: "youtube", id: reel.videoId }} title="Showreel" poster={reel.poster?.w1280} className="aspect-video w-full" />;
  return (
    <button type="button" aria-label="Play showreel" data-cursor="play" onClick={() => setOn(true)} className="group relative block w-full text-left">
      <Face reel={reel} label="Play reel" />
    </button>
  );
};
