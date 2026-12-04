import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface CircleCTAProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  size?: "md" | "lg";
  className?: string;
}

export function CircleCTA({
  label = "HIRE ME",
  href = "#contact-form",
  onClick,
  size = "lg",
  className = "",
}: CircleCTAProps) {
  const sizeClass =
    size === "lg"
      ? "h-36 w-36 md:h-48 md:w-48"
      : "h-28 w-28 md:h-36 md:w-36";

  const inner = (
    <span
      className={`group relative inline-flex ${sizeClass} items-center justify-center rounded-full bg-brand-yellow text-brand-ink transition-transform duration-300 hover:scale-105 active:scale-95 ${className}`}
    >
      {/* Subtle rotating dashed ring */}
      <span
        aria-hidden="true"
        className="animate-slow-spin pointer-events-none absolute inset-2.5 rounded-full border border-dashed border-brand-ink/40"
      />
      <span className="relative z-10 flex flex-col items-center justify-center gap-1 text-center">
        <ArrowUpRight
          className="h-7 w-7 md:h-9 md:w-9 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
          aria-hidden="true"
        />
        <span className="font-display-title text-xl md:text-2xl tracking-wide">
          {label}
        </span>
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} aria-label={label}>
        {inner}
      </button>
    );
  }

  return (
    <Link href={href} aria-label={label}>
      {inner}
    </Link>
  );
}
