import React from "react";

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  asGrid?: boolean;
}

/**
 * Container + optional responsive grid:
 * Mobile: 4 cols, margin 16px
 * Tablet: 8 cols, margin 28px
 * Desktop: 12 cols, margin 40px, max-width 1600px
 */
export function Grid({
  asGrid = true,
  className = "",
  children,
  ...rest
}: GridProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1600px] px-4 md:px-7 lg:px-10 ${
        asGrid
          ? "grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4 md:gap-6"
          : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
