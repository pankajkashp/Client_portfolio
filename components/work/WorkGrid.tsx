import { Section } from "@/components/ui";
import { projects } from "@/lib/content";
import { WorkReel } from "./WorkReel";

export const WorkGrid = () => (
  <Section id="work" eyebrow={`${projects.length} videos · hover to preview, click to watch`} title={<span className="block text-display-l leading-[0.92]">Watch the <span className="accent">work.</span></span>}>
    <WorkReel projects={projects} />
  </Section>
);
