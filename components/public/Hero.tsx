"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Section } from "@/components/ui/Section";
import { SplitLines } from "@/components/motion/Primitives";
import type { Profile } from "@/lib/types";

interface HeroProps {
  profile: Profile;
  animationsEnabled?: boolean;
}

export function Hero({ profile, animationsEnabled = true }: HeroProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !animationsEnabled) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Entry animation for cutout photo
      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0, ease: "power3.out", delay: 0.15 }
        );
      }
    });

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      // Layered scrub parallax
      if (leftTextRef.current) {
        gsap.to(leftTextRef.current, {
          xPercent: -8,
          yPercent: -12,
          scale: 0.94,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (rightTextRef.current) {
        gsap.to(rightTextRef.current, {
          xPercent: 8,
          yPercent: 10,
          scale: 0.94,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (photoRef.current) {
        gsap.to(photoRef.current, {
          yPercent: 6,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });

    return () => mm.revert();
  }, [animationsEnabled]);

  const leftText = profile.hero_left_text || "FULLSTACK\nDEVELOPER";
  const rightText = profile.hero_right_text || "BUILD\nSHIP\nSCALE";
  const cutoutSrc = profile.hero_photo_url || "/placeholders/hero-cutout.svg";

  return (
    <Section
      id="home"
      tone="blue"
      padded={false}
      className="min-h-[96vh] lg:min-h-screen pt-24 md:pt-28 pb-12 overflow-hidden flex flex-col justify-between"
    >
      <div
        ref={sectionRef}
        className="relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between px-4 md:px-7 lg:px-10"
      >
        {/* Top Meta Bar: Role on Left, Follow Me Socials on Right */}
        <div className="relative z-30 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <p className="label-caps text-brand-yellow">
              {profile.location || "Bandung, Indonesia"}
            </p>
            <p className="mt-1 text-sm text-brand-paper/85">
              {profile.role || "Fullstack Developer"}
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-2.5 max-w-sm">
            <span className="label-caps text-brand-paper/80">FOLLOW ME</span>
            <div className="flex flex-wrap items-center gap-2">
              {profile.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.label}
                  className="inline-flex h-10 items-center gap-1 rounded-full border border-brand-paper/60 px-3.5 text-xs font-semibold uppercase tracking-wider text-brand-paper transition-colors hover:bg-brand-yellow hover:border-brand-yellow hover:text-brand-ink"
                >
                  <span>{soc.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Center Stage: Giant Display XL Typography BEHIND Cutout Photo */}
        <div className="relative my-8 md:my-4 flex flex-1 flex-col justify-center">
          <h1 className="sr-only">
            {profile.name} — {profile.role || "Fullstack Developer"}
          </h1>

          {/* Layer 1 (z-10): Giant Display Typography */}
          <div
            aria-hidden="true"
            className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-0 select-none pointer-events-none"
          >
            <div
              ref={leftTextRef}
              className="lg:col-span-7 will-change-transform"
            >
              <SplitLines
                text={leftText}
                immediate
                enabled={animationsEnabled}
                className="font-display-xl text-brand-paper"
              />
            </div>

            <div
              ref={rightTextRef}
              className="lg:col-span-5 lg:text-right will-change-transform"
            >
              <SplitLines
                text={rightText}
                immediate
                stagger={0.08}
                enabled={animationsEnabled}
                className="font-display-xl text-brand-paper"
              />
            </div>
          </div>

          {/* Layer 2 (z-20): Cutout Photo IN FRONT OF Text */}
          <div
            ref={photoRef}
            className="pointer-events-none relative lg:absolute lg:inset-x-0 lg:bottom-[-3rem] z-20 mx-auto mt-4 lg:mt-0 flex justify-center will-change-transform"
          >
            <div className="relative h-[340px] w-[270px] sm:h-[420px] sm:w-[330px] lg:h-[620px] lg:w-[490px]">
              <Image
                src={cutoutSrc}
                alt={`Foto cutout ${profile.name}`}
                fill
                priority
                sizes="(max-width: 640px) 270px, (max-width: 1024px) 330px, 490px"
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </div>

        {/* Bottom Intro Row */}
        <div className="relative z-30 mt-6 grid grid-cols-1 md:grid-cols-12 items-end gap-6 border-t border-brand-paper/20 pt-6">
          <div className="md:col-span-5">
            <p className="font-display-title text-2xl md:text-3xl text-brand-yellow">
              {profile.hero_greeting || "HI, I AM SANDI"}
            </p>
            <p className="mt-2 text-sm md:text-base leading-relaxed text-brand-paper/90 max-w-md">
              {profile.hero_intro}
            </p>
          </div>
          <div className="md:col-span-7 flex md:justify-end">
            <a
              href="#works"
              className="label-caps inline-flex items-center gap-2 text-brand-paper hover:text-brand-yellow transition-colors"
            >
              <span>SCROLL UNTUK MELIHAT KARYA</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
