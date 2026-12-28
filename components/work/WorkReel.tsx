"use client";

import { useMemo, useRef } from "react";
import { categories, categoryLabels } from "@/lib/content";
import type { Category, Project } from "@/lib/types";
import { CaseModal } from "./CaseModal";
import { CategoryPanel } from "./CategoryPanel";
import { useWarm } from "./use-warm";
import { CategoryTabs, FormatTabs, formatOf, type Format } from "./WorkTabs";
import { setWorkParams, useWorkParams } from "./work-url";

type Panel = { key: string; cat: Category; format: Format | null; items: Project[] };

const panelsFor = (projects: Project[], cat: Category): Panel[] => {
  const items = projects.filter((p) => p.category === cat);
  const short = items.filter((p) => formatOf(p) === "short");
  const long = items.filter((p) => formatOf(p) === "long");
  if (!short.length || !long.length) return [{ key: cat, cat, format: null, items }];
  return [
    { key: `${cat}-short`, cat, format: "short", items: short },
    { key: `${cat}-long`, cat, format: "long", items: long },
  ];
};

const pick = (next: { cat?: string; format: string | null }) => setWorkParams({ ...next, p: null });

export const WorkReel = ({ projects }: { projects: Project[] }) => {
  const root = useRef<HTMLDivElement>(null);
  const warm = useWarm(root);
  const params = useWorkParams();
  const used = useMemo(() => categories.filter((c) => projects.some((p) => p.category === c)), [projects]);
  const panels = useMemo(() => used.flatMap((c) => panelsFor(projects, c)), [projects, used]);
  const cat = used.find((c) => c === params.cat) ?? used[0];
  const mine = panels.filter((p) => p.cat === cat);
  const split = mine.length > 1;
  const format: Format = params.format === "long" ? "long" : "short";
  const active = split ? mine.find((p) => p.format === format) : mine[0];
  const open = projects.find((p) => p.id === params.p) ?? null;

  return (
    <div ref={root} className="grid gap-8">
      <CategoryTabs used={used} projects={projects} active={cat} eager={warm} onPick={(c) => pick({ cat: c, format: null })} />
      {split ? <FormatTabs counts={{ short: mine[0].items.length, long: mine[1].items.length }} active={format} onPick={(f) => pick({ format: f })} /> : null}

      <p className="sr-only" aria-live="polite">
        {active?.items.length ?? 0} {categoryLabels[cat]} videos shown
      </p>

      {panels.map((p) => (
        <CategoryPanel key={p.key} items={p.items} active={p === active} warm={warm} />
      ))}

      <CaseModal project={open} projects={projects} />
    </div>
  );
};
