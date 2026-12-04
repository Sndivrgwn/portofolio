"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Section } from "@/components/ui/Section";
import { Grid } from "@/components/ui/Grid";
import { PillButton } from "@/components/ui/PillButton";
import { SplitLines } from "@/components/motion/Primitives";
import type { Project } from "@/lib/types";

interface SelectedWorkProps {
  projects: Project[];
  animationsEnabled?: boolean;
}

function FeaturedStickyItem({
  project,
  index,
  tone,
  animationsEnabled,
}: {
  project: Project;
  index: number;
  tone: "blue" | "white";
  animationsEnabled: boolean;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mainFrameRef = useRef<HTMLDivElement>(null);
  const secOneRef = useRef<HTMLDivElement>(null);
  const secTwoRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const isBlue = tone === "blue";
  const numLabel = String(index + 1).padStart(2, "0");

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || !animationsEnabled) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        if (mainFrameRef.current) {
          tl.fromTo(
            mainFrameRef.current,
            { yPercent: 18, scale: 0.94 },
            { yPercent: 0, scale: 1.08, ease: "none", duration: 0.7 },
            0
          ).to(
            mainFrameRef.current,
            { scale: 0.96, opacity: 0.9, ease: "none", duration: 0.3 },
            0.72
          );
        }

        if (secOneRef.current) {
          tl.fromTo(
            secOneRef.current,
            { yPercent: 55, opacity: 0 },
            { yPercent: -12, opacity: 1, ease: "none", duration: 0.7 },
            0.12
          );
        }

        if (secTwoRef.current) {
          tl.fromTo(
            secTwoRef.current,
            { yPercent: 75, opacity: 0 },
            { yPercent: -18, opacity: 1, ease: "none", duration: 0.7 },
            0.22
          );
        }

        if (ctaRef.current) {
          tl.fromTo(
            ctaRef.current,
            { y: 24, opacity: 0.3 },
            { y: 0, opacity: 1, ease: "none", duration: 0.3 },
            0.55
          );
        }
      }
    );

    return () => mm.revert();
  }, [animationsEnabled]);

  const gallery = project.gallery_urls ?? [];

  return (
    <article
      ref={wrapperRef}
      id={`project-scene-${numLabel}`}
      data-tone={tone}
      className={`relative w-full ${
        isBlue
          ? "bg-brand-blue text-brand-paper tone-blue"
          : "bg-brand-paper text-brand-ink tone-white"
      } ${animationsEnabled ? "lg:min-h-[250vh] min-h-[160vh]" : "py-16 md:py-24"}`}
    >
      <div
        className={`${
          animationsEnabled
            ? "sticky top-0 min-h-screen lg:h-screen flex items-center overflow-hidden py-20 lg:py-0"
            : ""
        }`}
      >
        <Grid className="items-center">
          {/* Left Column: Giant Number, Meta, Title, Stack, CTA */}
          <div className="col-span-4 md:col-span-8 lg:col-span-5 flex flex-col justify-between gap-5 z-20">
            <div className="flex items-center gap-4">
              <span
                className={`font-display-stat leading-none ${
                  isBlue ? "text-brand-yellow" : "text-brand-blue"
                }`}
              >
                {numLabel}
              </span>
              <div className="flex flex-col gap-1">
                <span
                  className={`label-caps ${
                    isBlue ? "text-brand-paper/80" : "text-brand-muted"
                  }`}
                >
                  {project.category || "Fullstack"}
                </span>
                <span className="label-caps">{project.year || 2026}</span>
              </div>
            </div>

            <div>
              <h3 className="font-display-h2 tracking-tight">
                {project.title}
              </h3>
              {project.summary && (
                <p
                  className={`mt-4 text-sm md:text-base leading-relaxed max-w-lg ${
                    isBlue ? "text-brand-paper/90" : "text-brand-ink/80"
                  }`}
                >
                  {project.summary}
                </p>
              )}
            </div>

            {/* Tech Stack Outline Pills */}
            {project.tools.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                      isBlue
                        ? "border-brand-paper/45 text-brand-paper"
                        : "border-brand-ink/30 text-brand-ink"
                    }`}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}

            <div ref={ctaRef} className="pt-2">
              <PillButton
                href={`/work/${project.slug}`}
                variant="yellow"
                size="md"
              >
                VIEW CASE STUDY
              </PillButton>
            </div>
          </div>

          {/* Right Column: Layered 2D App Showcase */}
          <div className="col-span-4 md:col-span-8 lg:col-span-7 relative mt-6 lg:mt-0">
            <div className="relative mx-auto w-full max-w-3xl">
              {/* Primary Browser/App Frame */}
              <div
                ref={mainFrameRef}
                className={`relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border-2 will-change-transform ${
                  isBlue
                    ? "border-brand-paper/30 bg-brand-blue-deep"
                    : "border-brand-ink/15 bg-brand-gray"
                }`}
              >
                <Image
                  src={project.cover_url || "/placeholders/project-1.svg"}
                  alt={`Tampilan utama ${project.title}`}
                  fill
                  sizes="(max-width: 1024px) 95vw, 55vw"
                  className="object-cover"
                />
              </div>

              {/* Secondary Layered Image 1 (Desktop) */}
              {gallery[0] && (
                <div
                  ref={secOneRef}
                  aria-hidden="true"
                  className="hidden lg:block absolute -left-8 -bottom-10 z-20 w-56 aspect-[10/7] overflow-hidden rounded-[14px] border-2 border-brand-ink bg-brand-paper will-change-transform"
                >
                  <Image
                    src={gallery[0]}
                    alt=""
                    fill
                    sizes="224px"
                    className="object-cover"
                  />
                </div>
              )}

              {/* Secondary Layered Image 2 (Desktop) */}
              {gallery[1] && (
                <div
                  ref={secTwoRef}
                  aria-hidden="true"
                  className="hidden lg:block absolute -right-6 -top-8 z-20 w-48 aspect-[10/7] overflow-hidden rounded-[14px] border-2 border-brand-ink bg-brand-paper will-change-transform"
                >
                  <Image
                    src={gallery[1]}
                    alt=""
                    fill
                    sizes="192px"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </Grid>
      </div>
    </article>
  );
}

export function SelectedWork({
  projects,
  animationsEnabled = true,
}: SelectedWorkProps) {
  const featured = projects.filter((p) => p.featured);
  const archive = projects.filter((p) => !p.featured);
  const sectionRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [inFeaturedRange, setInFeaturedRange] = useState<boolean>(false);

  // Desktop hover preview for index table
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const container = sectionRef.current;
    if (!container || featured.length === 0) return;

    const triggers: ScrollTrigger[] = [];

    triggers.push(
      ScrollTrigger.create({
        trigger: container,
        start: "top 30%",
        end: "bottom 70%",
        onEnter: () => setInFeaturedRange(true),
        onLeave: () => setInFeaturedRange(false),
        onEnterBack: () => setInFeaturedRange(true),
        onLeaveBack: () => setInFeaturedRange(false),
      })
    );

    featured.forEach((_, idx) => {
      const id = `project-scene-${String(idx + 1).padStart(2, "0")}`;
      const el = document.getElementById(id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        })
      );
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [featured]);

  if (!projects.length) return null;

  const activeIsBlue = activeIdx % 2 === 0;

  return (
    <div id="works" className="relative w-full">
      {/* Intro Banner */}
      <Section tone="blue" padded={false} className="pt-16 md:pt-24 pb-10">
        <Grid asGrid={false}>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-brand-paper/20 pb-6">
            <div>
              <span className="label-caps text-brand-yellow">PORTFOLIO</span>
              <h2 className="mt-2 font-display-h2 text-brand-paper">
                <SplitLines text="SELECTED WORKS" enabled={animationsEnabled} />
              </h2>
            </div>
            <p className="text-sm md:text-base text-brand-paper/85 max-w-md">
              Proyek unggulan terpilih — gulir perlahan untuk menelusuri detail arsitektur dan antarmuka setiap karya.
            </p>
          </div>
        </Grid>
      </Section>

      {/* Fixed Side Project Index (Desktop Only, visible while scrolling featured works) */}
      {featured.length > 1 && inFeaturedRange && (
        <aside
          aria-label="Indeks proyek unggulan"
          className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-2"
        >
          {featured.map((proj, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const isActive = idx === activeIdx;
            return (
              <a
                key={proj.id}
                href={`#project-scene-${num}`}
                aria-current={isActive ? "step" : undefined}
                className={`font-display-title text-lg px-2.5 py-1 rounded-full text-center transition-colors ${
                  isActive
                    ? activeIsBlue
                      ? "bg-brand-yellow text-brand-ink"
                      : "bg-brand-blue text-brand-paper"
                    : activeIsBlue
                      ? "text-brand-paper/65 hover:text-brand-yellow"
                      : "text-brand-ink/50 hover:text-brand-blue"
                }`}
              >
                {num}
              </a>
            );
          })}
        </aside>
      )}

      {/* Featured Sticky Scenes (Alternating Blue / White) */}
      <div ref={sectionRef}>
        {featured.map((project, idx) => (
          <FeaturedStickyItem
            key={project.id}
            project={project}
            index={idx}
            tone={idx % 2 === 0 ? "blue" : "white"}
            animationsEnabled={animationsEnabled}
          />
        ))}
      </div>

      {/* Non-Featured Archive Index Table */}
      {archive.length > 0 && (
        <Section
          tone={featured.length % 2 === 0 ? "blue" : "white"}
          aria-labelledby="archive-heading"
        >
          <Grid asGrid={false}>
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="label-caps text-brand-blue">ARCHIVE</span>
                <h3
                  id="archive-heading"
                  className="mt-1 font-display-h2 text-brand-ink"
                >
                  OTHER PROJECTS
                </h3>
              </div>
              <span className="label-caps text-brand-muted">
                {archive.length} PROYEK LAINNYA
              </span>
            </div>

            <div
              className="border-t-2 border-brand-ink"
              onMouseLeave={() => setHoveredProject(null)}
              onMouseMove={(e) =>
                setCursorPos({ x: e.clientX, y: e.clientY })
              }
            >
              {archive.map((proj, idx) => {
                const num = String(featured.length + idx + 1).padStart(2, "0");
                return (
                  <Link
                    key={proj.id}
                    href={`/work/${proj.slug}`}
                    onMouseEnter={() => setHoveredProject(proj)}
                    className="group grid grid-cols-12 items-center gap-4 border-b border-brand-ink/20 py-6 px-3 transition-colors hover:bg-brand-blue hover:text-brand-paper"
                  >
                    <span className="col-span-2 md:col-span-1 font-display-title text-2xl md:text-3xl text-brand-blue group-hover:text-brand-yellow">
                      {num}
                    </span>
                    <span className="col-span-10 md:col-span-6 font-display-title text-2xl md:text-4xl">
                      {proj.title}
                    </span>
                    <span className="col-span-6 md:col-span-3 label-caps opacity-75">
                      {proj.category || "Web App"}
                    </span>
                    <span className="col-span-6 md:col-span-2 flex items-center justify-end gap-2 label-caps">
                      <span>{proj.year || 2025}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Cursor-Following Preview Image (Desktop Only) */}
            {hoveredProject && (
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none fixed z-50 w-72 aspect-[16/10] overflow-hidden rounded-[16px] border-2 border-brand-ink bg-brand-paper"
                style={{
                  transform: `translate3d(${cursorPos.x + 24}px, ${
                    cursorPos.y - 90
                  }px, 0)`,
                  top: 0,
                  left: 0,
                }}
              >
                <Image
                  src={hoveredProject.cover_url || "/placeholders/project-4.svg"}
                  alt=""
                  fill
                  sizes="288px"
                  className="object-cover"
                />
              </div>
            )}
          </Grid>
        </Section>
      )}
    </div>
  );
}
