import { Timecode } from "@/components/ui";

const wave = [8, 18, 12, 26, 16, 30, 20, 10, 24, 14, 28, 18, 9, 22, 15, 27, 12, 20];
const swatches = ["bg-ink", "bg-steel", "bg-brass", "bg-paper", "bg-rec"];

export const HeroChips = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
    <div className="hero-float absolute left-[30%] top-[4%] z-20 flex items-center gap-3 border border-ink-line bg-ink/95 px-4 py-3" style={{ "--f": "0s" } as React.CSSProperties}>
      <span className="size-2 animate-[rec-blink_1s_steps(1)_infinite] rounded-full bg-brass" />
      <span className="grid gap-0.5">
        <span className="font-mono text-label uppercase text-paper">Now cutting · Launch film</span>
        <span className="font-mono text-label text-steel">
          <Timecode frames={32 * 24 + 12} />
        </span>
      </span>
    </div>

    <div className="hero-float absolute left-[33%] top-[47%] z-20 grid gap-2 border border-ink-line bg-ink/95 p-3" style={{ "--f": "-2.4s" } as React.CSSProperties}>
      <span className="font-mono text-label uppercase text-steel">A1 · Mix −14 LUFS</span>
      <span className="flex h-8 items-center gap-[3px]">
        {wave.map((h, i) => (
          <span key={i} className="hero-bar w-[3px] bg-brass" style={{ height: h, animationDelay: `${(i % 6) * 120}ms` }} />
        ))}
      </span>
    </div>

    <div className="hero-float absolute bottom-[2%] left-[40%] z-20 grid gap-2 border border-ink-line bg-ink/95 p-3" style={{ "--f": "-4.1s" } as React.CSSProperties}>
      <span className="font-mono text-label uppercase text-steel">Grade · warm 3200K</span>
      <span className="flex gap-1">
        {swatches.map((c) => (
          <span key={c} className={`size-5 border border-paper/20 ${c}`} />
        ))}
      </span>
    </div>
  </div>
);
