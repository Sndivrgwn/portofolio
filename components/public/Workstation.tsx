"use client";

import React from "react";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Grid } from "@/components/ui/Grid";
import {
  Parallax,
  SplitLines,
  useScrollReveal,
} from "@/components/motion/Primitives";
import type { Workstation as WorkstationType } from "@/lib/types";

interface WorkstationProps {
  workstation: WorkstationType;
  animationsEnabled?: boolean;
}

export function Workstation({
  workstation,
  animationsEnabled = true,
}: WorkstationProps) {
  const stepsRef = useScrollReveal<HTMLOListElement>({
    selector: ".workstation-step",
    stagger: 0.08,
    y: 30,
    enabled: animationsEnabled,
  });

  return (
    <Section tone="blue" aria-labelledby="workstation-heading">
      <Grid asGrid={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 md:mb-14">
          <div className="lg:col-span-7">
            <span className="label-caps text-brand-yellow">
              PROCESS &amp; SETUP
            </span>
            <h2
              id="workstation-heading"
              className="mt-2 font-display-h2 text-brand-paper"
            >
              <SplitLines
                text={workstation.title || "MY WORKSTATION"}
                enabled={animationsEnabled}
              />
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base md:text-lg leading-relaxed text-brand-paper/90">
              {workstation.body}
            </p>
          </div>
        </div>

        {/* Parallax Workstation Photo */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-brand-blue-deep">
          <Parallax
            speed={0.18}
            enabled={animationsEnabled}
            className="h-full w-full"
          >
            <Image
              src={workstation.image_url || "/placeholders/workstation.svg"}
              alt={workstation.title || "Workstation Sandi Virgiawan"}
              fill
              sizes="(max-width: 1024px) 100vw, 1440px"
              className="object-cover"
            />
          </Parallax>
        </div>

        {/* Numbered Process Steps */}
        {workstation.steps.length > 0 && (
          <ol
            ref={stepsRef}
            className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {workstation.steps.map((step, idx) => (
              <li
                key={`${step.title}-${idx}`}
                className="workstation-step rounded-[20px] bg-brand-blue-deep p-6 md:p-7 flex flex-col justify-between"
              >
                <span className="font-display-title text-4xl text-brand-yellow">
                  0{idx + 1}
                </span>
                <div className="mt-6">
                  <h3 className="font-display-title text-2xl text-brand-paper">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-paper/85">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </Grid>
    </Section>
  );
}
