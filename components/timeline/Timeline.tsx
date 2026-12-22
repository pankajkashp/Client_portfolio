import { Container, Label } from "@/components/ui";
import { categoryLabels, projects } from "@/lib/content";
import { posterFor } from "@/lib/media";
import { reels } from "@/lib/reels";
import type { Film } from "./Monitor";
import { TimelineDesk } from "./TimelineDesk";
import { TimelineMobile } from "./TimelineMobile";

const project = projects.find((p) => p.id === reels.film.projectId) ?? projects[0];

const film: Film = {
  id: project.id,
  title: project.title,
  label: `${categoryLabels[project.category]} · Long form`,
  seed: project.order,
  poster: posterFor(project),
  mp4: reels.film.mp4,
  shots: reels.film.shots,
};

export const Timeline = () => (
  <section id="timeline" aria-labelledby="timeline-title" className="border-y border-ink-line pt-(--section-y) pb-(--section-y) md:pb-0">
    <Container className="grid grid-cols-1 gap-8 md:gap-0">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-4">
          <Label tone="brass">One film, shot by shot</Label>
          <h2 id="timeline-title" className="text-h2">
            Scrub the <span className="accent">timeline.</span>
          </h2>
        </div>
        <Label className="hidden md:inline">Scroll or drag to scrub · ← → next shot</Label>
      </header>
      <TimelineDesk film={film} />
      <TimelineMobile film={film} />
    </Container>
  </section>
);
