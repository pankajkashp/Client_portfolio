import { FilmStrip } from "@/components/strip/FilmStrip";
import { Button, Label } from "@/components/ui";
import { clients, site } from "@/lib/content";
import { HeroBackdrop } from "./HeroBackdrop";
import { HeroPortrait } from "./HeroPortrait";

const trusted = clients.filter((c) => !c.placeholder).map((c) => c.name);

export const Hero = () => (
  <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-16 md:min-h-[100svh] md:pt-18">
    <span aria-hidden="true" className="light-leak pointer-events-none absolute -inset-[10%] -z-10" />
    <HeroBackdrop />

    <div className="relative mx-auto grid max-w-(--container) gap-8 px-(--gutter) md:min-h-[calc(100svh-304px)] md:pt-6 md:grid-cols-12 md:items-center md:gap-10">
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
          <Button href="#work">Watch the work</Button>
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

      <div className="relative order-first md:order-none md:col-span-6">
        <div className="hero-in relative mx-auto mt-12 aspect-[4/4.4] w-[74%] md:mr-0 md:mt-0 md:aspect-[4/4.4] md:w-[76%]" style={{ "--d": "120ms" } as React.CSSProperties}>
          <span aria-hidden="true" className="absolute -inset-3 hidden border border-brass/25 md:block" />
          <span aria-hidden="true" className="absolute -right-3 -top-8 hidden font-mono text-label uppercase text-steel md:block">
            Frame 00 · A-cam
          </span>
          <HeroPortrait photo={site.heroPhoto} className="size-full" />
        </div>
      </div>
    </div>

    <FilmStrip label="All videos. Click one to watch." slim className="hero-in mt-10 md:mt-14" />
  </section>
);
