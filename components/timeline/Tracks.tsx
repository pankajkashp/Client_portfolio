import type { Ref } from "react";
import { Poster } from "@/components/ui";
import { cn } from "@/lib/cn";
import { framesToTimecode } from "@/lib/timecode";
import { secondsAt, type PlacedClip } from "./clips";

type TracksProps = {
  placed: PlacedClip[];
  width: number;
  active: number;
  contentRef: Ref<HTMLDivElement>;
  onPick: (i: number) => void;
};

const wave = (w: number, seed: number) => {
  const n = Math.max(Math.floor(w / 4), 2);
  return Array.from({ length: n }, (_, i) => {
    const h = Math.round((3 + Math.abs(Math.sin(i * 0.9 + seed) * Math.sin(i * 0.13 + seed * 2)) * 13) * 10) / 10;
    return `M${i * 4} ${(18 - h).toFixed(1)}V${(18 + h).toFixed(1)}`;
  }).join("");
};

const Head = ({ id }: { id: string }) => <span className="grid h-full w-14 shrink-0 place-content-center border-r border-ink-line bg-ink-raised font-mono text-label text-paper-dim">{id}</span>;

const Strip = ({ clip }: { clip: PlacedClip }) =>
  clip.poster ? (
    <span aria-hidden="true" className="absolute inset-0 bg-repeat-x opacity-75" style={{ backgroundImage: `url(${clip.poster.w640})`, backgroundSize: "auto 100%" }} />
  ) : (
    <span aria-hidden="true" className="absolute inset-0 flex opacity-70">
      {[0, 1, 2].map((k) => (
        <Poster key={k} seed={clip.seed + k} aspect="16:9" className="h-full flex-1 !aspect-auto" />
      ))}
    </span>
  );

export const Tracks = ({ placed, width, active, contentRef, onPick }: TracksProps) => {
  const ticks = Array.from({ length: Math.floor(width / 40) + 1 }, (_, i) => i * 40);
  return (
    <div className="flex">
      <div className="grid shrink-0 grid-rows-[28px_64px_64px_44px]">
        <span className="border-b border-r border-ink-line bg-ink-raised" />
        <div className="border-b border-ink-line">
          <Head id="V2" />
        </div>
        <div className="border-b border-ink-line">
          <Head id="V1" />
        </div>
        <Head id="A1" />
      </div>
      <div className="relative min-w-0 flex-1 overflow-hidden">
        <div ref={contentRef} className="grid grid-rows-[28px_64px_64px_44px] will-change-transform" style={{ width }}>
          <div aria-hidden="true" className="relative border-b border-ink-line">
            {ticks.map((x) => (
              <span key={x} className="absolute bottom-0 w-px bg-paper-dim/40" style={{ left: x, height: x % 200 === 0 ? 12 : 6 }}>
                {x % 200 === 0 ? <span className="absolute left-1.5 top-[-12px] whitespace-nowrap font-mono text-[10px] tabular-nums text-steel">{framesToTimecode(Math.round(secondsAt(placed, x)) * 24)}</span> : null}
              </span>
            ))}
          </div>
          {(["V2", "V1"] as const).map((track) => (
            <div key={track} className="relative border-b border-ink-line">
              {placed.map((c, i) =>
                c.track === track ? (
                  <button
                    key={c.id}
                    type="button"
                    data-clip={i}
                    aria-label={`${c.title}, ${c.label}. Load in monitor`}
                    aria-current={i === active ? "true" : undefined}
                    onClick={() => onPick(i)}
                    className={cn(
                      "absolute inset-y-[6px] overflow-hidden border bg-ink text-left transition-[border-color,filter] duration-200",
                      i === active ? "border-brass" : "border-brass/30 brightness-75 hover:brightness-100",
                    )}
                    style={{ left: c.x, width: c.width }}
                  >
                    <Strip clip={c} />
                    <span className="absolute inset-x-0 top-0 bg-ink/70 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-paper">{c.title}</span>
                  </button>
                ) : null,
              )}
            </div>
          ))}
          <div aria-hidden="true" className="relative">
            {placed.map((c, i) => (
              <span key={c.id} className={cn("absolute inset-y-[5px] overflow-hidden border", i === active ? "border-brass/70 bg-brass/10" : "border-brass/25 bg-brass/5")} style={{ left: c.x, width: c.width }}>
                <svg viewBox={`0 0 ${c.width} 36`} preserveAspectRatio="none" className="size-full">
                  <path d={wave(c.width, c.seed)} stroke="rgba(200,150,62,0.6)" strokeWidth="1.2" />
                </svg>
              </span>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[38%] w-0.5 bg-rec">
          <span className="absolute -left-[7px] top-0 h-3 w-4 bg-brass [clip-path:polygon(0_0,100%_0,100%_60%,50%_100%,0_60%)]" />
        </div>
      </div>
    </div>
  );
};
