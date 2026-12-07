import projectsData from "@/data/projects.json";
import siteData from "@/data/site.json";
import doorClips from "@/data/doors.json";
import trustData from "@/data/trust.json";
import type { Category, Client, DoorClip, Project, Room, RoomInfo, Site, Testimonial } from "./types";

export const site = siteData as unknown as Site;

export const projects = [...(projectsData.projects as Project[])].sort((a, b) => a.order - b.order);

export const clients = trustData.clients as Client[];

export const testimonials = trustData.testimonials as Testimonial[];

export const categoryLabels: Record<Category, string> = {
  "long-form": "Long Form",
  "short-form": "Short Form",
  microdramas: "Microdramas",
  "short-films": "Short Films",
  "ugc-ads": "UGC Ads",
  "creator-content": "Creator Content",
};

export const categories = Object.keys(categoryLabels) as Category[];

const clips = doorClips as Partial<Record<Room, DoorClip>>;

export const rooms: RoomInfo[] = [
  {
    id: "editing",
    number: "01",
    title: "Editing &",
    accent: "motion",
    blurb: "Story-first cuts, pacing, sound and motion graphics for brands and creators.",
    door: 0,
    categories: ["long-form", "short-form"],
    clip: clips.editing ?? null,
  },
  {
    id: "ai",
    number: "02",
    title: "AI",
    accent: "video",
    blurb: "AI-generated worlds and faces, cut like real film: short films, ads and creator content.",
    door: 1,
    categories: ["short-films", "ugc-ads", "creator-content"],
    clip: clips.ai ?? null,
  },
  {
    id: "drama",
    number: "03",
    title: "Micro",
    accent: "dramas",
    blurb: "Vertical episodic drama: hooks, cliffhangers and cuts that keep the next episode playing.",
    door: 4,
    categories: ["microdramas"],
    clip: clips.drama ?? null,
  },
];

export const roomOf = (category: Category): Room => (rooms.find((r) => r.categories.includes(category)) ?? rooms[0]).id;

export const projectsIn = (category: Category): Project[] => projects.filter((p) => p.category === category);

export const whatsappUrl = (number: string, text = "Hi Piyush, I have a project."): string =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
