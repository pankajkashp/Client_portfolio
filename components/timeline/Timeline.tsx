import { Container, Icon, Label, Poster, RecDot, Timecode } from "@/components/ui";
import { categoryLabels, projects } from "@/lib/content";
import { cn } from "@/lib/cn";

const clipWidth = (sec: number) => Math.round(Math.min(Math.max(Math.sqrt(sec) * 26, 120), 420));

const Transport = () => (
  <div className="flex items-center gap-1">
    {(["prev", "play", "next"] as const).map((n) => (
      <button key={n} type="button" aria-label={n === "play" ? "Play" : n === "prev" ? "Previous clip" : "Next clip"} className="grid size-11 place-content-center border border-ink-line text-paper hover:border-brass hover:text-brass">
        <Icon name={n} className="size-4" />
      </button>
    ))}
  </div>
);

const Monitor = ({ index }: { index: number }) => {
  const p = projects[index];
  return (
    <div className="grid gap-3">
      <div className="relative border border-ink-line bg-ink-raised p-2 md:p-3">
        <Poster seed={p.order} aspect="16:9" />
        <span aria-hidden="true" className="absolute inset-[8%] border border-dashed border-paper/20" />
        <span aria-hidden="true" className="absolute inset-[13%] border border-dashed border-paper/12" />
        <span className="absolute left-4 top-4 md:left-6 md:top-6">
          <RecDot label="Program" blink={false} />
        </span>
        <span className="absolute bottom-4 right-4 font-mono text-label tabular-nums text-paper md:bottom-6 md:right-6">
          <Timecode frames={24 * 47 + 12} />
        </span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <div className="grid gap-1">
          <span className="font-display text-[1.5rem] font-extrabold uppercase leading-none">{p.title}</span>
          <Label>
            {categoryLabels[p.category]} · {p.year}
          </Label>
        </div>
        <Transport />
      </div>
    </div>
  );
};

export const Timeline = () => {
  const v1 = projects.filter((_, i) => i % 2 === 0);
  const v2 = projects.filter((_, i) => i % 2 === 1);
  return (
    <section id="timeline" aria-labelledby="timeline-title" className="border-y border-ink-line bg-ink py-(--section-y)">
      <Container className="grid gap-10">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="grid gap-4">
            <Label tone="brass">The cut</Label>
            <h2 id="timeline-title" className="text-h2">
              Scrub the <span className="accent">timeline.</span>
            </h2>
          </div>
          <Label className="hidden md:inline">Drag to scrub · Space to play · ← → step</Label>
        </header>

        <div className="hidden gap-8 md:grid">
          <div className="mx-auto w-full max-w-[880px]">
            <Monitor index={4} />
          </div>
          <div className="relative overflow-hidden border border-ink-line bg-ink-raised">
            <div aria-hidden="true" className="flex h-8 items-end border-b border-ink-line pl-14">
              {Array.from({ length: 48 }, (_, i) => (
                <span key={i} className="relative h-full flex-1 border-l border-ink-line">
                  {i % 6 === 0 ? (
                    <span className="absolute left-1 top-1 font-mono text-[10px] tabular-nums text-steel">00:0{Math.floor(i / 6)}:00</span>
                  ) : null}
                  <span className={cn("absolute bottom-0 left-0 w-px bg-paper-dim/40", i % 6 === 0 ? "h-3" : "h-1.5")} />
                </span>
              ))}
            </div>
            {[
              { id: "V2", clips: v2, offset: 180 },
              { id: "V1", clips: v1, offset: 0 },
            ].map((track) => (
              <div key={track.id} className="flex h-20 items-center border-b border-ink-line">
                <span className="grid h-full w-14 shrink-0 place-content-center border-r border-ink-line font-mono text-label text-paper-dim">{track.id}</span>
                <div className="flex h-full items-center gap-1 px-1" style={{ paddingLeft: track.offset }}>
                  {track.clips.map((c) => (
                    <div key={c.id} className="relative h-[84%] shrink-0 overflow-hidden border border-brass/40 bg-ink" style={{ width: clipWidth(c.durationSec) }}>
                      <div className="flex h-full">
                        {[0, 1, 2, 3].map((k) => (
                          <Poster key={k} seed={c.order + k} aspect="16:9" className="h-full !aspect-auto flex-1 opacity-70" />
                        ))}
                      </div>
                      <span className="absolute left-2 top-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-paper">{c.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex h-12 items-center">
              <span className="grid h-full w-14 shrink-0 place-content-center border-r border-ink-line font-mono text-label text-paper-dim">A1</span>
              <svg aria-hidden="true" viewBox="0 0 1200 40" preserveAspectRatio="none" className="h-8 flex-1 px-1">
                <path
                  d={`M0 20 ${Array.from({ length: 300 }, (_, i) => `L${i * 4} ${20 + Math.sin(i * 0.7) * Math.sin(i * 0.05) * 15}`).join(" ")}`}
                  fill="none"
                  stroke="rgba(200,150,62,0.55)"
                  strokeWidth="1"
                />
              </svg>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute bottom-0 top-0 left-[41%] w-0.5 bg-rec">
              <span className="absolute -left-[7px] top-0 h-3 w-4 bg-brass [clip-path:polygon(0_0,100%_0,100%_60%,50%_100%,0_60%)]" />
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:hidden">
          <div className="sticky top-16 z-10 -mx-(--gutter) bg-ink px-(--gutter) pb-4 pt-2">
            <Monitor index={4} />
          </div>
          <ol className="grid border-t border-ink-line">
            {projects.slice(0, 6).map((p, i) => (
              <li key={p.id}>
                <button type="button" aria-current={i === 4 ? "true" : undefined} className={cn("grid w-full grid-cols-[72px_1fr_auto] items-center gap-4 border-b border-ink-line py-3 text-left", i === 4 && "bg-ink-raised")}>
                  <Poster seed={p.order} aspect="16:9" />
                  <span className="grid gap-1">
                    <span className="font-display text-[1.125rem] font-bold uppercase leading-none">{p.title}</span>
                    <Label>{categoryLabels[p.category]}</Label>
                  </span>
                  <span className="pr-2 font-mono text-label tabular-nums text-paper-dim">
                    <Timecode frames={p.durationSec * 24} />
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
};
