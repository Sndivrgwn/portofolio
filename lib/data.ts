import { cacheLife, cacheTag } from "next/cache";
import { createPublicSupabaseClient } from "./supabase/server";
import { SEED_PORTFOLIO_DATA } from "./seed-data";
import type {
  PortfolioData,
  Profile,
  Project,
  ServiceItem,
  SiteSettings,
  StatItem,
  TestimonialItem,
  Workstation,
} from "./types";

export async function getPortfolioData(): Promise<PortfolioData> {
  "use cache";
  cacheTag("portfolio");
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return SEED_PORTFOLIO_DATA;
  }

  try {
    const [
      profileRes,
      statsRes,
      servicesRes,
      projectsRes,
      testimonialsRes,
      workstationRes,
      settingsRes,
    ] = await Promise.all([
      supabase.from("profile").select("*").limit(1).maybeSingle(),
      supabase.from("stats").select("*").order("sort_order", { ascending: true }),
      supabase.from("services").select("*").order("sort_order", { ascending: true }),
      supabase
        .from("projects")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase
        .from("testimonials")
        .select("*")
        .eq("visible", true)
        .order("sort_order", { ascending: true }),
      supabase.from("workstation").select("*").limit(1).maybeSingle(),
      supabase.from("site_settings").select("*").limit(1).maybeSingle(),
    ]);

    const profile: Profile = profileRes.data
      ? {
          ...SEED_PORTFOLIO_DATA.profile,
          ...profileRes.data,
          skills: Array.isArray(profileRes.data.skills)
            ? profileRes.data.skills
            : [],
          tools: Array.isArray(profileRes.data.tools)
            ? profileRes.data.tools
            : [],
          experience: Array.isArray(profileRes.data.experience)
            ? profileRes.data.experience
            : [],
          education: Array.isArray(profileRes.data.education)
            ? profileRes.data.education
            : [],
          socials: Array.isArray(profileRes.data.socials)
            ? profileRes.data.socials
            : [],
        }
      : SEED_PORTFOLIO_DATA.profile;

    const stats: StatItem[] =
      statsRes.data && statsRes.data.length > 0
        ? statsRes.data.map((s) => ({
            ...s,
            value: Number(s.value),
            suffix: s.suffix ?? "",
          }))
        : SEED_PORTFOLIO_DATA.stats;

    const services: ServiceItem[] =
      servicesRes.data && servicesRes.data.length > 0
        ? servicesRes.data
        : SEED_PORTFOLIO_DATA.services;

    const projects: Project[] =
      projectsRes.data && projectsRes.data.length > 0
        ? projectsRes.data.map((p) => ({
            ...p,
            tools: Array.isArray(p.tools) ? p.tools : [],
            gallery_urls: Array.isArray(p.gallery_urls) ? p.gallery_urls : [],
            external_links: Array.isArray(p.external_links)
              ? p.external_links
              : [],
            blocks: Array.isArray(p.blocks) ? p.blocks : [],
          }))
        : SEED_PORTFOLIO_DATA.projects;

    const testimonials: TestimonialItem[] =
      testimonialsRes.data && testimonialsRes.data.length > 0
        ? testimonialsRes.data
        : SEED_PORTFOLIO_DATA.testimonials;

    const workstation: Workstation = workstationRes.data
      ? {
          ...SEED_PORTFOLIO_DATA.workstation,
          ...workstationRes.data,
          steps: Array.isArray(workstationRes.data.steps)
            ? workstationRes.data.steps
            : [],
        }
      : SEED_PORTFOLIO_DATA.workstation;

    const settings: SiteSettings = settingsRes.data
      ? {
          ...SEED_PORTFOLIO_DATA.settings,
          ...settingsRes.data,
        }
      : SEED_PORTFOLIO_DATA.settings;

    return {
      profile,
      stats,
      services,
      projects,
      testimonials,
      workstation,
      settings,
    };
  } catch {
    return SEED_PORTFOLIO_DATA;
  }
}

export async function getPublishedProjectBySlug(slug: string): Promise<{
  project: Project | null;
  nextProject: Project | null;
  profile: Profile;
  settings: SiteSettings;
}> {
  "use cache";
  cacheTag("portfolio", `project-${slug}`);
  cacheLife("minutes");

  const data = await getPortfolioData();
  const index = data.projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return {
      project: null,
      nextProject: null,
      profile: data.profile,
      settings: data.settings,
    };
  }

  const project = data.projects[index];
  const nextProject =
    data.projects.length > 1
      ? data.projects[(index + 1) % data.projects.length]
      : null;

  return {
    project,
    nextProject,
    profile: data.profile,
    settings: data.settings,
  };
}

export async function getPublishedSlugs(): Promise<string[]> {
  "use cache";
  cacheTag("portfolio");
  cacheLife("minutes");

  const data = await getPortfolioData();
  return data.projects.map((p) => p.slug);
}
