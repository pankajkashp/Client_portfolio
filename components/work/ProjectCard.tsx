"use client";

import { FilmFrame, Icon, Poster, Tag } from "@/components/ui";
import { cn } from "@/lib/cn";
import { categoryLabels } from "@/lib/content";
import { posterFor, previewFor } from "@/lib/media";
import { runtime } from "@/lib/timecode";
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

export const ProjectCard = ({ project, bare = false }: { project: Project; bare?: boolean }) => {
  const preview = previewFor(project);
  const poster = posterFor(project);
  const { on, playing, card, video, start, stop } = usePreview(`card-${project.id}`, preview);

  return (
    <article ref={card} className="grid gap-3" data-card={project.id} data-playing={playing ? "1" : undefined}>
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
          <Poster seed={project.order} aspect={project.aspect} src={poster} frame={String(project.order).padStart(2, "0")} label={playing ? "Preview" : undefined} sizes={bare ? "(min-width: 768px) 62vw, 100vw" : project.aspect === "16:9" ? "(min-width: 640px) 48vw, 100vw" : "(min-width: 1024px) 24vw, 50vw"} />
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
          <span className="absolute bottom-3 left-3 bg-ink/80 px-2 py-1 font-mono text-label tabular-nums text-paper">{runtime(project.durationSec)}</span>
          <span className={cn("absolute bottom-3 right-3 grid size-11 place-content-center rounded-full border border-paper/60 bg-ink/50 text-paper transition-opacity duration-200", playing ? "opacity-0" : "opacity-100")}>
            <Icon name="play" className="size-4" />
          </span>
        </a>
      </FilmFrame>
      {bare ? null : (
        <div className="flex items-start justify-between gap-4 px-2">
          <h3 className="font-display text-[clamp(1.25rem,1.7vw,1.625rem)] font-extrabold uppercase leading-none">{project.title}</h3>
          {project.placeholder ? <Tag className="!px-1.5 !py-0.5 text-[10px]">Sample</Tag> : null}
        </div>
      )}
    </article>
  );
};
