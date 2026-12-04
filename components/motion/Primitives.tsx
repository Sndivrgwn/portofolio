"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * Hook for one-shot reveal animation on scroll (transform + opacity only).
 */
export function useScrollReveal<T extends HTMLElement>(options?: {
  y?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  selector?: string;
  enabled?: boolean;
}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || options?.enabled === false) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = options?.selector
        ? el.querySelectorAll(options.selector)
        : el;

      gsap.fromTo(
        targets,
        { opacity: 0, y: options?.y ?? 36 },
        {
          opacity: 1,
          y: 0,
          duration: options?.duration ?? 0.9,
          delay: options?.delay ?? 0,
          stagger: options?.stagger ?? 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [
    options?.y,
    options?.duration,
    options?.delay,
    options?.stagger,
    options?.selector,
    options?.enabled,
  ]);

  return ref;
}

/**
 * Scrubbed parallax layer using transform only.
 */
export function Parallax({
  speed = 0.25,
  enabled = true,
  className = "",
  children,
}: {
  speed?: number;
  enabled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = speed * 120;
      gsap.fromTo(
        el,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [speed, enabled]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/**
 * Splits multi-line text into masked line reveals.
 */
export function SplitLines({
  text,
  className = "",
  lineClassName = "",
  stagger = 0.08,
  immediate = false,
  enabled = true,
}: {
  text: string;
  className?: string;
  lineClassName?: string;
  stagger?: number;
  immediate?: boolean;
  enabled?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lines = text.split("\n").filter((l) => l.trim().length > 0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !enabled) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = el.querySelectorAll(".split-line-inner");
      const tweenVars: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        stagger,
        ease: "power3.out",
      };

      if (!immediate) {
        tweenVars.scrollTrigger = {
          trigger: el,
          start: "top 86%",
          once: true,
        };
      }

      gsap.fromTo(items, { yPercent: 105, opacity: 0 }, tweenVars);
    });

    return () => mm.revert();
  }, [stagger, immediate, enabled, text]);

  return (
    <div ref={containerRef} className={className}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="block overflow-hidden">
          <span className={`split-line-inner block ${lineClassName}`}>
            {line}
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * Sticky scroll wrapper with configurable height for desktop & mobile.
 */
export function StickyScene({
  desktopHeight = "260vh",
  mobileHeight = "180vh",
  className = "",
  children,
}: {
  desktopHeight?: string;
  mobileHeight?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`relative w-full ${className}`}
      style={
        {
          "--scene-h-mobile": mobileHeight,
          "--scene-h-desktop": desktopHeight,
        } as React.CSSProperties
      }
    >
      <div className="min-h-[var(--scene-h-mobile)] lg:min-h-[var(--scene-h-desktop)] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * Animated number counter (one-shot, power2.out, 1.5s).
 * Respects prefers-reduced-motion (shows final number immediately).
 */
export function CountUp({
  value,
  suffix = "",
  enabled = true,
  className = "",
}: {
  value: number;
  suffix?: string;
  enabled?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isDecimal = !Number.isInteger(value);
  const padZero = !isDecimal && value < 10 && value > 0;

  const formatNum = (n: number) => {
    if (isDecimal) return n.toFixed(1);
    const rounded = Math.round(n);
    return padZero && rounded < 10 ? `0${rounded}` : String(rounded);
  };

  const [display, setDisplay] = useState<string>(() => formatNum(value));

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || prefersReducedMotion()) {
      setDisplay(formatNum(value));
      return;
    }

    const obj = { current: 0 };
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          current: value,
          duration: 1.5,
          ease: "power2.out",
          onUpdate: () => {
            setDisplay(formatNum(obj.current));
          },
        });
      },
    });

    return () => {
      st.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, enabled]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}
