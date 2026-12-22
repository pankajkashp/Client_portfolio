"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { categories, categoryLabels } from "@/lib/content";
import type { Project } from "@/lib/types";
import { CaseModal } from "./CaseModal";
import { LeadCard } from "./LeadCard";
import { ProjectCard } from "./ProjectCard";
import { useFlutter } from "./use-flutter";
import { CategoryTabs, FormatTabs, formatOf, type Format } from "./WorkTabs";
import { setWorkParams, useWorkParams } from "./work-url";

const PAGE = 12;

const Shelf = ({ items, className }: { items: Project[]; className: string }) => {
  const list = useFlutter<HTMLUListElement>();
  if (!items.length) return null;
  return (
    <ul ref={list} className={cn("grid gap-x-3 gap-y-8 md:gap-x-5 md:gap-y-10", className)}>
      {items.map((p) => (
        <li key={p.id} className="origin-center [transform:skewY(var(--flutter,0deg))] motion-reduce:transform-none">
          <ProjectCard project={p} />
        </li>
      ))}
    </ul>
  );
};

export const WorkReel = ({ projects }: { projects: Project[] }) => {
  const params = useWorkParams();
  const [shown, setShown] = useState(PAGE);
  const used = categories.filter((c) => projects.some((p) => p.category === c));
  const cat = used.find((c) => c === params.cat) ?? used[0];
  const inCat = projects.filter((p) => p.category === cat);
  const counts = { short: inCat.filter((p) => formatOf(p) === "short").length, long: inCat.filter((p) => formatOf(p) === "long").length };
  const split = counts.short > 0 && counts.long > 0;
  const format: Format = params.format === "long" ? "long" : "short";
  const filtered = split ? inCat.filter((p) => formatOf(p) === format) : inCat;
  const visible = filtered.slice(0, shown);
  const lead = filtered.length === 1 && formatOf(filtered[0]) === "long" ? filtered[0] : null;
  const tall = filtered.some((p) => formatOf(p) === "short");
  const open = projects.find((p) => p.id === params.p) ?? null;

  const pick = (next: { cat?: string; format: string | null }) => {
    setShown(PAGE);
    setWorkParams({ ...next, p: null });
  };

  return (
    <div className="grid gap-8">
      <CategoryTabs used={used} projects={projects} active={cat} onPick={(c) => pick({ cat: c, format: null })} />
      {split ? <FormatTabs counts={counts} active={format} onPick={(f) => pick({ format: f })} /> : null}

      <p className="sr-only" aria-live="polite">
        {filtered.length} {categoryLabels[cat]} videos shown
      </p>

      {lead ? <LeadCard key={lead.id} project={lead} /> : <Shelf key={`${cat}-${format}`} items={visible} className={tall ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"} />}

      {filtered.length > shown ? (
        <div className="flex justify-center">
          <Button variant="ghost" onClick={() => setShown((n) => n + PAGE)}>
            Load more · {filtered.length - shown}
          </Button>
        </div>
      ) : null}

      <CaseModal project={open} projects={projects} />
    </div>
  );
};
