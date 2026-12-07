import { Container, Label } from "@/components/ui";
import skills from "@/data/skills.json";
import { site } from "@/lib/content";
import { GradeLens } from "./GradeLens";

export const Process = () => (
  <section id="process" aria-labelledby="process-title" className="bg-paper py-(--section-y) text-ink">
    <Container className="grid gap-16 md:gap-24">
      <header className="grid gap-4">
        <Label className="text-ink/70">Process</Label>
        <h2 id="process-title" className="text-h2">
          How a project <span className="accent">runs.</span>
        </h2>
      </header>
      <ol className="grid border-t border-ink/20 md:grid-cols-6">
        {skills.steps.map((s, i) => (
          <li key={s.id} className="grid grid-cols-[48px_1fr] gap-x-4 gap-y-2 border-b border-ink/20 py-6 md:grid-cols-1 md:border-b-0 md:border-r md:px-5 md:py-8 md:first:pl-0 md:last:border-r-0">
            <span className="font-mono text-label tabular-nums text-ink/70 md:mb-6">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-display text-[1.5rem] font-extrabold uppercase leading-none">{s.title}</span>
            <span className="col-start-2 text-body text-ink/80 md:col-start-1">{s.text}</span>
          </li>
        ))}
      </ol>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="grid content-start gap-4 lg:col-span-4">
          <Label className="text-ink/70">Step 05 · Grade</Label>
          <h3 className="text-h3">
            Raw to <span className="accent">graded.</span>
          </h3>
          <p className="text-body text-ink/80">Footage comes in flat so nothing is lost. The grade sets the mood: warmer skin, deeper shadows, one look across every shot.</p>
        </div>
        <div className="lg:col-span-8">
          <GradeLens pair={site.grade} />
        </div>
      </div>
      <div className="grid gap-6">
        <Label className="text-ink/70">Craft and tools</Label>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-5">
          {skills.skills.map((g) => (
            <div key={g.group} className="grid content-start gap-3">
              <h3 className="font-display text-[1.25rem] font-extrabold uppercase leading-none">{g.group}</h3>
              <ul className="grid gap-1.5">
                {g.items.map((it) => (
                  <li key={it} className="text-body text-ink/80">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Container>
  </section>
);
