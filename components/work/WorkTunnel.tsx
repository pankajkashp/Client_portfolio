import { projects } from "@/lib/content";
import { posterFor } from "@/lib/media";
import { FilmTunnel } from "./FilmTunnel";

const frames = Array.from({ length: 40 }, (_, i) => {
  const p = projects[(i * 7) % projects.length];
  return { id: `${p.id}-${i}`, seed: p.order + i, aspect: p.aspect, poster: posterFor(p) };
});

export const WorkTunnel = () => <FilmTunnel frames={frames} />;
