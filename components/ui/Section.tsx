import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Label } from "./Label";

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  tone?: "ink" | "raised" | "paper";
  className?: string;
  children?: ReactNode;
};

const tones = {
  ink: "bg-ink text-paper",
  raised: "bg-ink-raised text-paper",
  paper: "bg-paper text-ink",
} as const;

export const Section = ({ id, eyebrow, title, tone = "ink", className, children }: SectionProps) => {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("py-(--section-y)", tones[tone], className)}>
      <Container>
        <header className="mb-12 grid gap-4 md:mb-18">
          {eyebrow ? <Label tone={tone === "paper" ? "paper" : "brass"} className={tone === "paper" ? "text-ink/70" : undefined}>{eyebrow}</Label> : null}
          <h2 id={headingId} className="text-h2">
            {title}
          </h2>
        </header>
        {children}
      </Container>
    </section>
  );
};
