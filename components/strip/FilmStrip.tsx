import Link from "next/link";
import { Poster } from "@/components/ui";
import { projects } from "@/lib/content";

const Sprockets = () => (
  <div aria-hidden="true" className="flex h-5 items-center gap-4 overflow-hidden px-2 md:h-6">
    {Array.from({ length: 80 }, (_, i) => (
      <span key={i} className="h-2.5 w-4 shrink-0 rounded-[2px] bg-paper-dim/25 md:h-3 md:w-5" />
    ))}
  </div>
);

export const FilmStrip = ({ label = "More work" }: { label?: string }) => {
  const frames = [...projects, ...projects];
  return (
    <div role="region" aria-label={label} className="group/strip overflow-hidden border-y border-ink-line bg-ink-raised">
      <Sprockets />
      <div className="flex w-max animate-[marquee_60s_linear_infinite] gap-2 px-2 group-hover/strip:[animation-play-state:paused] motion-reduce:animate-none">
        {frames.map((p, i) => (
          <Link
            key={`${p.id}-${i}`}
            href={`/?p=${p.id}#work`}
            aria-hidden={i >= projects.length ? true : undefined}
            tabIndex={i >= projects.length ? -1 : undefined}
            className="block h-[120px] shrink-0 md:h-[180px]"
            aria-label={i < projects.length ? `${p.title}, ${p.year}` : undefined}
          >
            <Poster seed={p.order} aspect={p.aspect} frame={String(p.order).padStart(2, "0")} className="h-full" />
          </Link>
        ))}
      </div>
      <Sprockets />
    </div>
  );
};
