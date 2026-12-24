import { Section } from "@/components/ui";
import { site } from "@/lib/content";
import { ContactSheet, Globe, YearTrack } from "./backdrops";
import { StatPanel } from "./StatPanel";

const stat = (id: string) => site.stats.find((s) => s.id === id && !s.placeholder);

const projects = stat("projects");
const years = stat("years");
const countries = stat("countries");

export const Numbers = () => (
  <Section id="numbers" eyebrow="Track record" title={<>The numbers, <span className="accent">so far.</span></>}>
    <ul className="grid gap-3 md:grid-cols-12 md:grid-rows-2 md:gap-5">
      {projects ? (
        <StatPanel stat={projects} big className="min-h-[440px] md:col-span-8 md:row-span-2 md:min-h-[620px]">
          <ContactSheet />
        </StatPanel>
      ) : null}
      {years ? (
        <StatPanel stat={years} className="min-h-[270px] md:col-span-4">
          <YearTrack years={years.value} />
        </StatPanel>
      ) : null}
      {countries ? (
        <StatPanel stat={countries} className="min-h-[270px] md:col-span-4">
          <Globe />
        </StatPanel>
      ) : null}
    </ul>
  </Section>
);
