import { FilmFrame, Label, Poster, Tag } from "@/components/ui";
import { categoryLabels } from "@/lib/content";
import type { Project } from "@/lib/types";

type ProjectCardProps = { project: Project; active?: boolean };

export const ProjectCard = ({ project, active = false }: ProjectCardProps) => (
  <article className="group grid gap-4">
    <FilmFrame active={active} className="p-2">
      <a href={`?p=${project.id}#work`} aria-label={`Open ${project.title}`} className="relative block">
        <Poster
          seed={project.order}
          aspect={project.aspect}
          frame={String(project.order).padStart(2, "0")}
          label={active ? "Preview playing" : project.aspect}
          className={active ? "[transform:perspective(900px)_rotateX(2deg)_rotateY(-4deg)]" : undefined}
        />
      </a>
    </FilmFrame>
    <div className="grid gap-2 px-2">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-[clamp(1.375rem,2vw,1.75rem)] font-extrabold uppercase leading-none">{project.title}</h3>
        {project.placeholder ? <Tag className="!px-1.5 !py-0.5 text-[10px]">Sample</Tag> : null}
      </div>
      <Label>
        {categoryLabels[project.category]} · {project.year} · {project.role}
      </Label>
    </div>
  </article>
);
