"use client";

import { Button } from "@/components/ui";
import type { Project } from "@/lib/types";
import { ProjectCard } from "./ProjectCard";
import { setWorkParams } from "./work-url";

export const LeadCard = ({ project, eager }: { project: Project; eager?: boolean }) => (
  <div className="grid items-center gap-6 md:grid-cols-12 md:gap-10">
    <div className="md:col-span-8">
      <ProjectCard project={project} bare eager={eager} />
    </div>
    <div className="grid justify-items-start gap-5 md:col-span-4">
      <h3 className="text-h2">{project.title}</h3>
      <p className="text-body-l text-paper-dim">{project.summary}</p>
      <Button onClick={() => setWorkParams({ p: project.id }, "push")}>Watch the film</Button>
    </div>
  </div>
);
