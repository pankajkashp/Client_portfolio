import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TagProps = { active?: boolean; className?: string; children: ReactNode };

export const Tag = ({ active = false, className, children }: TagProps) => (
  <span
    className={cn(
      "inline-flex items-center border px-2.5 py-1.5 font-mono text-label uppercase",
      active ? "border-brass text-brass" : "border-ink-line text-paper-dim",
      className,
    )}
  >
    {children}
  </span>
);
