import { Label } from "@/components/ui";
import { typeScale } from "@/lib/tokens";

const samples: Record<(typeof typeScale)[number]["token"], { className: string; text: string; family: string }> = {
  "display-xl": { className: "font-display text-display-xl font-extrabold uppercase", text: "Cut to", family: "Big Shoulders 800 · opsz 72" },
  "display-l": { className: "font-display text-display-l font-extrabold uppercase", text: "Step inside", family: "Big Shoulders 800" },
  h2: { className: "font-display text-h2 font-extrabold uppercase", text: "Selected work", family: "Big Shoulders 800" },
  h3: { className: "font-display text-h3 font-bold uppercase", text: "Rough cut", family: "Big Shoulders 700" },
  "body-l": { className: "font-serif text-body-l", text: "Short, dry, confident. Film vocabulary used lightly.", family: "Instrument Serif 400" },
  body: { className: "font-serif text-body text-paper-dim", text: "Never center long paragraphs. Max measure sixty characters, numbers always tabular mono.", family: "Instrument Serif 400" },
  label: { className: "font-mono text-label uppercase", text: "Scene 01 · Take 03 · 00:01:32:17", family: "JetBrains Mono 400" },
};

export const TypeScale = () => (
  <div className="grid gap-10">
    <ul className="grid gap-10">
      {typeScale.map((t) => {
        const s = samples[t.token];
        return (
          <li key={t.token} className="grid gap-3 border-b border-ink-line pb-8">
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              <Label tone="brass">{t.token}</Label>
              <Label>{t.spec}</Label>
              <Label>{s.family}</Label>
            </div>
            <p className={`${s.className} max-w-none break-words`}>{s.text}</p>
          </li>
        );
      })}
    </ul>
    <div className="grid gap-3">
      <Label tone="brass">Accent rule</Label>
      <p className="font-display text-h2 font-extrabold uppercase leading-[0.92]">
        Let&apos;s <span className="accent">roll.</span>
      </p>
      <p className="font-serif text-body-l">
        Instrument Serif italic is the <em className="accent text-brass">one</em> accent word per heading.
      </p>
    </div>
  </div>
);
