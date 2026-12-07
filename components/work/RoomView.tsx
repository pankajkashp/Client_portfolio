import Link from "next/link";
import { Container, Label } from "@/components/ui";
import { cn } from "@/lib/cn";
import { categoryLabels, rooms } from "@/lib/content";
import type { Project, RoomInfo } from "@/lib/types";
import { RoomReel } from "./RoomReel";

const count = (room: RoomInfo, projects: Project[]) => projects.filter((p) => room.categories.includes(p.category)).length;

const RoomSwitch = ({ current, projects }: { current: RoomInfo; projects: Project[] }) => (
  <nav aria-label="Rooms" className="grid grid-cols-3 border border-ink-line md:grid-cols-1 md:border-0 md:border-l">
    {rooms.map((r) => {
      const on = r.id === current.id;
      return (
        <Link
          key={r.id}
          href={`/work/${r.id}`}
          aria-current={on ? "page" : undefined}
          className={cn(
            "grid min-h-16 content-center gap-1.5 px-3 py-3 transition-colors md:-ml-px md:border-l-2 md:px-5 md:py-5",
            on ? "bg-paper text-ink md:border-brass md:bg-transparent md:text-paper" : "text-paper-dim hover:text-paper md:border-transparent",
          )}
        >
          <span className={cn("font-mono text-label uppercase", on ? "text-ink/60 md:text-brass" : "text-brass")}>
            Room {r.number} · {count(r, projects)}
          </span>
          <span className="font-display text-[1.05rem] font-extrabold uppercase leading-none md:text-[1.6rem]">
            {r.title} <span className="accent normal-case">{r.accent}</span>
          </span>
        </Link>
      );
    })}
  </nav>
);

export const RoomView = ({ room, projects }: { room: RoomInfo; projects: Project[] }) => (
  <Container className="grid gap-10 pt-28 pb-(--section-y) md:grid-cols-[minmax(200px,240px)_1fr] md:gap-16 md:pt-36">
    <aside className="grid content-start gap-6 md:sticky md:top-28 md:self-start">
      <Link href="/#work" className="inline-flex min-h-11 items-center gap-2 font-mono text-label uppercase text-steel hover:text-paper">
        ← All doors
      </Link>
      <RoomSwitch current={room} projects={projects} />
    </aside>
    <div className="grid content-start gap-10">
      <header id="room-top" className="grid gap-4">
        <Label tone="brass">
          Room {room.number} · {count(room, projects)} films
        </Label>
        <h1 className="font-display text-[clamp(3.25rem,9vw,8.5rem)] font-extrabold uppercase leading-[0.85]">
          {room.title} <span className="accent normal-case">{room.accent}</span>
        </h1>
        <p className="font-mono text-label uppercase text-paper-dim">{room.categories.map((c) => categoryLabels[c]).join(" · ")}</p>
      </header>
      <RoomReel room={room} projects={projects} />
    </div>
  </Container>
);
