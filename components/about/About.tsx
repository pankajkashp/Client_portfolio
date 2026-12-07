import { FilmFrame, Grain, Label, Section, Slate } from "@/components/ui";
import { site } from "@/lib/content";
import { cn } from "@/lib/cn";

const PhotoSlot = ({ frame, alt, className }: { frame: string; alt: string; className?: string }) => (
  <figure className={cn("relative grid gap-2", className)}>
    <div role="img" aria-label={alt} className="relative grid h-full min-h-40 place-content-center overflow-hidden border border-paper/30 bg-ink-raised p-2">
      <span className="font-mono text-label uppercase text-steel">Photo {frame}</span>
      <Grain opacity={0.1} />
    </div>
    <figcaption className="flex justify-between font-mono text-[10px] tracking-[0.14em] text-brass">
      <span>{frame}</span>
      <span className="text-steel">ISO 400</span>
    </figcaption>
  </figure>
);

export const About = () => (
  <Section id="about" eyebrow="About" title={<>Behind the <span className="accent">cut.</span></>}>
    <div className="grid gap-14 lg:grid-cols-12">
      <div className="grid grid-cols-6 gap-3 border border-ink-line bg-ink-raised/60 p-3 lg:col-span-7">
        <PhotoSlot frame={site.photos[0].frame} alt={site.photos[0].alt} className="col-span-6 row-span-2 aspect-[4/3] md:col-span-4 md:aspect-auto" />
        {site.photos.slice(1).map((p) => (
          <PhotoSlot key={p.id} frame={p.frame} alt={p.alt} className="col-span-2 aspect-square" />
        ))}
      </div>
      <div className="grid content-start gap-10 lg:col-span-5">
        <div className="grid gap-5">
          {site.bio.map((line) => (
            <p key={line} className="text-body-l text-paper">
              {line}
            </p>
          ))}
        </div>
        <FilmFrame className="p-3">
          <Slate
            title={site.name}
            fields={[
              { label: "Role", value: "Editor · AI video" },
              { label: "Based in", value: site.basedIn },
              { label: "Time", value: site.timezone },
              { label: "Status", value: "Available" },
            ]}
          />
        </FilmFrame>
        <Label tone="brass">Pace first. Sound second. Then the one frame people keep.</Label>
      </div>
    </div>
  </Section>
);
