import Link from "next/link";
import { Poster } from "@/components/ui";
import { projects } from "@/lib/content";

const Sprockets = () => (
  <div
    aria-hidden="true"
    className="h-5 bg-[length:36px_100%] bg-repeat-x md:h-6"
    style={{ backgroundImage: "linear-gradient(90deg, transparent 8px, rgba(233,226,211,0.18) 8px, rgba(233,226,211,0.18) 26px, transparent 26px)", backgroundSize: "36px 10px", backgroundPosition: "0 center" }}
  />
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
