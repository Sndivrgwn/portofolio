import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type PillVariant = "yellow" | "outline-white" | "outline-dark" | "blue";
type PillSize = "sm" | "md" | "lg";

interface PillButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: PillVariant;
  size?: PillSize;
  showArrow?: boolean;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

const VARIANT_STYLES: Record<PillVariant, string> = {
  yellow: "bg-brand-yellow text-brand-ink border border-transparent",
  blue: "bg-brand-blue text-brand-paper border border-transparent",
  "outline-white":
    "bg-transparent text-brand-paper border border-brand-paper/70 hover:bg-brand-paper hover:text-brand-ink",
  "outline-dark":
    "bg-transparent text-brand-ink border border-brand-ink/40 hover:bg-brand-ink hover:text-brand-paper",
};

const SIZE_STYLES: Record<PillSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-xs md:text-sm",
  lg: "px-7 py-3.5 text-sm",
};

export function PillButton({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "yellow",
  size = "md",
  showArrow = true,
  external = false,
  className = "",
  ariaLabel,
}: PillButtonProps) {
  const baseClass = `group inline-flex items-center justify-center gap-2 rounded-full font-bold uppercase tracking-[0.06em] transition-transform duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={baseClass}
          aria-label={ariaLabel}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={baseClass} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClass}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
