import { Label } from "@/components/ui";
import { spacing } from "@/lib/tokens";

export const SpacingScale = () => (
  <div className="grid gap-8">
    <ul className="grid gap-3">
      {spacing.map((s) => (
        <li key={s} className="grid grid-cols-[56px_1fr] items-center gap-4">
          <Label className="tabular-nums">{s}px</Label>
          <span aria-hidden="true" className="block h-3 bg-brass/80" style={{ width: Math.min(s * 2, 336) }} />
        </li>
      ))}
    </ul>
    <dl className="grid gap-4 font-mono text-[0.8125rem] sm:grid-cols-3">
      {[
        ["Container", "1440px max"],
        ["Gutter", "clamp(20px, 4vw, 64px)"],
        ["Section y", "clamp(96px, 14vw, 200px)"],
        ["Grid", "12 / 8 / 4 cols"],
        ["Border", "1px ink-line"],
        ["Hit area", "44px min"],
      ].map(([k, v]) => (
        <div key={k} className="grid gap-1 border-t border-ink-line pt-3">
          <dt className="text-label uppercase text-steel">{k}</dt>
          <dd className="text-paper">{v}</dd>
        </div>
      ))}
    </dl>
    <div className="grid gap-3">
      <Label>Grid · 12 desktop · 8 tablet · 4 mobile</Label>
      <div aria-hidden="true" className="grid h-16 grid-cols-4 gap-(--gutter) sm:grid-cols-8 lg:grid-cols-12">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="bg-brass/10 outline outline-1 -outline-offset-1 outline-brass/30 max-sm:[&:nth-child(n+5)]:hidden max-lg:[&:nth-child(n+9)]:hidden" />
        ))}
      </div>
    </div>
  </div>
);
