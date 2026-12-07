import { Label } from "@/components/ui";
import { check } from "@/lib/contrast";
import { contrastPairs } from "@/lib/tokens";
import { cn } from "@/lib/cn";

export const ContrastTable = () => {
  const rows = contrastPairs.map(check);
  return (
    <div className="grid gap-4">
      <Label>WCAG AA · text 4.5 · large and UI 3.0</Label>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse font-mono text-[0.8125rem]">
          <thead>
            <tr className="border-b border-ink-line text-left text-steel uppercase">
              <th scope="col" className="py-3 pr-4 font-normal tracking-[0.14em]">Pair</th>
              <th scope="col" className="py-3 pr-4 font-normal tracking-[0.14em]">Use</th>
              <th scope="col" className="py-3 pr-4 text-right font-normal tracking-[0.14em]">Ratio</th>
              <th scope="col" className="py-3 pr-4 font-normal tracking-[0.14em]">AA</th>
              <th scope="col" className="py-3 font-normal tracking-[0.14em]">Note</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={`${r.fg}-${r.bg}-${r.use}`} className="border-b border-ink-line">
                <td className="py-3 pr-4">
                  <span className="inline-flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid h-7 w-10 place-content-center border border-ink-line text-[0.75rem] font-medium"
                      style={{ background: `var(--${r.bg})`, color: `var(--${r.fg})` }}
                    >
                      Aa
                    </span>
                    {r.fg} / {r.bg}
                  </span>
                </td>
                <td className="py-3 pr-4 text-paper-dim">{r.use}</td>
                <td className="py-3 pr-4 text-right tabular-nums">{r.ratio.toFixed(2)}</td>
                <td className={cn("py-3 pr-4", r.pass ? "text-paper" : "text-rec")}>{r.pass ? "Pass" : "Fail"}</td>
                <td className="py-3 text-paper-dim">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
