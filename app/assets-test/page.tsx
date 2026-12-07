import type { Metadata } from "next";
import Image from "next/image";
import { LazyAssetsCanvas } from "@/components/assets-test/LazyAssetsCanvas";
import { Container, FilmFrame, Label, Poster } from "@/components/ui";
import { Specimen } from "@/components/styleguide/Specimen";
import { projects, site } from "@/lib/content";

export const metadata: Metadata = { title: "Assets test", robots: { index: false, follow: false } };

export default function AssetsTestPage() {
  return (
    <main id="main" className="pb-(--section-y)">
      <Container className="grid gap-4 py-14">
        <Label tone="brass">Phase 4 · assets</Label>
        <h1 className="text-display-l">
          Asset <span className="accent">check.</span>
        </h1>
        <p className="text-body-l text-paper-dim">Everything the site loads, in one place. Stand-ins are marked until real files arrive.</p>
      </Container>

      <Specimen id="three" index="01" title="Door hall + props">
        <LazyAssetsCanvas />
        <Label>Built in code · 0 KB model · walnut 37 KB · one canvas · frameloop demand</Label>
      </Specimen>

      <Specimen id="textures" index="02" title="Textures">
        <div className="grid gap-6 sm:grid-cols-2">
          <figure className="grid gap-2">
            <Image src="/textures/walnut-1k.webp" alt="Procedural walnut wood texture" width={1024} height={1024} className="aspect-square w-full border border-ink-line object-cover" />
            <figcaption>
              <Label>walnut-1k.webp · procedural · own work</Label>
            </figcaption>
          </figure>
          <figure className="grid gap-2">
            <div
              role="img"
              aria-label="Film grain tile repeated"
              className="aspect-square w-full border border-ink-line bg-ink-raised"
              style={{ backgroundImage: "url(/textures/grain-256.png)", backgroundSize: "256px" }}
            />
            <figcaption>
              <Label>grain-256.png · tiled · own work</Label>
            </figcaption>
          </figure>
        </div>
      </Specimen>

      <Specimen id="grain" index="03" title="Grain overlay">
        <div className="relative isolate overflow-hidden border border-ink-line">
          <Poster seed={0} aspect="16:9" />
          <span
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.08] mix-blend-overlay motion-safe:animate-[grain_0.5s_steps(4)_infinite]"
            style={{ backgroundImage: "url(/textures/grain-256.png)" }}
          />
          <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(12,11,10,0.32))]" />
        </div>
        <Label>Opacity 0.08 · overlay · steps at 8 fps · vignette 32% · off for reduced motion</Label>
      </Specimen>

      <Specimen id="posters" index="04" title="Posters">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {projects.map((p) => (
            <li key={p.id} className="grid gap-2">
              <FilmFrame className="p-1.5">
                <Poster seed={p.order} aspect={p.aspect} frame={String(p.order).padStart(2, "0")} label="Stand-in" />
              </FilmFrame>
              <Label>{p.id}</Label>
            </li>
          ))}
        </ul>
        <Label>Real posters: npm run assets -- --public → public/posters/{"{id}"}-640.webp, -1280.webp</Label>
      </Specimen>

      <Specimen id="photos" index="05" title="Photo frames">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {site.photos.map((p) => (
            <li key={p.id} className="grid gap-2">
              <div role="img" aria-label={p.alt} className="grid aspect-[4/5] place-content-center border border-paper/30 bg-ink-raised">
                <Label>Photo {p.frame}</Label>
              </div>
              <span className="font-mono text-[10px] tracking-[0.14em] text-brass">{p.frame}</span>
            </li>
          ))}
        </ul>
        <Label>Grade: warm shadows, lifted blacks, vignette · WebP 400 / 800 / 1600 · max 150 KB</Label>
      </Specimen>
    </main>
  );
}
