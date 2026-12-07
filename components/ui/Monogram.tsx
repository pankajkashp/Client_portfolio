import { cn } from "@/lib/cn";

export const Monogram = ({ className }: { className?: string }) => (
  <span className={cn("inline-grid size-11 place-content-center border border-paper/70 font-display text-[1.25rem] font-extrabold leading-none tracking-[0.02em] text-paper", className)}>
    PU
  </span>
);
