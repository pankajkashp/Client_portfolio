import type { Metadata } from "next";
import { Grain } from "@/components/ui";
import { ReelStandIn } from "@/components/hero/ReelStandIn";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function OgPage() {
  return (
    <main className="relative grid h-[630px] w-[1200px] overflow-hidden bg-ink px-16 py-14">
      <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_70%_at_78%_40%,rgba(200,150,62,0.28),transparent_70%)]" />
      <ReelStandIn className="absolute -right-16 top-16 w-[460px] opacity-90" />
      <div className="relative z-10 flex items-center gap-3 font-mono text-[15px] uppercase tracking-[0.14em] text-paper">
        <span className="size-3 rounded-full bg-rec" /> 00:00:00:00 · Piyush Upadhyay
      </div>
      <h1 className="relative z-10 mt-auto font-display text-[128px] font-extrabold uppercase leading-[0.84]">
        Turning
        <br />
        potential
        <br />
        into <span className="accent">brands.</span>
      </h1>
      <p className="relative z-10 mt-8 font-mono text-[16px] uppercase tracking-[0.14em] text-brass">Video editor &amp; AI video · Working worldwide</p>
      <Grain opacity={0.1} />
    </main>
  );
}
