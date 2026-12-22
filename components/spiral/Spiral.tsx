import { Container, Label } from "@/components/ui";
import { categoryLabels, projects } from "@/lib/content";
import { posterFor } from "@/lib/media";
import { SpiralGallery, type SpiralFrame } from "./SpiralGallery";

const order = projects.map((_, i) => projects[(i * 7) % projects.length]);

const frames: SpiralFrame[] = [...new Set([...order, ...projects])].map((p) => ({
  id: p.id,
  title: p.title,
  label: categoryLabels[p.category],
  seed: p.order,
  aspect: p.aspect,
  poster: posterFor(p),
}));

export const Spiral = () => (
  <section id="spiral" aria-labelledby="spiral-title" className="overflow-hidden border-t border-ink-line pt-[clamp(3.5rem,6vw,5.5rem)] pb-4">
    <Container className="flex flex-wrap items-end justify-between gap-4">
      <div className="grid gap-4">
        <Label tone="brass">One more look</Label>
        <h2 id="spiral-title" className="text-h2">
          Spin the <span className="accent">reel.</span>
        </h2>
      </div>
      <Label className="hidden md:inline">Drag to spin · Click to play</Label>
    </Container>
    <SpiralGallery frames={frames} />
  </section>
);
