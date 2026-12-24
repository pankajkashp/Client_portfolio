import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Contact } from "@/components/contact/Contact";
import { Hero } from "@/components/hero/Hero";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { PreloaderFrames } from "@/components/preloader/PreloaderFrames";
import { Numbers } from "@/components/numbers/Numbers";
import { FilmStrip } from "@/components/strip/FilmStrip";
import { Testimonials } from "@/components/trust/Testimonials";
import { WorkedWith } from "@/components/trust/WorkedWith";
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
  numbers: (
    <>
      <Numbers />
      <FilmStrip label="Work film strip" />
    </>
  ),
  clients: <WorkedWith />,
  work: <WorkGrid />,
  "work-modal": <WorkGrid />,
  words: <Testimonials />,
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
