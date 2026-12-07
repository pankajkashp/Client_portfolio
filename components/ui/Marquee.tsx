import { cn } from "@/lib/cn";

type MarqueeProps = { items: string[]; className?: string; durationSec?: number };

export const Marquee = ({ items, className, durationSec = 40 }: MarqueeProps) => {
  const row = items.flatMap((item, i) => [item, `sep-${i}`]);
  return (
    <div className={cn("group/marquee relative overflow-hidden border-y border-ink-line py-5", className)}>
      <p className="sr-only">{items.join(", ")}</p>
      <div
        aria-hidden="true"
        style={{ animationDuration: `${durationSec}s` }}
        className="flex w-max animate-[marquee_linear_infinite] gap-8 group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none"
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-8">
            {row.map((item) =>
              item.startsWith("sep-") ? (
                <span key={`${copy}-${item}`} className="size-1.5 rounded-full bg-brass" />
              ) : (
                <span key={`${copy}-${item}`} className="font-display text-h3 font-extrabold uppercase text-paper">
                  {item}
                </span>
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
