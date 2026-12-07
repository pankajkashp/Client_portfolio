import { Label } from "@/components/ui";
import { durations, easings } from "@/lib/tokens";

export const MotionSpecs = () => (
  <div className="grid gap-10">
    <ul className="grid gap-4 sm:grid-cols-3">
      {easings.map((e) => (
        <li key={e.name} className="grid gap-2 border-t border-ink-line pt-3">
          <Label tone="brass">{e.name}</Label>
          <span className="font-mono text-[0.8125rem] text-paper-dim">{e.value}</span>
        </li>
      ))}
    </ul>
    <ul className="grid gap-4">
      {durations.map((d) => (
        <li key={d.name} className="grid grid-cols-[88px_1fr] items-center gap-4">
          <Label className="tabular-nums">
            {d.name} {d.ms}
          </Label>
          <span aria-hidden="true" className="block h-px bg-brass" style={{ width: `${(d.ms / 1200) * 100}%` }} />
        </li>
      ))}
    </ul>
    <p className="text-paper-dim">
      Allowed: line mask reveal, count-up, timecode flicker, door hinge, playhead, parallax up to 40px, tilt up to 6deg.
      Banned: fade-up on every block, bounce, overshoot, spin, auto carousels. Reduced motion turns reveals into a 200ms fade.
    </p>
  </div>
);
