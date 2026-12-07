import { Section } from "@/components/ui";
import { projects, rooms } from "@/lib/content";
import { WorkBrowser } from "./WorkBrowser";

export const WorkGrid = () => (
  <Section id="work" eyebrow={`${projects.length} films · ${rooms.length} rooms · pick a door`} title={<>Selected <span className="accent">work.</span></>}>
    <WorkBrowser projects={projects} />
  </Section>
);
