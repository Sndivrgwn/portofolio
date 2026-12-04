"use client";

import React from "react";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Grid } from "@/components/ui/Grid";
import { PillButton } from "@/components/ui/PillButton";
import {
  Parallax,
  SplitLines,
  useScrollReveal,
} from "@/components/motion/Primitives";
import type { ServiceItem } from "@/lib/types";

interface ServicesProps {
  services: ServiceItem[];
  animationsEnabled?: boolean;
}

export function Services({
  services,
  animationsEnabled = true,
}: ServicesProps) {
  const listRef = useScrollReveal<HTMLDivElement>({
    selector: ".service-card",
    stagger: 0.08,
    y: 40,
    enabled: animationsEnabled,
  });

  if (!services.length) return null;

  return (
    <Section id="services" tone="white" aria-labelledby="services-heading">
      <Grid asGrid={false}>
        <div className="mb-10 md:mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="label-caps text-brand-blue">WHAT I DO</span>
            <h2
              id="services-heading"
              className="mt-2 font-display-h2 text-brand-ink"
            >
              <SplitLines text="MY SERVICES" enabled={animationsEnabled} />
            </h2>
          </div>
          <p className="text-base text-brand-muted max-w-md">
            Solusi end-to-end mulai dari perancangan antarmuka, pengembangan API, hingga perilisan ke server produksi.
          </p>
        </div>

        {/* Mobile horizontal scroll-snap; Desktop 2x2 or 4-col grid */}
        <div
          ref={listRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 no-scrollbar"
        >
          {services.map((service, idx) => (
            <article
              key={service.id}
              className="service-card shrink-0 w-[82vw] sm:w-[60vw] md:w-auto snap-start flex flex-col justify-between rounded-[20px] bg-brand-gray p-5 md:p-6"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-brand-blue-soft">
                  <Parallax
                    speed={0.14}
                    enabled={animationsEnabled}
                    className="h-full w-full"
                  >
                    <Image
                      src={service.image_url || "/placeholders/service-web.svg"}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 82vw, (max-width: 1024px) 45vw, 24vw"
                      className="object-cover"
                    />
                  </Parallax>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-2">
                  <h3 className="font-display-title text-2xl md:text-3xl text-brand-ink">
                    {service.title}
                  </h3>
                  <span className="label-caps text-brand-blue">
                    0{idx + 1}
                  </span>
                </div>

                <p className="mt-3 text-sm md:text-base leading-relaxed text-brand-ink/80">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-2">
                <PillButton
                  href={service.link || "#contact"}
                  variant="yellow"
                  size="sm"
                >
                  SEE DETAILS
                </PillButton>
              </div>
            </article>
          ))}
        </div>
      </Grid>
    </Section>
  );
}
