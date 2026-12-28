import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Aspect } from "@/lib/types";
import { Grain } from "./Grain";

type PosterProps = {
  seed: number;
  aspect: Aspect;
  label?: string;
  frame?: string;
  src?: { w640: string; w1280: string; alt: string } | null;
  sizes?: string;
  priority?: boolean;
  eager?: boolean;
  sync?: boolean;
  className?: string;
};

const dims: Record<Aspect, [number, number]> = { "16:9": [1280, 720], "9:16": [720, 1280], "1:1": [1280, 1280] };

const ratios: Record<Aspect, string> = { "16:9": "16 / 9", "9:16": "9 / 16", "1:1": "1 / 1" };

const lights = [
  { at: "72% 28%", color: "200,150,62", strength: 0.55 },
  { at: "18% 70%", color: "200,150,62", strength: 0.45 },
  { at: "50% 18%", color: "233,226,211", strength: 0.24 },
  { at: "82% 76%", color: "229,55,45", strength: 0.3 },
  { at: "30% 30%", color: "200,150,62", strength: 0.5 },
];

const Motif = ({ kind }: { kind: number }) => {
  if (kind === 0)
    return <span className="absolute bottom-0 left-[38%] h-[62%] w-[26%] rounded-t-full bg-ink/90 blur-[1px]" />;
  if (kind === 1)
    return <span className="absolute inset-x-0 bottom-0 h-[34%] bg-linear-to-t from-ink via-ink/85 to-transparent" />;
  if (kind === 2)
    return (
      <span className="absolute inset-x-[12%] bottom-0 flex h-[48%] items-end gap-[3%]">
        {[70, 100, 55, 85, 40, 92].map((h, i) => (
          <span key={i} className="flex-1 bg-ink/90" style={{ height: `${h}%` }} />
        ))}
      </span>
    );
  if (kind === 3)
    return <span className="absolute left-1/2 top-1/2 aspect-square h-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/25 shadow-[0_0_80px_10px_rgba(200,150,62,0.15)]" />;
  return <span className="absolute inset-x-0 top-[58%] h-px bg-paper/25" />;
};

export const Poster = ({ seed, aspect, label, frame, src, sizes = "(min-width: 768px) 33vw, 100vw", priority = false, eager = false, sync = false, className }: PosterProps) => {
  const light = lights[seed % lights.length];
  return (
    <div className={cn("relative overflow-hidden bg-ink-raised", className)} style={{ aspectRatio: ratios[aspect] }}>
      {src ? (
        <Image
          src={src.w1280}
          alt={src.alt}
          width={dims[aspect][0]}
          height={dims[aspect][1]}
          decoding={sync ? "sync" : "async"}
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : eager ? "eager" : "lazy"}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0">
          <span
            className="absolute inset-0"
            style={{
              background: `radial-gradient(90% 70% at ${light.at}, rgba(${light.color},${light.strength}), transparent 65%), linear-gradient(180deg, rgba(12,11,10,0) 40%, rgba(12,11,10,0.7) 100%)`,
            }}
          />
          <Motif kind={(seed * 7) % 5} />
          {frame ? (
            <span className="absolute right-[6%] top-[5%] font-mono text-[clamp(9px,1.4cqw,12px)] tracking-[0.14em] text-paper/45">{frame}</span>
          ) : null}
          <Grain opacity={0.12} />
        </div>
      )}
      {label ? (
        <span className="absolute bottom-[5%] left-[6%] font-mono text-[10px] uppercase tracking-[0.14em] text-paper/70">{label}</span>
      ) : null}
    </div>
  );
};
