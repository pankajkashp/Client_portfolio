"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, Timecode } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { VideoSource } from "@/lib/types";
import { videoController } from "@/lib/video-controller";
import { attachSource } from "./attach";

type PlayerProps = {
  id: string;
  source: VideoSource;
  title: string;
  poster?: string;
  className?: string;
  compact?: boolean;
};

const FPS = 24;

const Control = ({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) => (
  <button type="button" aria-label={label} onClick={onClick} className="grid size-11 shrink-0 place-content-center text-paper transition-colors duration-200 hover:text-brass">
    {children}
  </button>
);

const YouTube = ({ id, videoId, title, className }: { id: string; videoId: string; title: string; className?: string }) => {
  const [on, setOn] = useState(true);
  useEffect(() => {
    videoController.claim(id, () => setOn(false));
    return () => videoController.release(id);
  }, [id]);
  return (
    <div className={cn("relative bg-ink", className)}>
      {on ? (
        <iframe
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="absolute inset-0 grid place-content-center text-paper" aria-label={`Play ${title}`}>
          <Icon name="play" className="size-10" />
        </button>
      )}
    </div>
  );
};

export const Player = ({ id, source, title, poster, className, compact = false }: PlayerProps) => {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el || source.kind === "youtube") return;
    let detach: (() => void) | null = null;
    const ctrl = new AbortController();
    void attachSource(el, source, ctrl.signal)
      .then((d) => {
        if (ctrl.signal.aborted) return d();
        detach = d;
        videoController.claim(id, () => el.pause());
        return el.play();
      })
      .catch(() => {
        if (!ctrl.signal.aborted && el.error) setError(true);
      });
    return () => {
      ctrl.abort();
      el.pause();
      detach?.();
      videoController.release(id);
    };
  }, [id, source]);

  if (source.kind === "youtube") return <YouTube id={id} videoId={source.id} title={title} className={className} />;

  const el = () => video.current;
  const toggle = () => {
    const v = el();
    if (!v) return;
    if (v.paused) {
      videoController.claim(id, () => v.pause());
      void v.play();
    } else v.pause();
  };
  const seek = (t: number) => {
    const v = el();
    if (v && Number.isFinite(t)) v.currentTime = Math.max(0, Math.min(duration || 0, t));
  };
  const mute = () => {
    const v = el();
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };
  const fullscreen = () => {
    const w = wrap.current;
    if (!w) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void w.requestFullscreen?.();
  };
  const onKey = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).tagName === "INPUT" && e.key.startsWith("Arrow")) return;
    const map: Record<string, () => void> = {
      " ": toggle,
      k: toggle,
      m: mute,
      f: fullscreen,
      ArrowRight: () => seek(time + 5),
      ArrowLeft: () => seek(time - 5),
    };
    const fn = map[e.key];
    if (!fn) return;
    e.preventDefault();
    fn();
  };

  return (
    <div ref={wrap} onKeyDown={onKey} className={cn("group/player relative grid bg-ink", className)}>
      <div className="relative min-h-0 bg-ink">
        <video
          ref={video}
          playsInline
          preload="none"
          poster={poster}
          aria-label={title}
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          onError={() => setError(true)}
          className="size-full object-contain"
        />
        {!playing ? (
          <button type="button" onClick={toggle} aria-label={`Play ${title}`} className="absolute inset-0 grid place-content-center">
            <span className={cn("grid place-content-center rounded-full border border-paper/70 bg-ink/50 text-paper", compact ? "size-14" : "size-20")}>
              <Icon name="play" className="size-7" />
            </span>
          </button>
        ) : null}
        {error ? <p className="absolute inset-x-0 bottom-4 text-center font-mono text-label uppercase text-paper">Video could not load. Try again later.</p> : null}
      </div>
      <div className="flex items-center gap-1 border-t border-ink-line bg-ink px-1">
        <Control label={playing ? "Pause" : "Play"} onClick={toggle}>
          <Icon name={playing ? "pause" : "play"} />
        </Control>
        <label className="relative mx-2 flex h-11 min-w-0 flex-1 items-center">
          <span className="sr-only">Seek</span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={1 / FPS}
            value={time}
            onChange={(e) => seek(Number(e.target.value))}
            className="player-scrub w-full"
            style={{ "--p": `${duration ? (time / duration) * 100 : 0}%` } as React.CSSProperties}
          />
        </label>
        {compact ? null : (
          <span className="shrink-0 font-mono text-label tabular-nums text-paper-dim">
            <Timecode frames={Math.floor(time * FPS)} /> / <Timecode frames={Math.floor(duration * FPS)} />
          </span>
        )}
        <Control label={muted ? "Unmute" : "Mute"} onClick={mute}>
          <Icon name={muted ? "muted" : "volume"} />
        </Control>
        <Control label="Fullscreen" onClick={fullscreen}>
          <Icon name="fullscreen" />
        </Control>
      </div>
    </div>
  );
};
