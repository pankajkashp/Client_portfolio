import { Container, Label } from "@/components/ui";
import { projectsIn, services } from "@/lib/content";
import { cn } from "@/lib/cn";
import { DoorStandIn } from "./DoorStandIn";
import { ServicesEdl } from "./ServicesEdl";

export const Doors = () => (
  <section id="doors" aria-labelledby="doors-title" className="relative overflow-hidden py-(--section-y)">
    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(60%_50%_at_50%_10%,rgba(200,150,62,0.10),transparent_70%)]" />
    <Container className="relative grid gap-14 md:gap-20">
      <header className="grid gap-4 md:justify-items-center md:text-center">
        <Label tone="brass">Five rooms · five kinds of cut</Label>
        <h2 id="doors-title" className="text-h2">
          Step <span className="accent">inside.</span>
        </h2>
      </header>

      <div aria-hidden="true" className="relative hidden h-[560px] md:block">
        <span className="absolute inset-x-[-10%] bottom-0 h-[38%] bg-[linear-gradient(180deg,transparent,rgba(21,19,17,0.9))] [transform:perspective(800px)_rotateX(60deg)] [transform-origin:bottom]" />
        <div className="absolute inset-0 flex items-end justify-center gap-[3%] pb-14">
          {services.map((s, i) => {
            const p = projectsIn(s.category)[0];
            const offset = Math.abs(i - 2);
            return (
              <DoorStandIn
                key={s.category}
                number={s.number}
                title={s.title}
                open={i === 2}
                near={i === 1}
                seed={p?.order ?? i}
                aspect={p?.aspect ?? "16:9"}
                className={cn("w-[14%]", offset === 2 && "mb-6 scale-[0.9]", offset === 1 && "mb-2 scale-[0.96]")}
              />
            );
          })}
        </div>
      </div>

      <div aria-hidden="true" className="-mx-(--gutter) flex snap-x snap-mandatory gap-5 overflow-x-auto px-[22%] pb-12 md:hidden">
        {services.map((s, i) => {
          const p = projectsIn(s.category)[0];
          return (
            <DoorStandIn
              key={s.category}
              number={s.number}
              title={s.title}
              open={i === 0}
              seed={p?.order ?? i}
              aspect={p?.aspect ?? "16:9"}
              className={cn("w-[56vw] shrink-0 snap-center", i !== 0 && "opacity-60")}
            />
          );
        })}
      </div>

      <ServicesEdl />
    </Container>
  </section>
);
