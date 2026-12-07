import { Button, Section } from "@/components/ui";
import { categories, categoryLabels, projects } from "@/lib/content";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./ProjectCard";

const filters = [{ id: "all", label: "All" }, ...categories.map((c) => ({ id: c, label: categoryLabels[c] }))];

export const WorkGrid = () => {
  const visible = projects.slice(0, 9);
  return (
    <Section id="work" eyebrow={`${projects.length} films · 5 categories`} title={<>Selected <span className="accent">work.</span></>}>
      <div className="grid gap-10 md:gap-14">
        <div role="toolbar" aria-label="Filter work by category" className="-mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) md:mx-0 md:flex-wrap md:px-0">
          {filters.map((f, i) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={i === 0}
              className={cn(
                "min-h-11 shrink-0 border px-4 font-mono text-label uppercase transition-colors duration-200",
                i === 0 ? "border-brass bg-brass text-ink" : "border-ink-line text-paper-dim hover:border-paper-dim hover:text-paper",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <ul className="columns-1 gap-8 md:columns-2 lg:columns-3 [&>li]:mb-12 [&>li]:break-inside-avoid">
          {visible.map((p, i) => (
            <li key={p.id}>
              <ProjectCard project={p} active={i === 1} />
            </li>
          ))}
        </ul>
        <div className="flex justify-center">
          <Button variant="ghost">Load more · {Math.max(projects.length - visible.length, 0)}</Button>
        </div>
      </div>
    </Section>
  );
};
