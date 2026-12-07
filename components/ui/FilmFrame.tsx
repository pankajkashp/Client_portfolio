import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type FilmFrameProps = {
  active?: boolean;
  size?: number;
  className?: string;
  children?: ReactNode;
};

const corners = [
  "left-0 top-0 border-l border-t",
  "right-0 top-0 border-r border-t",
  "bottom-0 left-0 border-b border-l",
  "bottom-0 right-0 border-b border-r",
] as const;

export const FilmFrame = ({ active = false, size = 14, className, children }: FilmFrameProps) => (
  <div className={cn("group/frame relative", className)}>
    {children}
    {corners.map((pos) => (
      <span
        key={pos}
        aria-hidden="true"
        style={{ width: size, height: size }}
        className={cn(
          "pointer-events-none absolute transition-colors duration-200 ease-out",
          pos,
          active ? "border-brass" : "border-paper-dim group-hover/frame:border-brass",
        )}
      />
    ))}
  </div>
);
