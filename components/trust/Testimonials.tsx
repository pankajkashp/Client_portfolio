import { Label, Section, Tag } from "@/components/ui";
import { testimonials } from "@/lib/content";

export const Testimonials = () => (
  <Section id="words" eyebrow="Client words" title={<>From the edit <span className="accent">bay.</span></>} tone="raised">
    <ul className="grid gap-px bg-ink-line md:grid-cols-3">
      {testimonials.map((t, i) => (
        <li key={t.id} className="grid content-between gap-10 bg-ink-raised p-6 md:p-8">
          <div className="grid gap-6">
            <div className="flex items-center justify-between">
              <Label tone="brass">Take {String(i + 1).padStart(2, "0")}</Label>
              {t.placeholder ? <Tag>Sample</Tag> : null}
            </div>
            <blockquote className="text-body-l text-paper">
              <p>“{t.quote}”</p>
            </blockquote>
          </div>
          <p className="grid gap-1">
            <span className="font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-paper">{t.name}</span>
            <Label>
              {t.role} · {t.country}
            </Label>
          </p>
        </li>
      ))}
    </ul>
  </Section>
);
