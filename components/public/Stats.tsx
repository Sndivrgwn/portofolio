"use client";

import React from "react";
import { Section } from "@/components/ui/Section";
import { Grid } from "@/components/ui/Grid";
import { CountUp, SplitLines } from "@/components/motion/Primitives";
import type { StatItem } from "@/lib/types";

interface StatsProps {
  stats: StatItem[];
  animationsEnabled?: boolean;
}

export function Stats({ stats, animationsEnabled = true }: StatsProps) {
  if (!stats.length) return null;

  return (
    <Section tone="blue-deep" aria-labelledby="stats-heading">
      <Grid asGrid={false}>
        <div className="mb-10 md:mb-14 flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-brand-paper/20 pb-6">
          <div>
            <span className="label-caps text-brand-yellow">TRACK RECORD</span>
            <h2 id="stats-heading" className="mt-2 font-display-h2 text-brand-paper">
              <SplitLines
                text="MY WORK EXPERIENCE"
                enabled={animationsEnabled}
              />
            </h2>
          </div>
          <p className="text-sm md:text-base text-brand-paper/80 max-w-md">
            Angka ringkas perjalanan membangun aplikasi web, API, dan sistem produksi.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col justify-between rounded-[20px] bg-brand-blue p-6 md:p-8"
            >
              <div className="font-display-stat text-brand-paper">
                <CountUp
                  value={stat.value}
                  suffix={stat.suffix}
                  enabled={animationsEnabled}
                />
              </div>
              <p className="mt-4 label-caps text-brand-paper/85">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Grid>
    </Section>
  );
}
