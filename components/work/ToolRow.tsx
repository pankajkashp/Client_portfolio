import type { ReactElement } from "react";
import { cn } from "@/lib/cn";

const tools: { name: string; icon: ReactElement }[] = [
  { name: "Cut", icon: <path d="M5 8l14-3v9L5 17zM5 12.5l14-3M12 2v20" /> },
  { name: "Trim", icon: <path d="M8 5H4v14h4M16 5h4v14h-4M8 12h8M10.5 9.5L8 12l2.5 2.5M13.5 9.5L16 12l-2.5 2.5" /> },
  { name: "Speed", icon: <path d="M3 18c6 0 6-12 11-12h7M3 21h18M14 3.5v5" /> },
  { name: "Keyframe", icon: <path d="M7 8l4 4-4 4-4-4zM17 8l4 4-4 4-4-4zM11 12h2" /> },
  { name: "Color", icon: <path d="M12 3a5 5 0 100 10 5 5 0 000-10zM7.5 10a5 5 0 100 10 5 5 0 000-10zM16.5 10a5 5 0 100 10 5 5 0 000-10z" /> },
  { name: "Sound", icon: <path d="M3 10v4M6.5 7v10M10 3v18M13.5 8v8M17 5v14M20.5 10v4" /> },
  { name: "Captions", icon: <path d="M3 5h18v14H3zM6.5 12h5M13.5 12h4M6.5 15.5h8" /> },
  { name: "AI video", icon: <path d="M10 4l1.8 5.2L17 11l-5.2 1.8L10 18l-1.8-5.2L3 11l5.2-1.8zM18.5 15l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" /> },
];

export const ToolRow = ({ className }: { className?: string }) => (
  <ul className={cn("grid grid-cols-4 gap-px border border-ink-line bg-ink-line md:grid-cols-8", className)}>
    {tools.map((t) => (
      <li key={t.name} data-tool className="grid justify-items-center gap-3 bg-ink-raised px-2 py-5 text-paper">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 text-brass" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
          {t.icon}
        </svg>
        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.08em]">{t.name}</span>
      </li>
    ))}
  </ul>
);

export const ToolTitle = () => (
  <div className="grid gap-3 text-center">
    <span className="font-mono text-label uppercase tracking-[0.14em] text-brass">Next · the work</span>
    <p className="max-w-none font-display text-display-l font-extrabold uppercase leading-none text-paper">
      Tools in. Story <span className="accent normal-case">out.</span>
    </p>
  </div>
);
