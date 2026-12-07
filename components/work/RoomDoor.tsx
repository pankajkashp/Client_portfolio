"use client";

import { useEffect, useRef, useState } from "react";
import { DoorStandIn } from "@/components/doors/DoorStandIn";
import { Label } from "@/components/ui";
import { cn } from "@/lib/cn";
import { categoryLabels } from "@/lib/content";
import { posterFor, previewFor } from "@/lib/media";
import { doorOpen } from "@/lib/sfx";
import type { Project, RoomInfo } from "@/lib/types";
import { DoorClipPlayer } from "./DoorClipPlayer";
import { usePreview } from "./use-preview";

type RoomDoorProps = {
  room: RoomInfo;
  projects: Project[];
  onEnter: () => void;
  onPick: (door: Element | null, opened: boolean) => void;
};

const DWELL_MS = 900;

export const RoomDoor = ({ room, projects, onEnter, onPick }: RoomDoorProps) => {
  const [hover, setHover] = useState(false);
  const [arming, setArming] = useState(false);
  const intent = useRef(0);
  const fired = useRef(false);
  const inRoom = projects.filter((p) => room.categories.includes(p.category));
  const first = inRoom[0];
  const preview = first && !room.clip ? previewFor(first) : null;
  const { on, playing, card, video, start, stop } = usePreview(`room-${room.id}`, preview);

  useEffect(() => () => window.clearTimeout(intent.current), []);

  return (
    <button
      ref={card as React.RefObject<HTMLButtonElement | null>}
      type="button"
      aria-label={`Enter ${room.title} ${room.accent}: ${room.categories.map((c) => categoryLabels[c]).join(", ")}. ${inRoom.length} films.`}
      data-cursor="open"
      onPointerEnter={() => {
        setHover(true);
        start();
        doorOpen();
        onEnter();
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || fired.current || intent.current) return;
        const el = e.currentTarget;
        setArming(true);
        intent.current = window.setTimeout(() => {
          fired.current = true;
          setArming(false);
          onPick(el.querySelector("[data-door]"), true);
        }, DWELL_MS);
      }}
      onPointerLeave={() => {
        setHover(false);
        setArming(false);
        window.clearTimeout(intent.current);
        intent.current = 0;
        fired.current = false;
        stop();
      }}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onClick={(e) => {
        window.clearTimeout(intent.current);
        setArming(false);
        fired.current = true;
        const wasOpen = hover;
        setHover(true);
        doorOpen();
        onPick(e.currentTarget.querySelector("[data-door]"), wasOpen);
      }}
      className="group relative grid w-[clamp(150px,43vw,260px)] justify-items-center gap-8 text-center md:w-[clamp(220px,20vw,310px)]"
    >
      <div aria-hidden="true" className="relative w-full origin-bottom transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transform-none">
        <span className="absolute -inset-x-[30%] -bottom-[6%] h-[14%] rounded-[50%] bg-brass/25 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
        {room.clip ? (
          <DoorClipPlayer clip={room.clip} open={hover} alt="" />
        ) : (
          <DoorStandIn
            index={room.door}
            number={room.number}
            title=""
            open={hover}
            seed={first?.order ?? 1}
            aspect={first?.aspect ?? "16:9"}
            poster={first ? posterFor(first) : null}
            inside={
              on && preview ? (
                <video ref={video} muted loop playsInline preload="none" tabIndex={-1} className={cn("absolute inset-0 size-full object-cover transition-opacity duration-500", playing ? "opacity-100" : "opacity-0")} />
              ) : null
            }
          />
        )}
      </div>
      <span aria-hidden="true" className="-mt-6 block h-px w-full bg-ink-line">
        <span className={cn("block h-full origin-left bg-brass", arming ? "scale-x-100 transition-transform duration-[900ms] ease-linear" : "scale-x-0")} />
      </span>
      <span className="grid justify-items-center gap-3">
        <Label tone="brass">
          Room {room.number} · {inRoom.length} films
        </Label>
        <span className="font-display text-[clamp(1.6rem,2.6vw,2.5rem)] font-extrabold uppercase leading-[0.9] text-paper-dim transition-colors group-hover:text-paper">
          {room.title} <span className="accent normal-case">{room.accent}</span>
        </span>
        <span className="font-mono text-label uppercase text-steel">{room.categories.map((c) => categoryLabels[c]).join(" · ")}</span>
        <span className="mt-1 inline-flex min-h-6 items-center gap-2 font-mono text-label uppercase text-brass">{arming ? "Opening…" : "Step inside →"}</span>
      </span>
    </button>
  );
};
