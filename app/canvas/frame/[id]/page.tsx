import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";
import { Doors } from "@/components/doors/Doors";
import { Hero } from "@/components/hero/Hero";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { PreloaderFrames } from "@/components/preloader/PreloaderFrames";
import { Process } from "@/components/process/Process";
import { Showreel } from "@/components/showreel/Showreel";
import { FilmStrip } from "@/components/strip/FilmStrip";
import { Timeline } from "@/components/timeline/Timeline";
import { Testimonials } from "@/components/trust/Testimonials";
import { WorkedWith } from "@/components/trust/WorkedWith";
import { CaseModal } from "@/components/work/CaseModal";
import { WorkGrid } from "@/components/work/WorkGrid";
import { canvasFrames } from "@/lib/canvas-frames";

export const metadata: Metadata = { robots: { index: false, follow: false } };

const frames: Record<string, ReactNode> = {
  preloader: <PreloaderFrames />,
  hero: (
    <>
      <Nav />
      <Hero />
    </>
  ),
  showreel: (
    <>
      <Showreel />
      <FilmStrip label="Work film strip" />
    </>
  ),
  clients: <WorkedWith />,
  doors: <Doors />,
  work: <WorkGrid />,
  "work-modal": <CaseModal />,
  timeline: <Timeline />,
  words: <Testimonials />,
  about: <About />,
  process: <Process />,
  contact: (
    <>
      <FilmStrip label="More work" />
      <Contact />
      <Footer />
    </>
  ),
};

export const generateStaticParams = () => canvasFrames.map((f) => ({ id: f.id }));

export default async function CanvasFramePage({ params }: PageProps<"/canvas/frame/[id]">) {
  const { id } = await params;
  const frame = frames[id];
  if (!frame) notFound();
  return <main id="main">{frame}</main>;
}
