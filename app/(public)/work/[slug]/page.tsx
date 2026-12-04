import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedProjectBySlug, getPublishedSlugs } from "@/lib/data";
import { Header } from "@/components/public/Header";
import { ProjectDetailView } from "@/components/public/ProjectDetailView";
import { ContactAndFooter } from "@/components/public/ContactAndFooter";

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { project } = await getPublishedProjectBySlug(slug);

  if (!project) {
    return { title: "Proyek Tidak Ditemukan" };
  }

  const title = project.seo_title || project.title;
  const description = project.seo_description || project.summary || "";
  const ogImg = project.og_image_url || project.cover_url;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: ogImg ? [{ url: ogImg }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { project, nextProject, profile, settings } =
    await getPublishedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Header logoText={profile.logo_text || "SANDI.dev"} isHome={false} />
      <ProjectDetailView
        project={project}
        nextProject={nextProject}
        animationsEnabled={settings.animations_enabled}
      />
      <ContactAndFooter profile={profile} />
    </>
  );
}
