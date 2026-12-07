import { Container, Icon, Label } from "@/components/ui";
import { cn } from "@/lib/cn";
import { testimonials } from "@/lib/content";
import type { Testimonial } from "@/lib/types";

const clean = (s: string) => s.replace(/^SAMPLE:\s*/, "");
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

const rated = testimonials.filter((t) => t.rating !== null);
const average = rated.length ? rated.reduce((a, t) => a + (t.rating ?? 0), 0) / rated.length : null;

const Stars = ({ value, className }: { value: number; className?: string }) => (
  <span role="img" aria-label={`${value} out of 5 stars`} className={cn("flex gap-1", className)}>
    {[1, 2, 3, 4, 5].map((i) => (
      <svg key={i} viewBox="0 0 20 20" aria-hidden="true" className={cn("size-4", i <= Math.round(value) ? "text-brass" : "text-ink-line")}>
        <path fill="currentColor" d="M10 1.5l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L10 14.8 4.7 17.7l1.2-5.9L1.4 7.7l6-.7z" />
      </svg>
    ))}
  </span>
);

const Review = ({ t }: { t: Testimonial }) => (
  <li className="break-inside-avoid">
    <figure className="grid gap-6 border border-ink-line bg-ink p-6 transition-colors duration-300 hover:border-brass/50 md:p-8">
      <span className="flex items-center justify-between gap-4">
        {t.rating ? <Stars value={t.rating} /> : <span />}
        {t.url ? (
          <a href={t.url} target="_blank" rel="noreferrer" className="inline-flex min-h-6 items-center gap-1.5 font-mono text-label uppercase text-steel hover:text-brass">
            Source <Icon name="link" className="size-3.5" />
          </a>
        ) : null}
      </span>
      <blockquote className="font-serif text-[1.3rem] leading-[1.4] text-paper md:text-[1.45rem]">
        <p className="max-w-none">“{clean(t.quote)}”</p>
      </blockquote>
      <figcaption className="flex items-center gap-4 border-t border-ink-line pt-5">
        <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full border border-brass/60 bg-[color-mix(in_srgb,var(--brass)_14%,var(--ink))] font-display text-[1.1rem] font-extrabold text-paper">
          {initials(t.name) || "C"}
        </span>
        <span className="grid gap-1">
          <span className="font-mono text-[0.8125rem] uppercase tracking-[0.06em] text-paper">{t.name}</span>
          <Label>
            {t.role} · <span className="text-brass">{t.company}</span>
            {t.country ? ` · ${t.country}` : ""}
          </Label>
          {t.project ? <Label className="text-steel">On: {t.project}</Label> : null}
        </span>
      </figcaption>
    </figure>
  </li>
);

export const Testimonials = () => (
  <section id="words" aria-labelledby="words-title" className="bg-ink-raised py-(--section-y)">
    <Container className="grid gap-12 md:gap-16">
      <header className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div className="grid gap-4">
          <Label tone="brass">Client words · unedited</Label>
          <h2 id="words-title" className="text-h2">
            From the edit <span className="accent">bay.</span>
          </h2>
        </div>
        {average !== null ? (
          <div className="flex items-center gap-4">
            <span className="font-display text-[3.5rem] font-extrabold leading-none text-paper">{average.toFixed(1)}</span>
            <span className="grid gap-1.5">
              <Stars value={average} />
              <Label>
                {rated.length} client reviews
              </Label>
            </span>
          </div>
        ) : null}
      </header>
      <ul className="columns-1 gap-5 md:columns-2 lg:columns-3 [&>li]:mb-5">
        {testimonials.map((t) => (
          <Review key={t.id} t={t} />
        ))}
      </ul>
      <p className="font-mono text-label uppercase text-steel">Shared with permission. Full references on request.</p>
    </Container>
  </section>
);
