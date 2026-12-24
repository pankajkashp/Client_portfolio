import projectsData from "@/data/projects.json";
import siteData from "@/data/site.json";
import trustData from "@/data/trust.json";
import type { Category, Client, Project, Site, Testimonial } from "./types";

export const site = siteData as unknown as Site;

const hiddenCategories: Category[] = ["feature"];

export const projects = (projectsData.projects as Project[]).filter((p) => !hiddenCategories.includes(p.category)).sort((a, b) => a.order - b.order);

export const clients = trustData.clients as Client[];

export const brandCount = trustData.brandCount;

export const moreBrands = Math.max(brandCount - clients.filter((c) => !c.placeholder).length, 0);

export const testimonials = trustData.testimonials as Testimonial[];

export const categoryLabels: Record<Category, string> = {
  microdrama: "Micro Drama",
  ugc: "UGC Ads",
  longform: "Long Form",
  feature: "Feature Video",
};

export const categories = Object.keys(categoryLabels) as Category[];

export const projectsIn = (category: Category): Project[] => projects.filter((p) => p.category === category);

export const whatsappUrl = (number: string, text = "Hi Piyush, I have a project."): string =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
