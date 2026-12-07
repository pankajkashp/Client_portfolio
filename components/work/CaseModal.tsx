"use client";

import { useEffect, useRef } from "react";
import { Player } from "@/components/player/Player";
import { Icon, Label, Poster, Tag } from "@/components/ui";
import { cn } from "@/lib/cn";
import { categoryLabels } from "@/lib/content";
import { getLenis } from "@/lib/lenis";
import { quietPreviews } from "@/lib/video-controller";
import { posterFor, videoFor } from "@/lib/media";
import type { Project } from "@/lib/types";
import { setWorkParams } from "./work-url";

const stage: Record<Project["aspect"], string> = {
  "16:9": "aspect-video w-full",
  "9:16": "mx-auto aspect-[9/16] h-[min(72svh,calc((100vw-48px)*16/9))] max-w-full",
  "1:1": "mx-auto aspect-square h-[min(72svh,calc(100vw-48px))] max-w-full",
};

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

  const related = project ? projects.filter((p) => p.category === project.category && p.id !== project.id).concat(projects.filter((p) => p.category !== project.category)).slice(0, 3) : [];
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
        <div className="mx-auto grid max-w-(--container) gap-8 px-(--gutter) pb-16">
          <div className="sticky top-0 z-10 -mx-(--gutter) flex items-center justify-between bg-ink/95 px-(--gutter) py-3">
            <Label>
              {categoryLabels[project.category]} · {project.year}
            </Label>
            <button type="button" onClick={() => {
              quietPreviews();
              ref.current?.close();
            }} className="flex min-h-11 items-center gap-2 font-mono text-label uppercase text-paper hover:text-brass">
              Close <span className="text-steel">Esc</span> <Icon name="close" className="size-4" />
            </button>
          </div>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="grid content-start lg:col-span-8">
              {source ? (
                <Player key={project.id} id={`case-${project.id}`} source={source} title={project.title} poster={poster?.w1280} className={cn(stage[project.aspect], "grid-rows-[1fr_auto]")} />
              ) : (
                <div className={cn("relative", stage[project.aspect])}>
                  <Poster seed={project.order} aspect={project.aspect} src={poster} className="!aspect-auto size-full" />
                  <p className="absolute inset-x-0 bottom-4 text-center font-mono text-label uppercase text-paper">Video coming soon</p>
                </div>
              )}
            </div>
            <aside className="grid content-start gap-8 lg:col-span-4">
              <div className="grid gap-3">
                <div className="flex items-center gap-3">
                  {project.placeholder ? <Tag>Sample</Tag> : null}
                  <Label>
                    {project.aspect} · {Math.round(project.durationSec)} s
                  </Label>
                </div>
                <h2 id="case-title" className="text-h2">
                  {project.title}
                </h2>
              </div>
              <dl className="grid gap-5">
                {[
                  ["Brief", project.summary],
                  ["Client", project.client ?? "Private client"],
                  ["Role", project.role],
                  ["Craft", project.tools.join(" · ")],
                  ["Result", project.result ?? "Shared on request"],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-t border-ink-line pt-3">
                    <dt>
                      <Label>{k}</Label>
                    </dt>
                    <dd className="text-body text-paper">{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
          <div className="grid gap-4">
            <Label tone="brass">Next on the reel</Label>
            <ul className="grid grid-cols-3 gap-3 md:gap-6">
              {related.map((r) => (
                <li key={r.id}>
                  <button type="button" onClick={() => setWorkParams({ p: r.id })} className="grid w-full gap-2 text-left" data-cursor="play">
                    <Poster seed={r.order} aspect="16:9" src={posterFor(r)} />
                    <span className="font-display text-[1rem] font-bold uppercase leading-none md:text-[1.25rem]">{r.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </dialog>
  );
};
