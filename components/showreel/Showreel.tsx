import { FilmFrame, Label, Section, Tag } from "@/components/ui";
import { site } from "@/lib/content";
import { CountUp } from "./CountUp";
import { ReelPlayer } from "./ReelPlayer";

export const Showreel = () => (
  <Section id="showreel" eyebrow="Showreel · 2026" title={<>The reel, <span className="accent">uncut.</span></>}>
    <div className="grid gap-10 md:grid-cols-12 md:gap-12">
      <FilmFrame active className="md:col-span-8">
        <ReelPlayer reel={site.showreel} />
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
