import { Container, Label } from "@/components/ui";
import { categoryLabels, projects } from "@/lib/content";
import { posterFor, previewFor } from "@/lib/media";
import type { TimelineClip } from "./clips";
import { TimelineDesk } from "./TimelineDesk";
import { TimelineMobile } from "./TimelineMobile";

const clips: TimelineClip[] = projects.map((p) => ({
  id: p.id,
  title: p.title,
  label: `${categoryLabels[p.category]} · ${p.year}`,
  category: categoryLabels[p.category],
  aspect: p.aspect,
  durationSec: p.durationSec,
  seed: p.order,
  poster: posterFor(p),
  preview: previewFor(p),
}));

export const Timeline = () => (
  <section id="timeline" aria-labelledby="timeline-title" className="border-y border-ink-line pt-(--section-y) pb-(--section-y) md:pb-12">
    <Container className="grid grid-cols-1 gap-10 md:gap-0">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-4">
          <Label tone="brass">The cut</Label>
          <h2 id="timeline-title" className="text-h2">
            Scrub the <span className="accent">timeline.</span>
          </h2>
        </div>
        <Label className="hidden md:inline">Drag to scrub · Space to play · ← → step</Label>
      </header>
      <TimelineDesk clips={clips} />
      <TimelineMobile clips={clips} />
    </Container>
  </section>
);
