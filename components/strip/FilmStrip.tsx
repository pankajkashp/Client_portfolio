import Link from "next/link";
import { Poster } from "@/components/ui";
import { cn } from "@/lib/cn";
import { projects } from "@/lib/content";
import { posterFor } from "@/lib/media";

const Sprockets = () => (
  <div
    aria-hidden="true"
    className="h-5 bg-[length:36px_100%] bg-repeat-x md:h-6"
    style={{ backgroundImage: "linear-gradient(90deg, transparent 8px, rgba(233,226,211,0.18) 8px, rgba(233,226,211,0.18) 26px, transparent 26px)", backgroundSize: "36px 10px", backgroundPosition: "0 center" }}
  />
);

const sizes = {
  slim: { wide: "(min-width: 768px) 228px, 185px", tall: "(min-width: 768px) 72px, 59px" },
  full: { wide: "(min-width: 768px) 320px, 214px", tall: "(min-width: 768px) 102px, 68px" },
};

export const FilmStrip = ({ label = "More work", slim = false, className }: { label?: string; slim?: boolean; className?: string }) => {
  const frames = [...projects, ...projects];
  return (
    <div role="region" aria-label={label} className={cn("group/strip overflow-hidden border-y border-ink-line bg-ink-raised", className)}>
      <Sprockets />
      <div className="flex w-max animate-[marquee_60s_linear_infinite] gap-2 px-2 group-hover/strip:[animation-play-state:paused] motion-reduce:animate-none">
        {frames.map((p, i) => (
          <Link
            key={`${p.id}-${i}`}
            href={`/?p=${p.id}#work`}
            aria-hidden={i >= projects.length ? true : undefined}
            tabIndex={i >= projects.length ? -1 : undefined}
            className={cn("block shrink-0", slim ? "h-[104px] md:h-[128px]" : "h-[120px] md:h-[180px]")}
            aria-label={i < projects.length ? `${p.title}, ${p.year}` : undefined}
          >
            <Poster seed={p.order} aspect={p.aspect} src={posterFor(p)} sizes={sizes[slim ? "slim" : "full"][p.aspect === "16:9" ? "wide" : "tall"]} frame={String(p.order).padStart(2, "0")} className="h-full" />
          </Link>
        ))}
      </div>
      <Sprockets />
    </div>
  );
};
