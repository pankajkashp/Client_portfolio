import { Label } from "@/components/ui";
import { colors } from "@/lib/tokens";

export const ColorSwatches = () => (
  <ul className="grid grid-cols-2 gap-px bg-ink-line sm:grid-cols-3">
    {colors.map((c) => (
      <li key={c.name} className="grid min-w-0 gap-3 bg-ink p-4">
        <span aria-hidden="true" className="block h-20 border border-ink-line" style={{ background: c.value }} />
        <span className="font-display text-[1.375rem] font-extrabold uppercase leading-none">{c.name}</span>
        <span className="font-mono text-[0.8125rem] break-all text-paper-dim">{c.value}</span>
        <Label>{c.role}</Label>
      </li>
    ))}
  </ul>
);
