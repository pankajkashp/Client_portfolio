import { Container } from "@/components/ui";
import { cn } from "@/lib/cn";
import { testimonials } from "@/lib/content";
import type { Testimonial } from "@/lib/types";

const shown = testimonials.filter((t) => !t.placeholder || process.env.NODE_ENV !== "production");

const Review = ({ t, take }: { t: Testimonial; take: number }) => (
  <li className="w-[78vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none">
    <figure className="flex h-full flex-col gap-5 border-t-4 border-ink pt-4">
      <span className="flex items-center justify-between font-mono text-label uppercase text-ink/75">
        Take {String(take).padStart(2, "0")}
        {t.placeholder ? <span className="border border-ink/50 px-2 py-0.5">Draft</span> : null}
      </span>
      <blockquote className="grow font-serif text-[clamp(1.5rem,2vw,1.75rem)] leading-[1.2] text-ink">
        <p className="max-w-none text-pretty">“{t.quote}”</p>
      </blockquote>
      <figcaption className="grid gap-1.5">
        <span className="font-display text-[1.5rem] font-extrabold uppercase leading-none text-ink">{t.company}</span>
        <span className="font-mono text-label uppercase text-ink/75">{[t.name, t.role, t.country].filter(Boolean).join(" · ")}</span>
      </figcaption>
    </figure>
  </li>
);

export const Testimonials = () => (
  <section id="words" aria-labelledby="words-title" className="bg-paper py-12 text-ink md:py-16">
    <Container className="grid gap-8 md:gap-10">
      <h2 id="words-title" className="text-h2 text-ink">
        What clients <span className="accent">say.</span>
      </h2>
      <ul
        className={cn(
          "-mx-(--gutter) flex snap-x scroll-px-(--gutter) gap-6 overflow-x-auto px-(--gutter) [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10 md:overflow-visible md:px-0",
          shown.length > 2 && "xl:grid-cols-4",
        )}
      >
        {shown.map((t, i) => (
          <Review key={t.id} t={t} take={i + 1} />
        ))}
      </ul>
    </Container>
  </section>
);
