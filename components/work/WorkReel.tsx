"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { categories, categoryLabels } from "@/lib/content";
import type { Project } from "@/lib/types";
import { CaseModal } from "./CaseModal";
import { ProjectCard } from "./ProjectCard";
import { useFlutter } from "./use-flutter";
import { setWorkParams, useWorkParams } from "./work-url";

const PAGE = 12;

const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={cn(
      "min-h-11 shrink-0 border px-4 font-mono text-label uppercase transition-colors duration-200",
      active ? "border-brass bg-brass text-ink" : "border-ink-line text-paper-dim hover:border-paper-dim hover:text-paper",
    )}
  >
    {children}
  </button>
);

const Shelf = ({ items, className }: { items: Project[]; className: string }) => {
  const list = useFlutter<HTMLUListElement>();
  if (!items.length) return null;
  return (
    <ul ref={list} className={cn("grid gap-x-6 gap-y-10", className)}>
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
  const cat = used.find((c) => c === params.cat) ?? null;
  const filtered = projects.filter((p) => !cat || p.category === cat);
  const visible = filtered.slice(0, shown);
  const wide = visible.filter((p) => p.aspect === "16:9");
  const tall = visible.filter((p) => p.aspect !== "16:9");
  const open = projects.find((p) => p.id === params.p) ?? null;

  const pick = (next: string | null) => {
    setShown(PAGE);
    setWorkParams({ cat: next, p: null });
  };

  return (
    <div className="grid gap-10">
      <div role="toolbar" aria-label="Filter by work type" className="-mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
        <Chip active={!cat} onClick={() => pick(null)}>
          All · {projects.length}
        </Chip>
        {used.map((c) => (
          <Chip key={c} active={cat === c} onClick={() => pick(c)}>
            {categoryLabels[c]} · {projects.filter((p) => p.category === c).length}
          </Chip>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {filtered.length} projects shown
      </p>

      {visible.length ? (
        <div className="grid gap-14">
          <Shelf items={wide} className="md:grid-cols-2 xl:grid-cols-3" />
          <Shelf items={tall} className="grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" />
        </div>
      ) : (
        <p className="font-mono text-label uppercase text-steel">Nothing in this cut yet.</p>
      )}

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
