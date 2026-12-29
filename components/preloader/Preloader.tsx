"use client";

import { useEffect, useRef, useState } from "react";
import { loadGsap, type Gsap, type GsapTimeline } from "@/lib/gsap";
import { framesToTimecode } from "@/lib/timecode";
import { pageReady, within } from "./ready";

const C = 2 * Math.PI * 88;
const MIN = 1.8;
const MAX = 3.0;

const focusHero = () => {
  document.getElementById("hero")?.animate([{ filter: "blur(10px)", transform: "scale(1.03)" }, { filter: "blur(0px)", transform: "none" }], { duration: 800, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" });
};

const finish = () => {
  document.documentElement.classList.remove("intro-lock");
  try {
    sessionStorage.setItem("pu-intro", "skip");
  } catch {}
};

export const Preloader = () => {
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<GsapTimeline | null>(null);

  useEffect(() => {
    const mode = document.documentElement.dataset.intro;
    const el = root.current;
    if (!el || mode === "skip") {
      finish();
      setDone(true);
      return;
    }
    let alive = true;
    let kill = () => {};
    const run = (gsap: Gsap) => {
      el.classList.add("is-driven");
      const q = gsap.utils.selector(el);
      const start = performance.now();
      const ready = pageReady();

      if (mode === "fade") {
        void within(ready, 1200).then(() =>
          gsap.to(el, { autoAlpha: 0, duration: 0.2, onComplete: () => (finish(), setDone(true)) }),
        );
        return;
      }

      const counter = { f: 0 };
      const tc = q("[data-tc]")[0];
      const num = q("[data-num]")[0];
      const t = gsap.timeline({ defaults: { ease: "power2.out" }, onComplete: () => (finish(), setDone(true)) });
      tl.current = t;

      t.to(counter, { f: 24 * 2 + 12, duration: 2, ease: "none", onUpdate: () => tc && (tc.textContent = framesToTimecode(counter.f)) }, 0)
        .fromTo(q("[data-bar]"), { scaleX: 0 }, { scaleX: 0.85, duration: 1.2, ease: "power1.out" }, 0)
        .fromTo(q("[data-leader]"), { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.2 }, 0.15);

      ["3", "2", "1"].forEach((n, i) => {
        const at = 0.25 + i * 0.3;
        t.call(() => num && (num.textContent = n), [], at).fromTo(q("[data-sweep]"), { strokeDashoffset: C / 2 }, { strokeDashoffset: 0, duration: 0.3, ease: "none" }, at);
      });

      t.addLabel("hold", 1.15)
        .addPause("hold", () => {
          const elapsed = (performance.now() - start) / 1000;
          void within(ready, (MAX - 0.85 - elapsed) * 1000).then(() => {
            const wait = Math.max(0, MIN - 0.85 - (performance.now() - start) / 1000);
            window.setTimeout(() => t.play(), wait * 1000);
          });
        })
        .to(q("[data-bar]"), { scaleX: 1, duration: 0.15 }, "hold")
        .to(q("[data-leader]"), { autoAlpha: 0, scale: 1.04, duration: 0.15 }, "hold")
        .fromTo(q("[data-slate]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.22 }, "hold+=0.05")
        .fromTo(q("[data-stick]"), { rotate: -24 }, { rotate: 0, duration: 0.16, ease: "power4.in" }, "hold+=0.3")
        .addLabel("clap", "hold+=0.46")
        .fromTo(q("[data-flash]"), { opacity: 0 }, { opacity: 0.9, duration: 0.05, ease: "none" }, "clap")
        .to(q("[data-flash]"), { opacity: 0, duration: 0.3 }, "clap+=0.05")
        .to(el, { opacity: 0, duration: 0.35, ease: "power1.inOut" }, "clap+=0.08")
        .call(focusHero, [], "clap+=0.05");
      kill = () => t.kill();
    };
    void loadGsap().then((gsap) => {
      if (!alive) return;
      if (document.documentElement.dataset.intro === "skip") {
        finish();
        setDone(true);
        return;
      }
      run(gsap);
    });
    return () => {
      alive = false;
      kill();
    };
  }, []);

  const skip = () => {
    const t = tl.current;
    if (t) t.progress(1);
    else {
      finish();
      setDone(true);
    }
  };

  if (done) return null;

  return (
    <div ref={root} id="preloader" role="status" aria-label="Loading intro" className="fixed inset-0 z-[80] grid place-items-center bg-ink text-paper">
      <div className="absolute left-(--gutter) top-6 flex items-center gap-3 font-mono text-label">
        <span aria-hidden="true" className="size-2.5 animate-[rec-blink_1s_steps(1)_infinite] rounded-full bg-rec" />
        <span data-tc className="tabular-nums">
          00:00:00:00
        </span>
      </div>
      <div className="absolute inset-x-(--gutter) bottom-8 grid gap-3 md:bottom-10">
        <span aria-hidden="true" className="block h-px bg-ink-line">
          <span data-bar className="block h-px origin-left scale-x-0 bg-brass" />
        </span>
        <div className="flex items-center justify-between">
          <span className="font-mono text-label uppercase text-steel">Piyush Upadhyay · Reel 2026</span>
          <button type="button" onClick={skip} className="min-h-11 px-2 font-mono text-label uppercase text-paper-dim hover:text-paper">
            Skip intro
          </button>
        </div>
      </div>

      <svg data-leader viewBox="0 0 200 200" aria-hidden="true" className="invisible absolute w-[min(62vw,360px)] opacity-0">
        <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(233,226,211,0.25)" />
        <circle cx="100" cy="100" r="74" fill="none" stroke="rgba(233,226,211,0.55)" />
        <circle
          data-sweep
          cx="100"
          cy="100"
          r="44"
          fill="none"
          stroke="rgba(200,150,62,0.28)"
          strokeWidth="88"
          strokeDasharray={C / 2}
          strokeDashoffset={C / 2}
          transform="rotate(-90 100 100)"
          pathLength={C / 2}
        />
        <path d="M0 100H200M100 0V200" stroke="rgba(233,226,211,0.25)" />
        <text data-num x="100" y="130" textAnchor="middle" fill="#E9E2D3" style={{ font: "800 92px var(--font-display)", fontVariationSettings: "'opsz' 72" }}>
          3
        </text>
      </svg>

      <figure data-slate className="invisible absolute w-[min(84vw,460px)] opacity-0">
        <div className="relative h-8 sm:h-10">
          <div data-stick className="absolute inset-0 flex origin-bottom-left overflow-hidden border border-paper/80 bg-ink">
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i} className="h-full flex-1 -skew-x-[24deg] odd:bg-paper even:bg-ink" />
            ))}
          </div>
        </div>
        <div className="mt-0.5 flex h-8 overflow-hidden border border-paper/80 bg-ink sm:h-10">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className="h-full flex-1 -skew-x-[24deg] odd:bg-paper even:bg-ink" />
          ))}
        </div>
        <div className="grid gap-1 border border-t-0 border-paper/80 bg-ink-raised px-5 py-5">
          <span className="font-display text-[clamp(1.75rem,6vw,2.75rem)] font-extrabold uppercase leading-none">Piyush Upadhyay</span>
          <span className="font-mono text-label uppercase text-brass">Turning potential into brands.</span>
        </div>
      </figure>

      <span aria-hidden="true" className="light-leak pointer-events-none absolute -inset-[10%]" />
      <span data-flash aria-hidden="true" className="pointer-events-none absolute inset-0 bg-paper opacity-0" />
    </div>
  );
};
