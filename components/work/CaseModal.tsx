"use client";

import { useEffect, useRef } from "react";
import { Player } from "@/components/player/Player";
import { Icon, Poster } from "@/components/ui";
import { cn } from "@/lib/cn";
import { categoryLabels } from "@/lib/content";
import { getLenis } from "@/lib/lenis";
import { quietPreviews } from "@/lib/video-controller";
import { posterFor, videoFor } from "@/lib/media";
import type { Project } from "@/lib/types";
import { setWorkParams } from "./work-url";

const stage: Record<Project["aspect"], string> = {
  "16:9": "aspect-video w-[min(100%,calc((100dvh-112px)*16/9))]",
  "9:16": "aspect-[9/16] h-[min(calc(100dvh-112px),calc((100vw-32px)*16/9))] max-w-full",
  "1:1": "aspect-square w-[min(100%,calc(100dvh-112px))]",
};

const control = "grid size-11 place-content-center text-paper transition-colors duration-200 hover:text-brass";

export const CaseModal = ({ project, projects }: { project: Project | null; projects: Project[] }) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      getLenis()?.stop();
    }
    if (!project && d.open) {
      quietPreviews();
      d.close();
    }
  }, [project]);

  const onClose = () => {
    quietPreviews();
    getLenis()?.start();
    if (new URLSearchParams(window.location.search).get("p")) setWorkParams({ p: null });
  };

  const siblings = project ? projects.filter((p) => p.category === project.category) : [];
  const step = (by: number) => {
    if (!project) return;
    const at = siblings.findIndex((p) => p.id === project.id);
    setWorkParams({ p: siblings[(at + by + siblings.length) % siblings.length].id });
  };
  const source = project ? videoFor(project) : null;
  const poster = project ? posterFor(project) : null;

  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      onClose={onClose}
      onCancel={() => quietPreviews()}
      data-lenis-prevent
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink p-0 text-paper backdrop:bg-ink"
    >
      {project ? (
        <div className="grid min-h-full grid-rows-[auto_1fr]">
          <div className="flex min-h-16 items-center justify-between gap-4 px-(--gutter)">
            <h2 id="case-title" className="truncate font-display text-[1.25rem] font-extrabold uppercase leading-none md:text-[1.5rem]">
              {categoryLabels[project.category]}
              <span className="sr-only">, {project.title}</span>
            </h2>
            <div className="flex shrink-0 items-center gap-1">
              {siblings.length > 1 ? (
                <>
                  <button type="button" aria-label="Previous video" onClick={() => step(-1)} className={control}>
                    <Icon name="prev" className="size-4" />
                  </button>
                  <button type="button" aria-label="Next video" onClick={() => step(1)} className={control}>
                    <Icon name="next" className="size-4" />
                  </button>
                </>
              ) : null}
              <button type="button" aria-label="Close" onClick={() => {
                quietPreviews();
                ref.current?.close();
              }} className={control}>
                <Icon name="close" className="size-5" />
              </button>
            </div>
          </div>
          <div className="grid place-items-center px-4 pb-6">
            {source ? (
              <Player key={project.id} id={`case-${project.id}`} source={source} title={project.title} poster={poster?.w1280} className={stage[project.aspect]} />
            ) : (
              <div className={cn("relative", stage[project.aspect])}>
                <Poster seed={project.order} aspect={project.aspect} src={poster} className="!aspect-auto size-full" />
                <p className="absolute inset-x-0 bottom-4 text-center font-mono text-label uppercase text-paper">Video coming soon</p>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </dialog>
  );
};
