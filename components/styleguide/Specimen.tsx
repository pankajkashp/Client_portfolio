import type { ReactNode } from "react";
import { Container, Label } from "@/components/ui";

type SpecimenProps = { id: string; index: string; title: string; children: ReactNode };

export const Specimen = ({ id, index, title, children }: SpecimenProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className="border-t border-ink-line">
    <Container className="grid gap-8 py-14 md:grid-cols-12 md:gap-12 md:py-20">
      <header className="flex items-baseline gap-4 md:col-span-3 md:flex-col md:gap-3">
        <Label tone="brass" className="tabular-nums">
          {index}
        </Label>
        <h2 id={`${id}-title`} className="text-h3">
          {title}
        </h2>
      </header>
      <div className="grid min-w-0 gap-12 md:col-span-9">{children}</div>
    </Container>
  </section>
);
