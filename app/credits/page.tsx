import type { Metadata } from "next";
import Link from "next/link";
import { Container, Label } from "@/components/ui";

export const metadata: Metadata = { title: "Credits", alternates: { canonical: "/credits" } };

const rows = [
  { item: "Typefaces", by: "Big Shoulders, Instrument Serif, JetBrains Mono", licence: "SIL Open Font License" },
  { item: "Wood and grain textures", by: "Made for this site", licence: "Own work" },
  { item: "Door hall and props", by: "Built in code for this site", licence: "Own work" },
  { item: "Photos of Piyush", by: "Supplied by Piyush Upadhyay", licence: "Used with permission" },
  { item: "Set props in the background", by: "Drawn in code for this site", licence: "Own work" },
];

export default function CreditsPage() {
  return (
    <main id="main" className="py-(--section-y)">
      <Container className="grid gap-10">
        <Label tone="brass">End credits</Label>
        <h1 className="text-display-l">
          <span className="accent">Credits.</span>
        </h1>
        <dl className="grid gap-6">
          {rows.map((r) => (
            <div key={r.item} className="grid gap-1 border-t border-ink-line pt-4 md:grid-cols-3">
              <dt className="font-mono text-label uppercase text-steel">{r.item}</dt>
              <dd className="text-body text-paper">{r.by}</dd>
              <dd className="font-mono text-label uppercase text-paper-dim">{r.licence}</dd>
            </div>
          ))}
        </dl>
        <Link href="/" className="font-mono text-label uppercase text-brass underline-offset-4 hover:underline">
          Back to the reel
        </Link>
      </Container>
    </main>
  );
}
