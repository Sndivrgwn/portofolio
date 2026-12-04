import React from "react";
import type { Metadata } from "next";
import { getPortfolioData } from "@/lib/data";
import { Header } from "@/components/public/Header";
import { Hero } from "@/components/public/Hero";
import { Stats } from "@/components/public/Stats";
import { Services } from "@/components/public/Services";
import { SelectedWork } from "@/components/public/SelectedWork";
import { Testimonials } from "@/components/public/Testimonials";
import { Workstation } from "@/components/public/Workstation";
import { About } from "@/components/public/About";
import { ContactAndFooter } from "@/components/public/ContactAndFooter";

export async function generateMetadata(): Promise<Metadata> {
  const { settings, profile } = await getPortfolioData();
  const title =
    settings.site_title ||
    `${profile.name} — ${profile.role || "Fullstack Developer"}`;
  const description =
    settings.site_description ||
    profile.hero_intro ||
    "Portofolio resmi Sandi Virgiawan, Fullstack Developer.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "id_ID",
      images: settings.og_image_url ? [{ url: settings.og_image_url }] : undefined,
    },
  };
}

export default async function HomePage() {
  const data = await getPortfolioData();
  const {
    profile,
    stats,
    services,
    projects,
    testimonials,
    workstation,
    settings,
  } = data;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role || "Fullstack Developer",
    email: profile.email ? `mailto:${profile.email}` : undefined,
    address: profile.location
      ? {
          "@type": "PostalAddress",
          addressLocality: profile.location,
        }
      : undefined,
    sameAs: profile.socials.map((s) => s.url),
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-brand-yellow focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-brand-ink"
      >
        Lewati ke konten utama
      </a>

      <Header logoText={profile.logo_text || "SANDI.dev"} isHome />

      <main id="main-content" className="flex-1">
        <Hero
          profile={profile}
          animationsEnabled={settings.animations_enabled}
        />
        <Stats
          stats={stats}
          animationsEnabled={settings.animations_enabled}
        />
        <Services
          services={services}
          animationsEnabled={settings.animations_enabled}
        />
        <SelectedWork
          projects={projects}
          animationsEnabled={settings.animations_enabled}
        />
        <Testimonials
          testimonials={testimonials}
          animationsEnabled={settings.animations_enabled}
        />
        <Workstation
          workstation={workstation}
          animationsEnabled={settings.animations_enabled}
        />
        <About
          profile={profile}
          animationsEnabled={settings.animations_enabled}
        />
        <ContactAndFooter profile={profile} />
      </main>
    </>
  );
}
