export interface ExperienceItem {
  period: string;
  title: string;
  company: string;
}

export interface EducationItem {
  period: string;
  title: string;
  school: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface Profile {
  id: string;
  name: string;
  role: string | null;
  logo_text: string | null;
  hero_left_text: string | null;
  hero_right_text: string | null;
  hero_greeting: string | null;
  hero_intro: string | null;
  hero_photo_url: string | null;
  photo_url: string | null;
  bio: string | null;
  location: string | null;
  email: string | null;
  cv_url: string | null;
  skills: string[];
  tools: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  socials: SocialLink[];
  contact_heading: string | null;
  updated_at?: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sort_order: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  link: string | null;
  sort_order: number;
}

export interface TestimonialItem {
  id: string;
  name: string;
  job_title: string | null;
  company: string | null;
  avatar_url: string | null;
  quote: string;
  visible: boolean;
  sort_order: number;
}

export interface WorkstationStep {
  title: string;
  description: string;
}

export interface Workstation {
  id: string;
  title: string | null;
  body: string | null;
  image_url: string | null;
  steps: WorkstationStep[];
}

export interface ExternalLink {
  label: string;
  url: string;
}

export type ProjectBlock =
  | { id: string; type: "text"; heading?: string; content: string }
  | { id: string; type: "image_full"; url: string; caption?: string; alt?: string }
  | {
      id: string;
      type: "image_grid_2";
      images: { url: string; caption?: string; alt?: string }[];
    }
  | {
      id: string;
      type: "image_grid_3";
      images: { url: string; caption?: string; alt?: string }[];
    }
  | { id: string; type: "video"; url: string; caption?: string }
  | { id: string; type: "quote"; content: string; author?: string }
  | { id: string; type: "code"; language?: string; code: string };

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  year: number | null;
  summary: string | null;
  role: string | null;
  client: string | null;
  duration: string | null;
  tools: string[];
  problem: string | null;
  solution: string | null;
  result: string | null;
  cover_url: string | null;
  gallery_urls: string[];
  external_links: ExternalLink[];
  blocks: ProjectBlock[];
  featured: boolean;
  status: "draft" | "published";
  sort_order: number;
  seo_title: string | null;
  seo_description: string | null;
  og_image_url: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface MessageItem {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface SiteSettings {
  id: string;
  site_title: string | null;
  site_description: string | null;
  favicon_url: string | null;
  og_image_url: string | null;
  primary_color: string;
  accent_color: string;
  animations_enabled: boolean;
}

export interface PortfolioData {
  profile: Profile;
  stats: StatItem[];
  services: ServiceItem[];
  projects: Project[];
  testimonials: TestimonialItem[];
  workstation: Workstation;
  settings: SiteSettings;
}
