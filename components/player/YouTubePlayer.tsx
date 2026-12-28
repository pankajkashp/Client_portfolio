"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon, Timecode } from "@/components/ui";
import { cn } from "@/lib/cn";
import { videoController } from "@/lib/video-controller";
import { loadYouTube, YT_STATE, type YTPlayer } from "@/lib/youtube-api";
import { Control, FPS } from "./controls";

type YouTubePlayerProps = { id: string; videoId: string; title: string; poster?: string; className?: string; compact?: boolean };

const MUTE_AFTER_MS = 2000;
const STALLED_MS = 700;
const RETRY_AFTER_MS = 10000;
const RETRIES = 1;

const safe = (fn: () => void) => {
  try {
    fn();
  } catch {}
};

export const YouTubePlayer = ({ id, videoId, title, poster, className, compact = false }: YouTubePlayerProps) => {
  const wrap = useRef<HTMLDivElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let alive = true;
    let moved = false;
    let muteTimer = 0;
    let retryTimer = 0;
    const giveUp = () => {
      if (!alive) return;
      if (attempt < RETRIES) setAttempt(attempt + 1);
      else setError(true);
    };
    const playMuted = (p: YTPlayer, wait: number) => {
      window.clearTimeout(muteTimer);
      muteTimer = window.setTimeout(() => {
        if (moved || !alive) return;
        safe(() => {
          p.mute();
          p.playVideo();
          setMuted(true);
        });
      }, wait);
    };
    const target = document.createElement("div");
    host.appendChild(target);
    const stop = () => safe(() => player.current?.pauseVideo());
    retryTimer = window.setTimeout(() => !moved && giveUp(), RETRY_AFTER_MS);
    loadYouTube()
      .then((YT) => {
        if (!alive) return;
        new YT.Player(target, {
          videoId,
          host: "https://www.youtube-nocookie.com",
          playerVars: { autoplay: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, iv_load_policy: 3, playsinline: 1, modestbranding: 1, cc_load_policy: 0 },
          events: {
            onReady: (e) => {
              if (!alive) return safe(() => e.target.destroy());
              player.current = e.target;
              setDuration(e.target.getDuration());
              videoController.claim(id, stop);
              e.target.playVideo();
              playMuted(e.target, MUTE_AFTER_MS);
            },
            onStateChange: (e) => {
              if (!alive) return;
              const on = e.data === YT_STATE.PLAYING;
              if (on || e.data === YT_STATE.BUFFERING) window.clearTimeout(muteTimer);
              else if (!moved && player.current) playMuted(e.target, STALLED_MS);
              setPlaying(on);
              setEnded(e.data === YT_STATE.ENDED);
              if (on) {
                moved = true;
                setError(false);
                setStarted(true);
                setDuration(e.target.getDuration());
                if (videoController.activeId() !== id) videoController.claim(id, stop);
              }
            },
            onError: giveUp,
          },
        });
      })
      .catch(giveUp);
    return () => {
      alive = false;
      window.clearTimeout(muteTimer);
      window.clearTimeout(retryTimer);
      videoController.release(id);
      safe(() => player.current?.destroy());
      player.current = null;
      host.replaceChildren();
    };
  }, [id, videoId, attempt]);

  useEffect(() => {
    if (!playing) return;
    const poll = window.setInterval(() => {
      const p = player.current;
      if (!p) return;
      safe(() => {
        setTime(p.getCurrentTime());
        setMuted(p.isMuted());
      });
    }, 250);
    return () => window.clearInterval(poll);
  }, [playing]);

  const toggle = () => {
    const p = player.current;
    if (error) {
      setError(false);
      setAttempt((n) => n + 1);
      return;
    }
    if (!p) return;
    if (playing) p.pauseVideo();
    else {
      if (ended) p.seekTo(0, true);
      p.playVideo();
    }
  };
  const seek = (t: number) => {
    const p = player.current;
    if (!p || !Number.isFinite(t)) return;
    const next = Math.max(0, Math.min(duration || 0, t));
    p.seekTo(next, true);
    setTime(next);
  };
  const mute = () => {
    const p = player.current;
    if (!p) return;
    if (p.isMuted()) p.unMute();
    else p.mute();
    setMuted(!muted);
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
  const cover = !started || ended;

  return (
    <div ref={wrap} onKeyDown={onKey} className={cn("group/player relative grid grid-rows-[1fr_auto] bg-ink", className)}>
      <div className="relative min-h-0 overflow-hidden bg-ink">
        <div
          ref={mount}
          aria-hidden="true"
          className="absolute inset-0 [&_iframe]:pointer-events-none [&_iframe]:absolute [&_iframe]:left-0 [&_iframe]:top-[-72px] [&_iframe]:h-[calc(100%+144px)] [&_iframe]:w-full"
        />
        {cover && poster ? <Image src={poster} alt="" fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-contain" /> : null}
        <button type="button" onClick={toggle} aria-label={playing ? `Pause ${title}` : `Play ${title}`} className="absolute inset-0 grid place-content-center">
          {playing ? null : (
            <span className={cn("grid place-content-center rounded-full border border-paper/70 bg-ink/50 text-paper", compact ? "size-14" : "size-20")}>
              <Icon name="play" className="size-7" />
            </span>
          )}
        </button>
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
