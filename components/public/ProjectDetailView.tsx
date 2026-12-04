"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Grid } from "@/components/ui/Grid";
import { PillButton } from "@/components/ui/PillButton";
import {
  Parallax,
  SplitLines,
  useScrollReveal,
} from "@/components/motion/Primitives";
import type { Project, ProjectBlock } from "@/lib/types";

interface ProjectDetailViewProps {
  project: Project;
  nextProject: Project | null;
  animationsEnabled?: boolean;
}

function BlockRenderer({
  block,
  animationsEnabled,
}: {
  block: ProjectBlock;
  animationsEnabled: boolean;
}) {
  switch (block.type) {
    case "text":
      return (
        <div className="detail-reveal max-w-3xl">
          {block.heading && (
            <h3 className="font-display-title text-3xl md:text-4xl text-brand-ink mb-4">
              {block.heading}
            </h3>
          )}
          <p className="text-base md:text-lg leading-relaxed text-brand-ink/85 whitespace-pre-line">
            {block.content}
          </p>
        </div>
      );

    case "image_full":
      return (
        <figure className="detail-reveal w-full">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-brand-gray border border-brand-ink/10">
            <Parallax
              speed={0.14}
              enabled={animationsEnabled}
              className="h-full w-full"
            >
              <Image
                src={block.url}
                alt={block.alt || block.caption || "Gambar proyek"}
                fill
                sizes="(max-width: 1024px) 100vw, 1440px"
                className="object-cover"
              />
            </Parallax>
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-sm text-brand-muted">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case "image_grid_2":
      return (
        <div className="detail-reveal grid grid-cols-1 md:grid-cols-2 gap-6">
          {block.images.map((img, i) => (
            <figure key={`${img.url}-${i}`}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-brand-gray border border-brand-ink/10">
                <Image
                  src={img.url}
                  alt={img.alt || img.caption || `Galeri ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {img.caption && (
                <figcaption className="mt-2 text-sm text-brand-muted">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      );

    case "image_grid_3":
      return (
        <div className="detail-reveal grid grid-cols-1 md:grid-cols-3 gap-6">
          {block.images.map((img, i) => (
            <figure key={`${img.url}-${i}`}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-brand-gray border border-brand-ink/10">
                <Image
                  src={img.url}
                  alt={img.alt || img.caption || `Galeri ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              {img.caption && (
                <figcaption className="mt-2 text-sm text-brand-muted">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      );

    case "video":
      return (
        <figure className="detail-reveal w-full">
          <div className="aspect-video w-full overflow-hidden rounded-[20px] bg-brand-ink">
            {block.url.includes("youtube.com") ||
            block.url.includes("youtu.be") ||
            block.url.includes("vimeo.com") ? (
              <iframe
                src={block.url}
                title={block.caption || "Video demo proyek"}
                className="h-full w-full"
                allowFullScreen
              />
            ) : (
              <video
                src={block.url}
                controls
                playsInline
                className="h-full w-full object-cover"
              />
            )}
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-sm text-brand-muted">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case "quote":
      return (
        <blockquote className="detail-reveal rounded-[20px] bg-brand-gray p-8 md:p-12 border-l-8 border-brand-blue">
          <p className="text-xl md:text-2xl font-semibold leading-relaxed text-brand-ink">
            &ldquo;{block.content}&rdquo;
          </p>
          {block.author && (
            <footer className="mt-4 label-caps text-brand-blue">
              — {block.author}
            </footer>
          )}
        </blockquote>
      );

    case "code":
      return (
        <div className="detail-reveal overflow-hidden rounded-[16px] bg-brand-ink text-brand-paper">
          {block.language && (
            <div className="border-b border-brand-paper/15 px-5 py-2.5 label-caps text-brand-yellow">
              {block.language}
            </div>
          )}
          <pre className="overflow-x-auto p-5 text-sm leading-relaxed font-mono">
            <code>{block.code}</code>
          </pre>
        </div>
      );

    default:
      return null;
  }
}

export function ProjectDetailView({
  project,
  nextProject,
  animationsEnabled = true,
}: ProjectDetailViewProps) {
  const blocksRef = useScrollReveal<HTMLDivElement>({
    selector: ".detail-reveal",
    stagger: 0.08,
    y: 30,
    enabled: animationsEnabled,
  });

  return (
    <main>
      {/* 1. Blue Hero */}
      <Section tone="blue" padded={false} className="pt-28 md:pt-36 pb-16">
        <Grid asGrid={false}>
          <Link
            href="/#works"
            className="inline-flex items-center gap-2 label-caps text-brand-paper/85 hover:text-brand-yellow mb-8"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>KEMBALI KE SELECTED WORKS</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            {project.category && (
              <span className="rounded-full bg-brand-blue-deep px-3.5 py-1 label-caps text-brand-yellow">
                {project.category}
              </span>
            )}
            {project.year && (
              <span className="label-caps text-brand-paper/80">
                {project.year}
              </span>
            )}
          </div>

          <h1 className="font-display-xl text-brand-paper">
            <SplitLines
              text={project.title}
              immediate
              enabled={animationsEnabled}
            />
          </h1>

          {project.summary && (
            <p className="mt-6 max-w-3xl text-lg md:text-xl leading-relaxed text-brand-paper/90">
              {project.summary}
            </p>
          )}

          {/* Meta Grid */}
          <dl className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-brand-paper/20 pt-8">
            <div>
              <dt className="label-caps text-brand-yellow">ROLE</dt>
              <dd className="mt-1.5 text-base font-medium">
                {project.role || "Fullstack Developer"}
              </dd>
            </div>
            <div>
              <dt className="label-caps text-brand-yellow">CLIENT</dt>
              <dd className="mt-1.5 text-base font-medium">
                {project.client || "Personal / Studio"}
              </dd>
            </div>
            <div>
              <dt className="label-caps text-brand-yellow">DURATION</dt>
              <dd className="mt-1.5 text-base font-medium">
                {project.duration || "-"}
              </dd>
            </div>
            <div>
              <dt className="label-caps text-brand-yellow">YEAR</dt>
              <dd className="mt-1.5 text-base font-medium">
                {project.year || 2026}
              </dd>
            </div>
          </dl>

          {/* Tech Stack + External Links */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-brand-paper/20 pt-6">
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-brand-paper/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider"
                >
                  {tool}
                </span>
              ))}
            </div>

            {project.external_links.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {project.external_links.map((ext) => (
                  <PillButton
                    key={ext.label}
                    href={ext.url}
                    external
                    variant="yellow"
                    size="sm"
                  >
                    {ext.label}
                  </PillButton>
                ))}
              </div>
            )}
          </div>
        </Grid>
      </Section>

      {/* Cover Image */}
      {project.cover_url && (
        <Section tone="white" padded={false} className="pt-12 md:pt-16">
          <Grid asGrid={false}>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-brand-gray border-2 border-brand-ink/10">
              <Image
                src={project.cover_url}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1440px"
                className="object-cover"
              />
            </div>
          </Grid>
        </Section>
      )}

      {/* 2. Problem / Solution / Result (3 Columns) */}
      {(project.problem || project.solution || project.result) && (
        <Section tone="white">
          <Grid asGrid={false}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-[20px] bg-brand-gray p-7 md:p-8">
                <span className="label-caps text-brand-blue">01 // PROBLEM</span>
                <h2 className="mt-2 font-display-title text-2xl md:text-3xl text-brand-ink">
                  TANTANGAN
                </h2>
                <p className="mt-4 text-sm md:text-base leading-relaxed text-brand-ink/85">
                  {project.problem || "-"}
                </p>
              </div>

              <div className="rounded-[20px] bg-brand-gray p-7 md:p-8">
                <span className="label-caps text-brand-blue">02 // SOLUTION</span>
                <h2 className="mt-2 font-display-title text-2xl md:text-3xl text-brand-ink">
                  SOLUSI
                </h2>
                <p className="mt-4 text-sm md:text-base leading-relaxed text-brand-ink/85">
                  {project.solution || "-"}
                </p>
              </div>

              <div className="rounded-[20px] bg-brand-blue text-brand-paper p-7 md:p-8">
                <span className="label-caps text-brand-yellow">03 // RESULT</span>
                <h2 className="mt-2 font-display-title text-2xl md:text-3xl">
                  HASIL
                </h2>
                <p className="mt-4 text-sm md:text-base leading-relaxed text-brand-paper/90">
                  {project.result || "-"}
                </p>
              </div>
            </div>
          </Grid>
        </Section>
      )}

      {/* 3. Dynamic Content Blocks */}
      {project.blocks.length > 0 && (
        <Section tone="white" padded={false} className="pb-20 md:pb-28">
          <Grid asGrid={false}>
            <div ref={blocksRef} className="flex flex-col gap-12 md:gap-16">
              {project.blocks.map((block) => (
                <BlockRenderer
                  key={block.id}
                  block={block}
                  animationsEnabled={animationsEnabled}
                />
              ))}
            </div>
          </Grid>
        </Section>
      )}

      {/* 4. Next Project */}
      {nextProject && (
        <Section tone="blue-deep" aria-label="Proyek berikutnya">
          <Grid asGrid={false}>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group block border-y border-brand-paper/25 py-10 md:py-14"
            >
              <span className="label-caps text-brand-yellow inline-flex items-center gap-2">
                <span>NEXT PROJECT</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
              <div className="mt-4 font-display-h2 text-brand-paper group-hover:text-brand-yellow transition-colors">
                {nextProject.title}
              </div>
            </Link>
          </Grid>
        </Section>
      )}
    </main>
  );
}
