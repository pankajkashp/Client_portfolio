import type { Metadata } from "next";
import { Button, Container, FilmFrame, Label, Marquee, RecDot, Slate, Tag, Timecode, TimecodeClock } from "@/components/ui";
import { ColorSwatches } from "@/components/styleguide/ColorSwatches";
import { ContrastTable } from "@/components/styleguide/ContrastTable";
import { FieldStates } from "@/components/styleguide/FieldStates";
import { MotionSpecs } from "@/components/styleguide/MotionSpecs";
import { Specimen } from "@/components/styleguide/Specimen";
import { TypeScale } from "@/components/styleguide/TypeScale";
import { SpacingScale } from "@/components/styleguide/SpacingScale";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const categories = ["Short Form", "Long Format", "Launch Videos", "Microdramas", "UGC Ads"];

const slateFields = [
  { label: "Scene", value: "01" },
  { label: "Take", value: "01" },
  { label: "Roll", value: "A001" },
  { label: "Director", value: "P. Upadhyay" },
];

export default function StyleguidePage() {
  return (
    <main id="main" className="pb-(--section-y)">
      <header className="border-b border-ink-line">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="flex items-center gap-4">
            <RecDot />
            <TimecodeClock className="text-label text-paper" />
          </div>
          <Label>Design system · v1 · Phase 2</Label>
        </Container>
      </header>

      <Container className="grid gap-6 pt-18 pb-12 md:pt-28">
        <Label tone="brass">Styleguide</Label>
        <h1 className="text-display-xl">
          Turning potential into <span className="accent">brands.</span>
        </h1>
        <p className="text-body-l text-paper-dim">
          Every token and component the site is allowed to use. Nothing outside this page ships.
        </p>
      </Container>

      <Specimen id="color" index="01" title="Color">
        <ColorSwatches />
        <ContrastTable />
      </Specimen>

      <Specimen id="type" index="02" title="Typography">
        <TypeScale />
      </Specimen>

      <Specimen id="space" index="03" title="Spacing">
        <SpacingScale />
      </Specimen>

      <Specimen id="motion" index="04" title="Motion">
        <MotionSpecs />
      </Specimen>

      <Specimen id="buttons" index="05" title="Buttons">
        <div className="grid gap-8">
          {(["primary", "ghost"] as const).map((variant) => (
            <div key={variant} className="grid gap-4">
              <Label>{variant}</Label>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant={variant}>Book a project</Button>
                <Button variant={variant} data-demo="hover">
                  Hover
                </Button>
                <Button variant={variant} data-demo="focus">
                  Focus
                </Button>
                <Button variant={variant} disabled>
                  Disabled
                </Button>
                <Button variant={variant} href="/styleguide#buttons">
                  As link
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Specimen>

      <Specimen id="labels" index="06" title="Tag, Label, REC">
        <div className="grid gap-8">
          <div className="flex flex-wrap gap-3">
            <Tag>All</Tag>
            <Tag active>Short Form</Tag>
            <Tag>Long Format</Tag>
            <Tag>Launch Videos</Tag>
          </div>
          <div className="flex flex-wrap gap-8">
            <Label>Steel label</Label>
            <Label tone="paper">Paper label</Label>
            <Label tone="brass">Brass label</Label>
          </div>
          <div className="flex flex-wrap gap-8">
            <RecDot label="REC" />
            <RecDot label="Live" blink={false} />
          </div>
        </div>
      </Specimen>

      <Specimen id="timecode" index="07" title="Timecode">
        <div className="grid gap-6">
          <div className="grid gap-2">
            <Label>Static · 24 fps</Label>
            <Timecode frames={0} className="text-h3" />
            <Timecode frames={24 * 92 + 17} className="text-h3 text-brass" />
          </div>
          <div className="grid gap-2">
            <Label>Live clock</Label>
            <TimecodeClock className="text-h3" />
          </div>
        </div>
      </Specimen>

      <Specimen id="frame" index="08" title="Film frame">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { ratio: "aspect-video", label: "16:9 · default", active: false },
            { ratio: "aspect-square", label: "1:1 · active", active: true },
            { ratio: "aspect-[9/16] max-h-80", label: "9:16 · hover", active: false },
          ].map((f) => (
            <FilmFrame key={f.label} active={f.active} className="p-3">
              <div className={`${f.ratio} grid place-content-center bg-ink-raised`}>
                <Label>{f.label}</Label>
              </div>
            </FilmFrame>
          ))}
        </div>
      </Specimen>

      <Specimen id="marquee" index="09" title="Marquee">
        <Marquee items={categories} />
      </Specimen>

      <Specimen id="form" index="10" title="Form field">
        <FieldStates />
      </Specimen>

      <Specimen id="slate" index="11" title="Slate">
        <div className="grid gap-10 md:grid-cols-2">
          <Slate title="Piyush Upadhyay" fields={slateFields} />
          <Slate title="Take 1 — Sent" fields={slateFields} open />
        </div>
      </Specimen>

      <section aria-labelledby="band-title" className="mt-(--section-y) bg-paper py-(--section-y) text-ink">
        <Container className="grid gap-6">
          <Label className="text-ink/70">12 · Inverted band</Label>
          <h2 id="band-title" className="text-h2">
            How a project <span className="accent">runs</span>
          </h2>
          <p className="text-body-l">Paper is allowed once, as the Process band. Ink type on paper, 15.25:1.</p>
        </Container>
      </section>
    </main>
  );
}
