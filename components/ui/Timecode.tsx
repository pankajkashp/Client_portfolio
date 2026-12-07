import { cn } from "@/lib/cn";
import { framesToTimecode } from "@/lib/timecode";

type TimecodeProps = { frames: number; fps?: number; className?: string };

export const Timecode = ({ frames, fps, className }: TimecodeProps) => (
  <span className={cn("font-mono tabular-nums tracking-[0.04em]", className)}>{framesToTimecode(frames, fps)}</span>
);
