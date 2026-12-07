"use client";

import { useRouter } from "next/navigation";
import { Label } from "@/components/ui";
import { rooms } from "@/lib/content";
import type { Project } from "@/lib/types";
import { CaseModal } from "./CaseModal";
import { diveInto } from "./dive";
import { RoomDoor } from "./RoomDoor";
import { useWorkParams } from "./work-url";

const LANDED_MS = 4000;

const landed = (path: string) =>
  new Promise<void>((done) => {
    const until = performance.now() + LANDED_MS;
    const check = () => {
      if ((window.location.pathname === path && document.getElementById("room-top")) || performance.now() > until) done();
      else requestAnimationFrame(check);
    };
    check();
  });

export const WorkBrowser = ({ projects }: { projects: Project[] }) => {
  const router = useRouter();
  const params = useWorkParams();
  const open = projects.find((p) => p.id === params.p) ?? null;

  const enter = (id: string, door: Element | null, opened: boolean) => {
    const path = `/work/${id}`;
    router.prefetch(path);
    diveInto(
      door,
      () => {
        router.push(path, { scroll: true });
        return landed(path);
      },
      opened,
    );
  };

  return (
    <div className="grid gap-10 md:gap-14">
      <div className="grid justify-items-center gap-3 pt-4 text-center md:pt-6">
        <p className="font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05] text-paper">
          Open a <span className="accent">door</span> to see the work types.
        </p>
        <Label>
          <span className="hidden md:inline">Rest your cursor on a door to step inside</span>
          <span className="md:hidden">Tap a door to step inside</span>
        </Label>
      </div>
      <div className="flex flex-wrap items-start justify-center gap-x-[6vw] gap-y-14 md:flex-nowrap md:gap-x-[6vw]">
        {rooms.map((r) => (
          <RoomDoor key={r.id} room={r} projects={projects} onEnter={() => router.prefetch(`/work/${r.id}`)} onPick={(door, opened) => enter(r.id, door, opened)} />
        ))}
      </div>
      <CaseModal project={open} projects={projects} />
    </div>
  );
};
