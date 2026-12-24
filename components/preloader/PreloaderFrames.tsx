import { Label, RecDot, Slate, Timecode } from "@/components/ui";

const Panel = ({ caption, children }: { caption: string; children: React.ReactNode }) => (
  <figure className="grid gap-3">
    <div className="relative aspect-video overflow-hidden border border-ink-line bg-ink md:aspect-[4/5]">{children}</div>
    <figcaption>
      <Label>{caption}</Label>
    </figcaption>
  </figure>
);

export const PreloaderFrames = () => (
  <section aria-label="Preloader key frames" className="mx-auto grid max-w-(--container) gap-8 px-(--gutter) py-16 md:grid-cols-3">
    <Panel caption="0.0 s · Timecode">
      <div className="absolute left-5 top-5 flex items-center gap-3">
        <RecDot />
        <Timecode frames={0} className="text-label text-paper" />
      </div>
      <div className="absolute inset-x-5 bottom-5 grid gap-2">
        <div className="h-px bg-ink-line">
          <span className="block h-px w-[18%] bg-brass" />
        </div>
        <Label>Loading 18%</Label>
      </div>
    </Panel>
    <Panel caption="0.9 s · Leader 3-2-1">
      <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 m-auto w-[78%]">
        <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(233,226,211,0.35)" strokeWidth="1" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(233,226,211,0.6)" strokeWidth="1" />
        <path d="M100 100 L100 12 A88 88 0 0 1 188 100 Z" fill="rgba(200,150,62,0.22)" />
        <path d="M0 100H200M100 0V200" stroke="rgba(233,226,211,0.25)" strokeWidth="1" />
        <text x="100" y="128" textAnchor="middle" fill="#E9E2D3" style={{ font: "800 84px var(--font-display)", fontVariationSettings: "'opsz' 72" }}>
          2
        </text>
      </svg>
    </Panel>
    <Panel caption="2.0 s · Slate clap, then flash">
      <div className="absolute inset-0 grid place-content-center p-6">
        <Slate
          open
          title="Piyush Upadhyay"
          fields={[
            { label: "Scene", value: "Into brands" },
            { label: "Take", value: "Potential" },
          ]}
          className="w-[min(100%,340px)]"
        />
      </div>
    </Panel>
  </section>
);
