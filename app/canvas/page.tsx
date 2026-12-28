import type { Metadata } from "next";
import { ScaledFrame } from "@/components/canvas/ScaledFrame";
import { Container, Label, RecDot, Timecode } from "@/components/ui";
import { canvasFrames } from "@/lib/canvas-frames";

export const metadata: Metadata = { title: "Design canvas", robots: { index: false, follow: false } };

const Note = ({ k, v }: { k: string; v: string }) => (
  <div className="grid gap-1 border-t border-ink-line pt-2">
    <dt>
      <Label tone="brass">{k}</Label>
    </dt>
    <dd className="font-mono text-[0.75rem] leading-relaxed text-paper-dim">{v}</dd>
  </div>
);

export default function CanvasPage() {
  return (
    <main id="main" className="pb-24">
      <header className="sticky top-0 z-10 border-b border-ink-line bg-ink">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
          <span className="flex items-center gap-3">
            <RecDot />
            <Timecode frames={0} className="text-label" />
          </span>
          <Label>Design canvas · Phase 3 · desktop 1440 / mobile 390 · static</Label>
        </Container>
      </header>
      <Container className="grid gap-4 py-14">
        <Label tone="brass">For approval</Label>
        <h1 className="text-display-l">
          The <span className="accent">canvas.</span>
        </h1>
        <p className="text-body-l text-paper-dim">
          Every section, desktop and mobile, side by side. 3D is shown as stand-ins. Posters are art-directed placeholders until real frames arrive. SAMPLE tags never ship.
        </p>
      </Container>
      <div className="grid gap-20">
        {canvasFrames.map((f) => (
          <section key={f.id} aria-labelledby={`cf-${f.id}`} className="border-t border-ink-line pt-8">
            <Container className="grid gap-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h2 id={`cf-${f.id}`} className="text-h3">
                  {f.title}
                </h2>
                <a href={`/canvas/frame/${f.id}`} className="font-mono text-label uppercase text-brass underline-offset-4 hover:underline">
                  Open frame
                </a>
              </div>
              <dl className="grid gap-4 md:grid-cols-4">
                <Note k="3D" v={f.threeD} />
                <Note k="Video" v={f.video} />
                <Note k="Animates" v={f.motion} />
                <Note k="Mobile" v={f.mobile} />
              </dl>
              <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
                <figure className="grid gap-2">
                  <figcaption>
                    <Label>Desktop · 1440</Label>
                  </figcaption>
                  <ScaledFrame src={`/canvas/frame/${f.id}`} width={1440} title={`${f.title}, desktop`} />
                </figure>
                <figure className="grid gap-2">
                  <figcaption>
                    <Label>Mobile · 390</Label>
                  </figcaption>
                  <ScaledFrame src={`/canvas/frame/${f.id}`} width={390} title={`${f.title}, mobile`} />
                </figure>
              </div>
            </Container>
          </section>
        ))}
      </div>
    </main>
  );
}
