import Image from "next/image";
import { FilmFrame, Grain, Label, Section, Slate } from "@/components/ui";
import { site } from "@/lib/content";
import { cn } from "@/lib/cn";
import type { Photo } from "@/lib/types";

const PhotoSlot = ({ photo, sizes, className }: { photo: Photo; sizes: string; className?: string }) => (
  <figure className={cn("relative grid grid-rows-[1fr_auto] gap-2", className)}>
    {photo.src ? (
      <div className="relative h-full min-h-40 overflow-hidden border border-paper/30 bg-ink-raised">
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
        <Grain opacity={0.08} />
      </div>
    ) : (
      <div role="img" aria-label={photo.alt} className="relative grid h-full min-h-40 place-content-center overflow-hidden border border-paper/30 bg-ink-raised p-2">
        <span className="font-mono text-label uppercase text-steel">Photo {photo.frame}</span>
        <Grain opacity={0.1} />
      </div>
    )}
    <figcaption className="flex justify-between font-mono text-[10px] tracking-[0.14em] text-brass">
      <span>{photo.frame}</span>
      <span className="text-steel">ISO 400</span>
    </figcaption>
  </figure>
);

export const About = () => (
  <Section id="about" eyebrow="About" title={<>Behind the <span className="accent">cut.</span></>}>
    <div className="grid gap-14 lg:grid-cols-12">
      <div className="grid grid-cols-6 gap-3 border border-ink-line bg-ink-raised/60 p-3 lg:col-span-7">
        <PhotoSlot photo={site.photos[0]} sizes="(min-width: 1024px) 56vw, 100vw" className="col-span-6 aspect-video" />
        {site.photos.slice(1).map((p) => (
          <PhotoSlot key={p.id} photo={p} sizes="(min-width: 1024px) 18vw, 33vw" className="col-span-2 aspect-square" />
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
