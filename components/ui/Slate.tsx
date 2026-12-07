import { cn } from "@/lib/cn";

export type SlateField = { label: string; value: string };

type SlateProps = { title?: string; fields: SlateField[]; open?: boolean; className?: string };

const stripes = Array.from({ length: 7 }, (_, i) => i);

const Stick = ({ className }: { className?: string }) => (
  <div aria-hidden="true" className={cn("flex h-7 overflow-hidden border border-paper/80 bg-ink sm:h-9", className)}>
    {stripes.map((i) => (
      <span key={i} className="h-full flex-1 -skew-x-[24deg] odd:bg-paper even:bg-ink" />
    ))}
  </div>
);

export const Slate = ({ title, fields, open = false, className }: SlateProps) => (
  <figure className={cn("w-full max-w-[520px] select-none", className)}>
    <div className="relative">
      <Stick className={cn("origin-bottom-left", open ? "-rotate-12" : "rotate-0")} />
      <Stick className="mt-0.5" />
    </div>
    <div className="border border-t-0 border-paper/80 bg-ink-raised">
      {title ? (
        <p className="max-w-none border-b border-paper/30 px-4 py-3 font-display text-h3 font-extrabold uppercase leading-none text-paper sm:px-5 sm:py-4">
          {title}
        </p>
      ) : null}
      <dl className="grid grid-cols-2">
        {fields.map((f, i) => (
          <div
            key={f.label}
            className={cn(
              "grid gap-1 border-paper/30 px-4 py-3 sm:px-5",
              i % 2 === 0 && "border-r",
              i < fields.length - 2 && "border-b",
            )}
          >
            <dt className="font-mono text-label uppercase text-steel">{f.label}</dt>
            <dd className="font-mono text-[0.9375rem] uppercase tabular-nums text-paper">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </figure>
);
