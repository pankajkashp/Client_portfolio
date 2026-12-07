import Link from "next/link";
import { Icon, Label } from "@/components/ui";
import { projectsIn, services } from "@/lib/content";

export const ServicesEdl = () => (
  <div className="grid gap-5">
    <div className="flex items-baseline justify-between gap-4 border-b border-ink-line pb-4">
      <h3 className="text-h3">Behind the doors</h3>
      <Label className="hidden md:inline">EDL · 005 events</Label>
    </div>
    <ol className="grid">
      {services.map((s) => (
        <li key={s.category} className="border-b border-ink-line">
          <Link
            href={`/?cat=${s.category}#work`}
            className="group grid gap-3 py-6 md:grid-cols-[64px_minmax(0,3fr)_minmax(0,2fr)_minmax(0,1fr)_minmax(0,4fr)_auto] md:items-center md:gap-6 md:py-7"
          >
            <span className="flex items-center justify-between md:contents">
              <span className="font-mono text-label tabular-nums text-brass">{s.number}</span>
              <span className="font-mono text-label uppercase text-steel md:hidden">
                {s.formats.join(" · ")} · {s.length}
              </span>
            </span>
            <span className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold uppercase leading-none text-paper transition-colors duration-200 group-hover:text-brass">
              {s.title}
            </span>
            <span className="hidden font-mono text-label uppercase text-paper-dim md:inline">{s.formats.join(" · ")}</span>
            <span className="hidden font-mono text-label uppercase tabular-nums text-paper-dim md:inline">{s.length}</span>
            <span className="text-body text-paper-dim">{s.includes}</span>
            <span className="flex items-center gap-2 font-mono text-label uppercase text-paper">
              {projectsIn(s.category).length} films
              <Icon name="arrow" className="size-4 text-brass transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  </div>
);
