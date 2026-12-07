import { cn } from "@/lib/cn";

type RecDotProps = { blink?: boolean; label?: string; className?: string };

export const RecDot = ({ blink = true, label, className }: RecDotProps) => (
  <span className={cn("inline-flex items-center gap-2 font-mono text-label uppercase text-paper", className)}>
    <span
      aria-hidden="true"
      className={cn("size-2.5 rounded-full bg-rec", blink && "animate-[rec-blink_1s_steps(1)_infinite]")}
    />
    {label ? <span>{label}</span> : <span className="sr-only">Recording</span>}
  </span>
);
