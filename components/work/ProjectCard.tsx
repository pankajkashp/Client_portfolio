"use client";

import { FilmFrame, Icon, Label, Poster, Tag } from "@/components/ui";
import { cn } from "@/lib/cn";
import { categoryLabels } from "@/lib/content";
import { posterFor, previewFor } from "@/lib/media";
import type { Project } from "@/lib/types";
import { usePreview } from "./use-preview";
import { setWorkParams } from "./work-url";

const tilt = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  e.currentTarget.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
  e.currentTarget.style.setProperty("--rx", `${(-y * 12).toFixed(2)}deg`);
};

const untilt = (e: React.PointerEvent<HTMLElement>) => {
  e.currentTarget.style.setProperty("--ry", "0deg");
  e.currentTarget.style.setProperty("--rx", "0deg");
};

export const ProjectCard = ({ project }: { project: Project }) => {
  const preview = previewFor(project);
  const poster = posterFor(project);
  const { on, playing, card, video, start, stop } = usePreview(`card-${project.id}`, preview);

  return (
    <article ref={card} className="grid gap-4" data-card={project.id} data-playing={playing ? "1" : undefined}>
      <FilmFrame active={playing} className="p-2">
        <a
          href={`?p=${project.id}#work`}
          aria-label={`Open ${project.title}, ${categoryLabels[project.category]}`}
          data-cursor="play"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey) return;
            e.preventDefault();
            stop();
            setWorkParams({ p: project.id }, "push");
          }}
          onPointerEnter={start}
          onPointerMove={tilt}
          onPointerLeave={(e) => {
            untilt(e);
            stop();
          }}
          onFocus={start}
          onBlur={stop}
          className="relative block transition-transform duration-300 ease-out [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-reduce:transform-none"
        >
          <Poster seed={project.order} aspect={project.aspect} src={poster} frame={String(project.order).padStart(2, "0")} label={playing ? "Preview" : project.aspect} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" />
          {on && preview ? (
            <video
              ref={video}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
              className={cn("absolute inset-0 size-full object-cover transition-opacity duration-300", playing ? "opacity-100" : "opacity-0")}
            />
          ) : null}
          <span className={cn("absolute bottom-3 right-3 grid size-11 place-content-center rounded-full border border-paper/60 bg-ink/50 text-paper transition-opacity duration-200", playing ? "opacity-0" : "opacity-100")}>
            <Icon name="play" className="size-4" />
          </span>
        </a>
      </FilmFrame>
      <div className="grid gap-2 px-2">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[clamp(1.375rem,2vw,1.75rem)] font-extrabold uppercase leading-none">{project.title}</h3>
          {project.placeholder ? <Tag className="!px-1.5 !py-0.5 text-[10px]">Sample</Tag> : null}
        </div>
        <Label>
          {categoryLabels[project.category]} · {project.aspect} · {project.year}
        </Label>
      </div>
    </article>
  );
};
