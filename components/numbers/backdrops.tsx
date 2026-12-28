import { Poster } from "@/components/ui";
import { cn } from "@/lib/cn";
import { projects } from "@/lib/content";
import { posterFor } from "@/lib/media";

const tall = projects.filter((p) => p.aspect === "9:16").slice(0, 12);
const columns = [0, 1, 2, 3].map((c) => tall.filter((_, i) => i % 4 === c));

export const ContactSheet = () => (
  <>
    <div className="absolute -inset-x-[6%] -top-[20%] grid rotate-[-7deg] grid-cols-3 gap-2 md:grid-cols-4 md:gap-3">
      {columns.map((col, c) => (
        <div key={c} className={cn("sheet-col grid content-start", c % 2 === 1 && "sheet-col-down", c === 3 && "max-md:hidden")}>
          {[...col, ...col].map((p, i) => (
            <div key={i} className="pb-2 md:pb-3">
              <Poster seed={p.order} aspect="9:16" src={posterFor(p)} sizes="(min-width: 768px) 220px, 34vw" />
            </div>
          ))}
        </div>
      ))}
    </div>
    <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,11,10,0.3),rgba(12,11,10,0.55)_45%,rgba(12,11,10,0.96)_92%)]" />
  </>
);

export const YearTrack = ({ years }: { years: number }) => (
  <div className="absolute inset-x-5 top-5 flex h-12 gap-1 md:inset-x-8 md:top-8">
    {Array.from({ length: years * 12 }, (_, i) => (
      <span
        key={i}
        className={cn("stat-tick flex-1 origin-top", i % 12 === 0 ? "h-full bg-brass" : "h-1/2 bg-brass/45")}
        style={{ "--c": (i / (years * 12)).toFixed(3) } as React.CSSProperties}
      />
    ))}
  </div>
);

const pins = [
  { x: 74, y: 62 },
  { x: 128, y: 48 },
  { x: 146, y: 98 },
  { x: 88, y: 132 },
];

export const Globe = () => (
  <svg viewBox="0 0 200 200" fill="none" className="absolute -right-10 -top-10 size-60 text-brass md:size-40 lg:size-72">
    <g stroke="currentColor" strokeOpacity="0.45">
      <circle cx="100" cy="100" r="84" />
      <ellipse cx="100" cy="100" rx="30" ry="84" />
      <ellipse cx="100" cy="100" rx="62" ry="84" />
      <path d="M100 16v168M16 100h168M27 58h146M27 142h146" />
    </g>
    <path d="M74 62Q100 24 128 48T146 98T88 132" stroke="currentColor" strokeWidth="1.5" pathLength={1} className="stat-route" />
    {pins.map((p, i) => (
      <circle key={i} cx={p.x} cy={p.y} r="4.5" fill="currentColor" className="stat-pin" style={{ "--i": i } as React.CSSProperties} />
    ))}
  </svg>
);
