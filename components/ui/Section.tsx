import React from "react";

export type SectionTone = "blue" | "blue-deep" | "white" | "gray";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  tone?: SectionTone;
  padded?: boolean;
  as?: "section" | "footer" | "header" | "div";
}

const TONE_CLASSES: Record<SectionTone, string> = {
  blue: "bg-brand-blue text-brand-paper tone-blue",
  "blue-deep": "bg-brand-blue-deep text-brand-paper tone-blue",
  white: "bg-brand-paper text-brand-ink tone-white",
  gray: "bg-brand-gray text-brand-ink tone-gray",
};

export function Section({
  tone = "white",
  padded = true,
  as: Tag = "section",
  className = "",
  children,
  ...rest
}: SectionProps) {
  const dataTone = tone === "blue" || tone === "blue-deep" ? "blue" : tone;
  return (
    <Tag
      data-tone={dataTone}
      className={`relative w-full ${TONE_CLASSES[tone]} ${
        padded ? "section-py" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
