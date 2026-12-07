import { Button, FilmFrame, Grain, Label, Poster, RecDot, Timecode } from "@/components/ui";
import { site } from "@/lib/content";
import { ClapStandIn } from "./ClapStandIn";
import { ReelStandIn } from "./ReelStandIn";

export const Hero = () => (
  <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-16 md:min-h-[100svh] md:pt-18">
    <div aria-hidden="true" className="absolute inset-0 -z-10 hidden md:block">
      <Poster seed={2} aspect="16:9" className="!absolute inset-0 size-full opacity-40" />
      <span className="absolute inset-0 bg-[radial-gradient(120%_90%_at_70%_40%,transparent_20%,var(--ink)_78%)]" />
      <span className="absolute inset-0 bg-[radial-gradient(40%_40%_at_82%_20%,rgba(200,150,62,0.10),transparent_70%),radial-gradient(30%_30%_at_10%_90%,rgba(229,55,45,0.06),transparent_70%)]" />
      <Grain opacity={0.08} />
    </div>

    <div className="relative md:hidden">
      <Poster seed={4} aspect="1:1" priority className="w-full" />
      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-transparent via-ink/30 to-ink" />
    </div>

    <div className="mx-auto grid max-w-(--container) gap-10 px-(--gutter) md:min-h-[calc(100svh-72px)] md:grid-cols-12 md:items-center">
      <div className="relative z-10 -mt-28 grid gap-7 md:col-span-7 md:mt-0">
        <Label tone="brass">Video editor · AI video · {site.basedIn}</Label>
        <h1 id="hero-title" className="text-display-xl">
          Cut to the <span className="accent">feeling.</span>
        </h1>
        <p className="text-body-l text-paper-dim">{site.subline}</p>
        <div className="flex flex-wrap gap-4">
          <Button href="#showreel">
            Watch the reel
          </Button>
          <Button href="#contact" variant="ghost">
            Book a project
          </Button>
        </div>
      </div>

      <div aria-hidden="true" className="relative h-[60svh] md:col-span-5 md:h-[70svh]">
        <ReelStandIn className="absolute left-[8%] top-[10%] w-[66%] md:left-[4%] md:top-[6%] md:w-[72%]" />
        <ClapStandIn className="absolute bottom-[8%] right-[2%] hidden w-[54%] rotate-6 md:block" />
        <span className="absolute inset-x-[10%] bottom-[2%] h-6 rounded-[50%] bg-ink/80 blur-xl" />
      </div>
    </div>

    <div className="mx-auto hidden max-w-(--container) items-end justify-between px-(--gutter) pb-8 md:flex">
      <div className="flex items-center gap-4">
        <span className="h-10 w-px bg-paper-dim" />
        <Label>
          Scroll · <Timecode frames={0} />
        </Label>
      </div>
      <FilmFrame active className="w-56 p-2">
        <div className="relative">
          <Poster seed={2} aspect="1:1" frame="07A" />
          <div className="absolute left-3 top-3">
            <RecDot label="REC" />
          </div>
        </div>
        <Label className="mt-2 block">Piyush · portrait</Label>
      </FilmFrame>
    </div>
  </section>
);
