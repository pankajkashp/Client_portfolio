export type Category = "long-form" | "short-form" | "microdramas" | "short-films" | "ugc-ads" | "creator-content";

export type Room = "editing" | "ai" | "drama";

export type DoorClip = { mp4: string; poster: string; open: string; aspect: "9:16" | "16:9" };

export type RoomInfo = { id: Room; number: string; title: string; accent: string; blurb: string; door: number; categories: Category[]; clip: DoorClip | null };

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
  preview: { mp4: string; webm?: string } | null;
  video: VideoSource | null;
  featured: boolean;
  order: number;
  placeholder: boolean;
};

export type VideoSource = { kind: "hls"; url: string } | { kind: "file"; url: string } | { kind: "youtube"; id: string };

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
  photos: Photo[];
  heroPhoto: HeroPhoto;
  placeholder: boolean;
  showreel: Showreel;
  grade: GradePair;
};

export type HeroPhoto = { src: string | null; alt: string; placeholder: boolean };

export type Photo = { id: string; frame: string; alt: string; src: string | null; placeholder: boolean };

export type GradePair = { raw: string | null; graded: string | null; alt: string; placeholder: boolean };

export type Showreel = {
  preview: { mp4: string; webm?: string } | null;
  poster: { w640: string; w1280: string; alt: string } | null;
  videoId: string | null;
  durationSeconds: number;
  placeholder: boolean;
};

export type Client = { id: string; name: string; country: string; work: string; logo: string | null; placeholder: boolean };

export type Testimonial = { id: string; quote: string; name: string; role: string; company: string; country: string; rating: number | null; project: string | null; url: string | null; placeholder: boolean };

