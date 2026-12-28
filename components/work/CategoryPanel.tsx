"use client";

import { memo, useState } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Project } from "@/lib/types";
import { LeadCard } from "./LeadCard";
import { ProjectCard } from "./ProjectCard";
import { useFlutter } from "./use-flutter";
import { formatOf } from "./WorkTabs";

const PAGE = 12;

type CategoryPanelProps = { items: Project[]; active: boolean; warm: boolean };

const Shelf = ({ items, active, warm, className }: CategoryPanelProps & { className: string }) => {
  const list = useFlutter<HTMLUListElement>(active);
  return (
    <ul ref={list} className={cn("grid gap-3 md:gap-5", className)}>
      {items.map((p) => (
        <li key={p.id} className="origin-center [transform:skewY(var(--flutter,0deg))] motion-reduce:transform-none">
          <ProjectCard project={p} eager={warm} />
        </li>
      ))}
    </ul>
  );
};

export const CategoryPanel = memo(({ items, active, warm }: CategoryPanelProps) => {
  const [shown, setShown] = useState(PAGE);
  const lead = items.length === 1 && formatOf(items[0]) === "long" ? items[0] : null;
  const tall = items.some((p) => formatOf(p) === "short");

  return (
    <div hidden={!active} data-panel={active ? "on" : "off"} className="grid gap-8">
      {lead ? <LeadCard project={lead} eager={warm} /> : <Shelf items={items.slice(0, shown)} active={active} warm={warm} className={tall ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"} />}
      {items.length > shown ? (
        <div className="flex justify-center">
          <Button variant="ghost" onClick={() => setShown((n) => n + PAGE)}>
            Load more · {items.length - shown}
          </Button>
        </div>
      ) : null}
    </div>
  );
});

CategoryPanel.displayName = "CategoryPanel";
