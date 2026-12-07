export type Category = "edits-reels" | "ai-video" | "motion-graphics" | "ads-brand" | "short-film";

export type Aspect = "16:9" | "9:16" | "1:1";

export type Project = {
  id: string;
  title: string;
  category: Category;
  year: number;
  role: string;
  tools: string[];
  client: string | null;
  summary: string;
  result: string | null;
  aspect: Aspect;
  durationSec: number;
  poster: { w640: string; w1280: string; alt: string };
  preview: { mp4: string; webm: string };
  bunnyVideoId: string;
  featured: boolean;
  order: number;
  placeholder: boolean;
};

export type Stat = { id: string; label: string; value: number; suffix: string; placeholder: boolean };

export type Site = {
  name: string;
  tagline: string;
  subline: string;
  email: string;
  whatsapp: string;
  socials: { label: string; url: string }[];
  stats: Stat[];
  clientCountries: string[];
  contactChannels: Array<"whatsapp" | "email" | "linkedin">;
  bio: string[];
  basedIn: string;
  timezone: string;
  availability: string;
  photos: { id: string; frame: string; alt: string; placeholder: boolean }[];
  placeholder: boolean;
};

export type Client = { id: string; name: string; country: string; work: string; logo: string | null; placeholder: boolean };

export type Testimonial = { id: string; quote: string; name: string; role: string; country: string; placeholder: boolean };

export type Service = {
  category: Category;
  number: string;
  title: string;
  formats: Aspect[];
  length: string;
  includes: string;
  placeholder: boolean;
};
