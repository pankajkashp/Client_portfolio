import { Section } from "@/components/ui";
import { projects } from "@/lib/content";
import { WorkReel } from "./WorkReel";

export const WorkGrid = () => (
  <Section id="work" eyebrow={`${projects.length} films · pick a type`} title={<>Selected <span className="accent">work.</span></>}>
    <WorkReel projects={projects} />
  </Section>
);
