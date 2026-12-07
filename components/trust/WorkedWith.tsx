import { Container, Label, Tag } from "@/components/ui";
import { clients } from "@/lib/content";

export const WorkedWith = () => (
  <section id="clients" aria-labelledby="clients-title" className="py-20 md:py-28">
    <Container className="grid gap-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="clients-title" className="text-h3">
          Worked with
        </h2>
        <Label>India · United States · remote</Label>
      </div>
      <ul className="-mx-(--gutter) flex snap-x snap-mandatory gap-3 overflow-x-auto px-(--gutter) pb-2 md:mx-0 md:grid md:grid-cols-5 md:gap-px md:overflow-visible md:bg-ink-line md:px-0 md:pb-0">
        {clients.map((c) => (
          <li key={c.id} className="grid w-[40%] shrink-0 snap-start content-between gap-6 border border-ink-line bg-ink p-5 md:w-auto md:border-0 md:p-6">
            <span className="font-display text-[1.75rem] font-bold uppercase leading-none text-paper/85">{c.name}</span>
            <span className="flex items-center justify-between gap-2">
              <Label>
                {c.country} · {c.work}
              </Label>
              {c.placeholder ? <Tag className="!px-1.5 !py-0.5 text-[10px]">Sample</Tag> : null}
            </span>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);
