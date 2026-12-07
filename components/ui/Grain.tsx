import { cn } from "@/lib/cn";

type GrainProps = { opacity?: number; className?: string };

export const Grain = ({ opacity = 0.08, className }: GrainProps) => (
  <span aria-hidden="true" className={cn("grain pointer-events-none absolute inset-0 mix-blend-overlay", className)} style={{ opacity }} />
);
