import { projects } from "@/lib/content";
import { posterFor } from "@/lib/media";
import { FilmTunnel } from "./FilmTunnel";
import { ToolRow, ToolTitle } from "./ToolRow";

const frames = Array.from({ length: 40 }, (_, i) => {
  const p = projects[(i * 7) % projects.length];
  return { id: `${p.id}-${i}`, seed: p.order + i, aspect: p.aspect, poster: posterFor(p) };
});

export const WorkTunnel = () => (
  <>
    <FilmTunnel frames={frames} />
    <div className="grid gap-8 px-(--gutter) pt-12 md:hidden motion-reduce:grid">
      <ToolTitle />
      <ToolRow className="mx-auto w-full max-w-[960px]" />
    </div>
  </>
);
