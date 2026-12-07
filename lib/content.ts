import projectsData from "@/data/projects.json";
import servicesData from "@/data/services.json";
import siteData from "@/data/site.json";
import trustData from "@/data/trust.json";
import type { Category, Client, Project, Service, Site, Testimonial } from "./types";

export const site = siteData as unknown as Site;

export const projects = [...(projectsData.projects as Project[])].sort((a, b) => a.order - b.order);

export const services = servicesData.services as Service[];

export const clients = trustData.clients as Client[];

export const testimonials = trustData.testimonials as Testimonial[];

export const categoryLabels: Record<Category, string> = {
  "edits-reels": "Edits / Reels",
  "ai-video": "AI Video",
  "motion-graphics": "Motion Graphics",
  "ads-brand": "Ads / Brand",
  "short-film": "Short Film",
};

export const categories = Object.keys(categoryLabels) as Category[];

export const projectsIn = (category: Category): Project[] => projects.filter((p) => p.category === category);

export const whatsappUrl = (number: string, text = "Hi Piyush, I have a project."): string =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
