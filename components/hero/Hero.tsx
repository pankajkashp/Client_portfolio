import { Button, Grain, Label, Poster, Timecode } from "@/components/ui";
import { categories, categoryLabels, clients, site } from "@/lib/content";
import { ClapStandIn } from "./ClapStandIn";
import { HeroChips } from "./HeroChips";
import { HeroLoop } from "./HeroLoop";
import { HeroStage } from "./HeroStage";
import { ReelStandIn } from "./ReelStandIn";
import { Viewfinder } from "./Viewfinder";

const trusted = clients.filter((c) => !c.placeholder).map((c) => c.name);
const ticker = categories.map((c) => categoryLabels[c]);

export const Hero = () => (
  <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-16 md:min-h-[100svh] md:pt-18">
    <span aria-hidden="true" className="light-leak pointer-events-none absolute -inset-[10%] -z-10" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 hidden md:block">
      <Poster seed={3} aspect="16:9" src={site.showreel.poster} sizes="100vw" className="!absolute inset-0 !aspect-auto size-full opacity-30" />
      {site.showreel.preview ? <HeroLoop sources={site.showreel.preview} /> : null}
      <span className="absolute inset-0 bg-[radial-gradient(120%_90%_at_70%_40%,transparent_20%,var(--ink)_78%)]" />
      <span className="absolute inset-0 bg-[radial-gradient(40%_40%_at_82%_20%,rgba(200,150,62,0.12),transparent_70%),radial-gradient(30%_30%_at_10%_90%,rgba(229,55,45,0.06),transparent_70%)]" />
      <Grain opacity={0.08} />
    </div>
    <span aria-hidden="true" className="hero-beam pointer-events-none absolute -top-[20%] right-[12%] -z-10 hidden h-[140%] w-[34%] md:block" />

    <div className="relative mx-auto grid max-w-(--container) gap-8 px-(--gutter) md:min-h-[calc(100svh-230px)] md:pt-6 md:grid-cols-12 md:items-center md:gap-10">
      <div className="relative z-10 grid gap-7 pb-10 md:col-span-6 md:pb-0">
        <span className="hero-in" style={{ "--d": "0ms" } as React.CSSProperties}>
          <Label tone="brass">Video editor · AI video · {site.basedIn}</Label>
        </span>
        <h1 id="hero-title" className="text-display-xl md:text-[clamp(4.5rem,8.6vw,9.5rem)]">
          <span className="hero-line">
            <span className="hero-word" style={{ "--d": "80ms" } as React.CSSProperties}>
              Cut to the
            </span>
          </span>{" "}
          <span className="hero-line">
            <span className="hero-word accent" style={{ "--d": "220ms" } as React.CSSProperties}>
              feeling.
            </span>
          </span>
        </h1>
        <p className="hero-in text-body-l text-paper-dim" style={{ "--d": "360ms" } as React.CSSProperties}>
          {site.subline}
        </p>
        <div className="hero-in flex flex-wrap gap-4" style={{ "--d": "460ms" } as React.CSSProperties}>
          <Button href="#showreel">Watch the reel</Button>
          <Button href="#contact" variant="ghost">
            Book a project
          </Button>
        </div>
        {trusted.length ? (
          <div className="hero-in flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink-line pt-5" style={{ "--d": "560ms" } as React.CSSProperties}>
            <span className="font-mono text-label uppercase text-steel">Cut for</span>
            {trusted.map((name) => (
              <span key={name} className="font-display text-[1.25rem] font-bold uppercase tracking-wide text-paper-dim">
                {name}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <HeroChips />
      <div className="relative order-first md:order-none md:col-span-6">
        <div className="hero-in relative ml-auto aspect-[4/4.4] w-full md:aspect-[4/4.4] md:w-[76%]" style={{ "--d": "120ms" } as React.CSSProperties}>
          <span aria-hidden="true" className="absolute -inset-3 hidden border border-brass/25 md:block" />
          <span aria-hidden="true" className="absolute -right-3 -top-8 hidden font-mono text-label uppercase text-steel md:block">
            Frame 00 · A-cam
          </span>
          <Viewfinder photo={site.heroPhoto} className="size-full" />
        </div>
        <div aria-hidden="true" className="absolute -bottom-[6%] -left-[10%] hidden h-[58%] w-[58%] md:block">
          <span className="absolute inset-x-[10%] bottom-[2%] h-6 rounded-[50%] bg-ink/80 blur-xl" />
          <HeroStage className="size-full">
            <ReelStandIn className="absolute left-[8%] top-[6%] w-[70%]" />
            <ClapStandIn className="absolute bottom-[6%] right-[2%] w-[52%] rotate-6" />
          </HeroStage>
        </div>
      </div>
    </div>

    <div className="hero-in mt-6 md:mt-0" style={{ "--d": "700ms" } as React.CSSProperties}>
      <div className="mx-auto hidden max-w-(--container) items-center gap-4 px-(--gutter) pb-4 md:flex">
        <span className="hero-scroll relative h-10 w-px overflow-hidden bg-ink-line" />
        <Label>
          Scroll · <Timecode frames={0} />
        </Label>
      </div>
      <div className="relative overflow-hidden border-y border-ink-line py-3">
        <p className="sr-only">{ticker.join(", ")}</p>
        <div aria-hidden="true" className="flex w-max animate-[marquee_38s_linear_infinite] gap-10 motion-reduce:animate-none">
          {[0, 1, 2, 3].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-10">
              {ticker.map((t) => (
                <span key={`${copy}-${t}`} className="flex items-center gap-10">
                  <span className="hero-outline font-display text-h2 font-extrabold uppercase">{t}</span>
                  <span className="size-2 rounded-full bg-rec" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
