import Image from "next/image";
import { Grain, RecDot, Timecode } from "@/components/ui";
import { site } from "@/lib/content";
import { LetterPortal } from "./LetterPortal";
import { PortalLoop } from "./PortalLoop";

const loop = site.loops.portal;

export const Portal = () => (
  <LetterPortal>
    <Image src={loop.phonePoster} alt="" fill sizes="100vw" className="object-cover object-[50%_30%] md:hidden" />
    <Image src={loop.poster} alt="" fill sizes="100vw" className="object-cover object-[50%_35%] max-md:hidden" />
    <PortalLoop sources={{ mp4: loop.mp4 }} audio={loop.audio} className="object-[50%_35%] max-md:hidden" />
    <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,11,10,0.55),rgba(12,11,10,0.15)_35%,rgba(12,11,10,0.2)_60%,rgba(12,11,10,0.9))]" />
    <span className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_45%,rgba(12,11,10,0.75))]" />
    <span data-portal-reveal className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,11,10,0.9),rgba(12,11,10,0.65)_45%,transparent_80%)] opacity-0 motion-reduce:opacity-100" />
    <Grain opacity={0.1} />
    <span className="absolute left-(--gutter) top-24 flex items-center gap-3 font-mono text-label text-paper">
      <RecDot label="Edit bay · Live" />
    </span>
    <span className="absolute right-(--gutter) top-24 font-mono text-label text-paper">
      <Timecode frames={24 * 60 * 60} className="tc-flicker" />
    </span>
    <div data-portal-reveal className="absolute inset-x-(--gutter) bottom-[12%] grid gap-4 opacity-0 motion-reduce:opacity-100">
      <span className="font-mono text-label uppercase tracking-[0.14em] text-brass">Editing · AI · Story</span>
      <p className="font-display text-display-l font-extrabold uppercase leading-[0.9] text-paper">
        Where creativity
        <br />
        meets <span className="accent normal-case">technology.</span>
      </p>
      <span className="font-mono text-label uppercase tracking-[0.14em] text-paper-dim">Next · the numbers ↓</span>
    </div>
  </LetterPortal>
);
