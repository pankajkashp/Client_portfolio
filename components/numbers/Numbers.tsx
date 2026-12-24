import { Section } from "@/components/ui";
import { site } from "@/lib/content";
import { NumberRow } from "./NumberRow";

const detail: Record<string, { per: number; note: string }> = {
  projects: { per: 1, note: "1 frame = 1 project" },
  years: { per: 12, note: "1 frame = 1 month" },
  countries: { per: 1, note: "1 frame = 1 country" },
};

const rows = site.stats.filter((s) => !s.placeholder);

export const Numbers = () => (
  <Section id="numbers" eyebrow="Track record" title={<>The numbers, <span className="accent">so far.</span></>}>
    <ul className="border-b border-ink-line">
      {rows.map((s) => (
        <NumberRow key={s.id} stat={s} cells={s.value * (detail[s.id]?.per ?? 1)} note={detail[s.id]?.note ?? ""} />
      ))}
    </ul>
  </Section>
);
