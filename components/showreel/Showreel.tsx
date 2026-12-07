import { FilmFrame, Icon, Label, Poster, Section, Tag, Timecode } from "@/components/ui";
import { site } from "@/lib/content";
import { CountUp } from "./CountUp";

export const Showreel = () => (
  <Section id="showreel" eyebrow="Showreel · 2026" title={<>The reel, <span className="accent">uncut.</span></>}>
    <div className="grid gap-10 md:grid-cols-12 md:gap-12">
      <FilmFrame active className="md:col-span-8">
        <button type="button" aria-label="Play showreel" data-cursor="play" className="group relative block w-full text-left">
          <Poster seed={0} aspect="16:9" frame="REEL 01" src={site.showreel.poster} sizes="(min-width: 768px) 66vw, 100vw" />
          <span className="absolute inset-0 grid place-content-center">
            <span className="grid size-20 place-content-center rounded-full border border-paper/70 bg-ink/40 text-paper transition-transform duration-200 group-hover:scale-105 md:size-24">
              <Icon name="play" className="size-7" />
            </span>
          </span>
          <span className="absolute bottom-4 right-4 flex items-center gap-3 font-mono text-label text-paper">
            <Timecode frames={0} className="tc-flicker" /> / <Timecode frames={24 * site.showreel.durationSeconds} />
          </span>
        </button>
      </FilmFrame>
      <dl className="grid grid-cols-3 gap-4 md:col-span-4 md:grid-cols-1 md:content-center md:gap-0">
        {site.stats.map((s) => (
          <div key={s.id} className="grid gap-2 border-t border-ink-line pt-4 md:py-7">
            <dt className="order-2 flex flex-wrap items-center gap-2">
              <Label>{s.label}</Label>
              {s.placeholder ? <Tag className="!px-1.5 !py-0.5 text-[10px]">Sample</Tag> : null}
            </dt>
            <dd className="order-1 font-mono text-[clamp(2.25rem,5vw,4rem)] font-medium leading-none tabular-nums text-paper">
              {s.placeholder ? "00" : <CountUp value={s.value} />}
              <span className="text-brass">{s.suffix}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
);
