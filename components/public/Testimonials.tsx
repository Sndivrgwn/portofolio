"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Grid } from "@/components/ui/Grid";
import { SplitLines } from "@/components/motion/Primitives";
import type { TestimonialItem } from "@/lib/types";

interface TestimonialsProps {
  testimonials: TestimonialItem[];
  animationsEnabled?: boolean;
}

export function Testimonials({
  testimonials,
  animationsEnabled = true,
}: TestimonialsProps) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = testimonials.length;

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % total);
  }, [total]);

  if (total === 0) return null;

  const visibleCards: TestimonialItem[] =
    total === 1
      ? [testimonials[0]]
      : [testimonials[index], testimonials[(index + 1) % total]];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  return (
    <Section
      id="testimonial"
      tone="white"
      aria-labelledby="testimonial-heading"
    >
      <Grid asGrid={false}>
        <div className="mb-10 md:mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="label-caps text-brand-blue">CLIENT STORIES</span>
            <h2
              id="testimonial-heading"
              className="mt-2 font-display-h2 text-brand-ink"
            >
              <SplitLines text="TESTIMONIALS" enabled={animationsEnabled} />
            </h2>
          </div>

          {total > 1 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Testimoni sebelumnya"
                className="inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-brand-yellow text-brand-ink transition-transform hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Testimoni berikutnya"
                className="inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-brand-yellow text-brand-ink transition-transform hover:scale-105 active:scale-95"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Daftar testimoni klien"
          aria-live="polite"
          onKeyDown={handleKeyDown}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff =
              (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (diff > 45) prev();
            if (diff < -45) next();
            touchStartX.current = null;
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 outline-none"
        >
          {visibleCards.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-[20px] bg-brand-gray p-7 md:p-10"
            >
              <p className="text-lg md:text-xl leading-relaxed text-brand-ink font-medium">
                &ldquo;{item.quote}&rdquo;
              </p>

              <footer className="mt-8 flex items-center gap-4 border-t border-brand-ink/10 pt-5">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-brand-blue-soft">
                  <Image
                    src={item.avatar_url || "/placeholders/avatar-1.svg"}
                    alt={`Foto ${item.name}`}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <cite className="not-italic font-bold text-base text-brand-ink block">
                    {item.name}
                  </cite>
                  <span className="text-xs uppercase tracking-wider text-brand-muted">
                    {[item.job_title, item.company].filter(Boolean).join(" — ")}
                  </span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        {total > 1 && (
          <div className="mt-6 flex items-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Lihat testimoni ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  i === index
                    ? "w-8 bg-brand-blue"
                    : "w-2.5 bg-brand-ink/20 hover:bg-brand-ink/40"
                }`}
              />
            ))}
          </div>
        )}
      </Grid>
    </Section>
  );
}
