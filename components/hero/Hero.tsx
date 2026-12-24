import { FilmStrip } from "@/components/strip/FilmStrip";
import { Button, Icon, Label } from "@/components/ui";
import { clients, moreBrands, site } from "@/lib/content";
import { HeroPortrait } from "./HeroPortrait";

const trusted = clients.filter((c) => !c.placeholder).map((c) => c.name);
const linkedin = site.socials.find((s) => s.label === "LinkedIn");

export const Hero = () => (
  <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-16 lg:min-h-[100svh] lg:pt-18">
    <span aria-hidden="true" className="light-leak pointer-events-none absolute -inset-[10%] -z-10" />
    <HeroPortrait
      photo={site.heroPhoto}
      className="relative -z-10 h-[42svh] min-h-[300px] lg:absolute lg:bottom-[176px] lg:inset-x-0 lg:top-18 lg:h-auto"
    />

    <div className="relative mx-auto -mt-20 max-w-(--container) px-(--gutter) lg:mt-0 lg:flex lg:min-h-[calc(100svh-248px)] lg:items-center">
      <div className="grid gap-6 lg:gap-6 lg:py-6">
        <span className="hero-in" style={{ "--d": "0ms" } as React.CSSProperties}>
          <Label tone="brass">{site.name} · {site.basedIn}</Label>
        </span>
        <h1 id="hero-title" className="text-display-xl text-[clamp(3rem,18vw,9rem)] lg:text-[clamp(4rem,min(7.4vw,13.5svh),8.5rem)]">
          <span className="hero-line">
            <span className="hero-word" style={{ "--d": "80ms" } as React.CSSProperties}>
              Turning
            </span>
          </span>{" "}
          <span className="hero-line">
            <span className="hero-word" style={{ "--d": "180ms" } as React.CSSProperties}>
              potential
            </span>
          </span>{" "}
          <span className="hero-line">
            <span className="hero-word" style={{ "--d": "280ms" } as React.CSSProperties}>
              into <span className="accent">brands.</span>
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
        {linkedin ? (
          <a
            href={linkedin.url}
            target="_blank"
            rel="noreferrer"
            className="hero-in group/in inline-flex min-h-11 w-fit items-center gap-3 font-mono text-[0.8125rem] uppercase tracking-[0.14em] text-paper transition-colors hover:text-brass"
            style={{ "--d": "510ms" } as React.CSSProperties}
          >
            <span aria-hidden="true" className="grid size-7 place-items-center rounded-xs bg-paper font-display text-[1.125rem] font-extrabold normal-case leading-none tracking-normal text-ink transition-colors group-hover/in:bg-brass">
              in
            </span>
            <span className="border-b border-paper-dim pb-1 group-hover/in:border-brass">More on LinkedIn</span>
            <Icon name="arrow" className="size-4 -rotate-45 transition-transform group-hover/in:-translate-y-0.5 group-hover/in:translate-x-0.5" />
          </a>
        ) : null}
        {trusted.length ? (
          <div className="hero-in flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink-line pt-5" style={{ "--d": "560ms" } as React.CSSProperties}>
            <span className="font-mono text-label uppercase text-steel">Cut for</span>
            {trusted.map((name) => (
              <span key={name} className="font-display text-[1.25rem] font-bold uppercase tracking-wide text-paper-dim">
                {name}
              </span>
            ))}
            {moreBrands ? <span className="font-mono text-label uppercase text-brass">+{moreBrands} more</span> : null}
          </div>
        ) : null}
      </div>

    </div>

    <FilmStrip label="All videos. Click one to watch." slim className="hero-in mt-10 lg:mt-0" />
  </section>
);
