"use client";

import React from "react";
import { Section } from "@/components/ui/Section";
import { Grid } from "@/components/ui/Grid";
import { PillButton } from "@/components/ui/PillButton";
import { SplitLines, useScrollReveal } from "@/components/motion/Primitives";
import type { Profile } from "@/lib/types";

interface AboutProps {
  profile: Profile;
  animationsEnabled?: boolean;
}

export function About({ profile, animationsEnabled = true }: AboutProps) {
  const revealRef = useScrollReveal<HTMLDivElement>({
    selector: ".about-block",
    stagger: 0.08,
    y: 28,
    enabled: animationsEnabled,
  });

  return (
    <Section id="about" tone="gray" aria-labelledby="about-heading">
      <Grid asGrid={false}>
        <div
          ref={revealRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
        >
          {/* Bio & CV Column */}
          <div className="about-block lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <span className="label-caps text-brand-blue">ABOUT ME</span>
              <h2
                id="about-heading"
                className="mt-2 font-display-h2 text-brand-ink"
              >
                <SplitLines text="BACKGROUND" enabled={animationsEnabled} />
              </h2>
              <p className="mt-5 text-base md:text-lg leading-relaxed text-brand-ink/85">
                {profile.bio}
              </p>
            </div>

            {profile.cv_url && (
              <div>
                <PillButton
                  href={profile.cv_url}
                  external
                  variant="yellow"
                  size="md"
                >
                  UNDUH CV (PDF)
                </PillButton>
              </div>
            )}
          </div>

          {/* Skills, Tools, Experience, Education */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* Skills & Tools */}
            <div className="about-block grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-brand-ink/20 pt-6">
              <div>
                <h3 className="label-caps text-brand-blue mb-3">SKILLS</h3>
                <ul className="divide-y divide-brand-ink/15">
                  {profile.skills.map((skill) => (
                    <li
                      key={skill}
                      className="py-2.5 text-sm md:text-base font-medium text-brand-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="label-caps text-brand-blue mb-3">TOOLS</h3>
                <ul className="flex flex-wrap gap-2">
                  {profile.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full border border-brand-ink/30 bg-brand-paper px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-ink"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Experience */}
            {profile.experience.length > 0 && (
              <div className="about-block border-t border-brand-ink/20 pt-6">
                <h3 className="label-caps text-brand-blue mb-4">EXPERIENCE</h3>
                <ul className="divide-y divide-brand-ink/15">
                  {profile.experience.map((exp, i) => (
                    <li
                      key={`${exp.title}-${i}`}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                    >
                      <span className="sm:col-span-4 label-caps text-brand-muted">
                        {exp.period}
                      </span>
                      <div className="sm:col-span-8">
                        <p className="font-bold text-base text-brand-ink">
                          {exp.title}
                        </p>
                        <p className="text-sm text-brand-muted">{exp.company}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Education */}
            {profile.education.length > 0 && (
              <div className="about-block border-t border-brand-ink/20 pt-6">
                <h3 className="label-caps text-brand-blue mb-4">EDUCATION</h3>
                <ul className="divide-y divide-brand-ink/15">
                  {profile.education.map((edu, i) => (
                    <li
                      key={`${edu.title}-${i}`}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                    >
                      <span className="sm:col-span-4 label-caps text-brand-muted">
                        {edu.period}
                      </span>
                      <div className="sm:col-span-8">
                        <p className="font-bold text-base text-brand-ink">
                          {edu.title}
                        </p>
                        <p className="text-sm text-brand-muted">{edu.school}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Grid>
    </Section>
  );
}
