import { About } from "@/components/about/About";
import { Backdrop } from "@/components/backdrop/Backdrop";
import { Contact } from "@/components/contact/Contact";
import { Hero } from "@/components/hero/Hero";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { Portal } from "@/components/portal/Portal";
import { Preloader } from "@/components/preloader/Preloader";
import { Process } from "@/components/process/Process";
import { Showreel } from "@/components/showreel/Showreel";
import { FilmStrip } from "@/components/strip/FilmStrip";
import { Timeline } from "@/components/timeline/Timeline";
import { Testimonials } from "@/components/trust/Testimonials";
import { WorkedWith } from "@/components/trust/WorkedWith";
import { WorkGrid } from "@/components/work/WorkGrid";
import { WorkTunnel } from "@/components/work/WorkTunnel";
import { clients, testimonials } from "@/lib/content";
import { jsonLd } from "@/lib/seo";

const isProd = process.env.NODE_ENV === "production" && process.env.STRICT_CONTENT === "1";
const showClients = !isProd || clients.some((c) => !c.placeholder);
const showWords = process.env.NODE_ENV !== "production" || testimonials.some((t) => !t.placeholder);

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
      <Preloader />
      <Nav />
      <main id="main" tabIndex={-1} className="relative isolate outline-none">
        <Backdrop />
        <Hero />
        <Portal />
        <Showreel />
        <FilmStrip label="Work film strip" />
        {showClients ? <WorkedWith /> : null}
        <WorkTunnel />
        <WorkGrid />
        <Timeline />
        {showWords ? <Testimonials /> : null}
        <About />
        <Process />
        <FilmStrip label="More work" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
