import { Icon, Label, Poster, Tag, Timecode } from "@/components/ui";
import { categoryLabels, projects } from "@/lib/content";
import type { Project } from "@/lib/types";

const Control = ({ icon, label }: { icon: Parameters<typeof Icon>[0]["name"]; label: string }) => (
  <button type="button" aria-label={label} className="grid size-11 place-content-center text-paper hover:text-brass">
    <Icon name={icon} />
  </button>
);

export const CaseModal = ({ project = projects[2] }: { project?: Project }) => {
  const related = projects.filter((p) => p.category === project.category && p.id !== project.id).concat(projects.filter((p) => p.category !== project.category)).slice(0, 3);
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="case-title" className="min-h-[100svh] bg-ink">
      <div className="mx-auto flex max-w-(--container) items-center justify-between px-(--gutter) py-4">
        <Label>
          {categoryLabels[project.category]} · {project.year}
        </Label>
        <button type="button" className="flex min-h-11 items-center gap-2 font-mono text-label uppercase text-paper">
          Close <span className="text-steel">Esc</span> <Icon name="close" className="size-4" />
        </button>
      </div>
      <div className="mx-auto grid max-w-(--container) gap-10 px-(--gutter) pb-16 lg:grid-cols-12">
        <div className="grid gap-0 lg:col-span-8">
          <div className="relative bg-ink-raised">
            <Poster seed={project.order} aspect="16:9" frame="00:00:12:08" />
          </div>
          <div className="flex items-center gap-2 border border-t-0 border-ink-line px-2">
            <Control icon="pause" label="Pause" />
            <div className="relative mx-2 h-11 flex-1">
              <span className="absolute inset-x-0 top-1/2 h-px bg-paper-dim/40" />
              <span className="absolute left-0 top-1/2 h-px w-[28%] bg-brass" />
              <span className="absolute left-[28%] top-1/2 h-4 w-0.5 -translate-y-1/2 bg-rec" />
            </div>
            <span className="font-mono text-label tabular-nums text-paper-dim">
              <Timecode frames={24 * 12 + 8} /> / <Timecode frames={project.durationSec * 24} />
            </span>
            <Control icon="volume" label="Unmute" />
            <Control icon="fullscreen" label="Fullscreen" />
          </div>
        </div>
        <aside className="grid content-start gap-8 lg:col-span-4">
          <div className="grid gap-3">
            <div className="flex items-center gap-3">
              {project.placeholder ? <Tag>Sample</Tag> : null}
              <Label>{project.aspect} · {Math.round(project.durationSec)} s</Label>
            </div>
            <h2 id="case-title" className="text-h2">
              {project.title}
            </h2>
          </div>
          <dl className="grid gap-5">
            {[
              ["Brief", project.summary],
              ["Role", project.role],
              ["Craft", project.tools.join(" · ")],
              ["Result", project.result ?? "Result line from client"],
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
        <div className="grid gap-4 lg:col-span-12">
          <Label tone="brass">Next on the reel</Label>
          <ul className="grid grid-cols-3 gap-3 md:gap-6">
            {related.map((r) => (
              <li key={r.id} className="grid gap-2">
                <Poster seed={r.order} aspect="16:9" />
                <span className="font-display text-[1rem] font-bold uppercase leading-none md:text-[1.25rem]">{r.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
