"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { categoryLabels } from "@/lib/content";
import { getLenis } from "@/lib/lenis";
import type { Aspect, Project, RoomInfo } from "@/lib/types";
import { CaseModal } from "./CaseModal";
import { ProjectCard } from "./ProjectCard";
import { useFlutter } from "./use-flutter";
import { setWorkParams, useWorkParams } from "./work-url";

const PAGE = 9;

const formatLabels: Record<Aspect, string> = { "9:16": "Vertical 9:16", "16:9": "Wide 16:9", "1:1": "Square 1:1" };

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

export const RoomReel = ({ room, projects }: { room: RoomInfo; projects: Project[] }) => {
  const params = useWorkParams();
  const [shown, setShown] = useState(PAGE);
  const list = useFlutter<HTMLUListElement>();
  const inRoom = projects.filter((p) => room.categories.includes(p.category));
  const cat = room.categories.find((c) => c === params.cat) ?? null;
  const formats = (["9:16", "16:9", "1:1"] as Aspect[]).filter((a) => inRoom.some((p) => p.aspect === a));
  const format = formats.find((f) => f === params.format) ?? null;
  const filtered = inRoom.filter((p) => (!cat || p.category === cat) && (!format || p.aspect === format));
  const visible = filtered.slice(0, shown);
  const open = projects.find((p) => p.id === params.p) ?? null;

  useEffect(() => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [room.id]);

  const pick = (next: { cat?: string | null; format?: string | null }) => {
    setShown(PAGE);
    setWorkParams(next);
  };

  return (
    <div className="grid gap-10">
      <div className="grid gap-3">
        <div role="toolbar" aria-label="Filter by work type" className="-mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          <Chip active={!cat} onClick={() => pick({ cat: null })}>
            All · {inRoom.length}
          </Chip>
          {room.categories.map((c) => (
            <Chip key={c} active={cat === c} onClick={() => pick({ cat: c })}>
              {categoryLabels[c]} · {inRoom.filter((p) => p.category === c).length}
            </Chip>
          ))}
        </div>
        {formats.length > 1 ? (
          <div role="toolbar" aria-label="Filter by format" className="-mx-(--gutter) flex items-center gap-2 overflow-x-auto px-(--gutter) [scrollbar-width:none] md:mx-0 md:px-0">
            <span className="mr-2 shrink-0 font-mono text-label uppercase text-steel">Format</span>
            <Chip active={!format} onClick={() => pick({ format: null })}>
              Any
            </Chip>
            {formats.map((f) => (
              <Chip key={f} active={format === f} onClick={() => pick({ format: f })}>
                {formatLabels[f]}
              </Chip>
            ))}
          </div>
        ) : null}
      </div>

      <p className="sr-only" aria-live="polite">
        {filtered.length} projects shown
      </p>

      {visible.length ? (
        <ul ref={list} className="columns-1 gap-8 md:columns-2 xl:columns-3 [&>li]:mb-12 [&>li]:break-inside-avoid">
          {visible.map((p) => (
            <li key={p.id} className="origin-center [transform:skewY(var(--flutter,0deg))] motion-reduce:transform-none">
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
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
