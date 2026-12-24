import { Button, Container, Label, Tag } from "@/components/ui";
import { brandCount, clients, moreBrands } from "@/lib/content";

export const WorkedWith = () => (
  <section id="clients" aria-labelledby="clients-title" className="relative py-20 md:py-28">
    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[70%] -translate-y-1/2 bg-[radial-gradient(50%_60%_at_50%_50%,rgba(200,150,62,0.10),transparent_70%)]" />
    <Container className="grid gap-10">
      <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div className="grid gap-4">
          <Label tone="brass">Credits · a few of the names</Label>
          <h2 id="clients-title" className="font-display text-display-l font-extrabold uppercase leading-none text-paper">
            Worked <span className="accent normal-case">with</span>
          </h2>
        </div>
        <div className="flex items-center gap-6 md:pb-2">
          <span className="grid">
            <span className="font-display text-h2 font-extrabold leading-none text-brass">{brandCount}+</span>
            <Label>Brands so far</Label>
          </span>
        </div>
      </div>
      <ul className="-mx-(--gutter) flex snap-x snap-mandatory gap-4 overflow-x-auto px-(--gutter) pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-5 xl:grid-cols-4 md:overflow-visible md:px-0 md:pb-0">
        {clients.map((c, i) => (
          <li
            key={c.id}
            className="credit-card group relative grid min-h-64 w-[78%] shrink-0 snap-start content-between gap-10 overflow-hidden border border-ink-line bg-ink-raised p-6 transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-brass/60 md:w-auto md:p-8 xl:min-h-80 xl:p-6"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brass" />
            <span aria-hidden="true" className="credit-sweep pointer-events-none absolute inset-0" />
            <span className="flex items-center justify-between gap-3">
              <Label tone="brass">Client {String(i + 1).padStart(2, "0")}</Label>
              <span className="inline-flex items-center gap-2 font-mono text-label uppercase text-paper-dim">
                <span aria-hidden="true" className="size-2 rounded-full bg-rec" />
                On record
              </span>
            </span>
            <span className="font-display text-[clamp(2.25rem,3.4vw,3.25rem)] font-extrabold uppercase leading-[0.9] text-paper transition-colors group-hover:text-brass">{c.name}</span>
            <span className="flex items-center justify-between gap-2 border-t border-ink-line pt-4">
              <Label>{[c.country, c.work].filter(Boolean).join(" · ") || "Edit · post · delivery"}</Label>
              {c.placeholder ? <Tag className="!px-1.5 !py-0.5 text-[10px]">Sample</Tag> : <span aria-hidden="true" className="font-mono text-label text-steel">✓</span>}
            </span>
          </li>
        ))}
      </ul>
      {moreBrands ? (
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-ink-line pt-6">
          <p className="max-w-none font-serif text-body-l text-paper">
            And {moreBrands}+ more brands. <span className="accent text-brass">Yours could be next.</span>
          </p>
          <Button href="#contact" variant="ghost">
            Book a project
          </Button>
        </div>
      ) : null}
    </Container>
  </section>
);
