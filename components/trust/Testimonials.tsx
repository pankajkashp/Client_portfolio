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
  <li className="w-[82vw] shrink-0 snap-start md:w-auto">
    <figure className="grid h-full content-between gap-5 border border-ink-line bg-ink p-5 transition-colors duration-300 hover:border-brass/50">
      <span className="flex items-center justify-between gap-4">
        {t.rating ? <Stars value={t.rating} /> : <span />}
        {t.url ? (
          <a href={t.url} target="_blank" rel="noreferrer" className="inline-flex min-h-6 items-center gap-1.5 font-mono text-label uppercase text-steel hover:text-brass">
            Source <Icon name="link" className="size-3.5" />
          </a>
        ) : null}
      </span>
      <blockquote className="font-serif text-[1.125rem] leading-[1.4] text-paper">
        <p className="line-clamp-5 max-w-none">“{clean(t.quote)}”</p>
      </blockquote>
      <figcaption className="flex items-center gap-3 border-t border-ink-line pt-4">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border border-brass/60 bg-[color-mix(in_srgb,var(--brass)_14%,var(--ink))] font-display text-[1rem] font-extrabold text-paper">
          {initials(t.name) || "C"}
        </span>
        <span className="grid gap-1">
          <span className="font-mono text-[0.8125rem] uppercase tracking-[0.06em] text-paper">{t.name}</span>
          <Label>
            {t.role} · <span className="text-brass">{t.company}</span>
            {t.country ? ` · ${t.country}` : ""}
          </Label>
        </span>
      </figcaption>
    </figure>
  </li>
);

export const Testimonials = () => (
  <section id="words" aria-labelledby="words-title" className="bg-ink-raised py-[clamp(3.5rem,7vw,6rem)]">
    <Container className="grid gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-3">
          <Label tone="brass">Client words · unedited</Label>
          <h2 id="words-title" className="text-h3">
            From the edit <span className="accent">bay.</span>
          </h2>
        </div>
        {average !== null ? (
          <span className="flex items-center gap-3">
            <span className="font-display text-[2rem] font-extrabold leading-none text-paper">{average.toFixed(1)}</span>
            <Stars value={average} />
            <Label>{rated.length} reviews</Label>
          </span>
        ) : null}
      </header>
      <ul className="-mx-(--gutter) flex snap-x gap-4 overflow-x-auto px-(--gutter) [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
        {testimonials.slice(0, 3).map((t) => (
          <Review key={t.id} t={t} />
        ))}
      </ul>
    </Container>
  </section>
);
