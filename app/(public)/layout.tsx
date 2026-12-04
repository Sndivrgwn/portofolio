import React from "react";
import { getPortfolioData } from "@/lib/data";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { settings } = await getPortfolioData();

  const themeVars = {
    "--blue": settings.primary_color || "#4468D8",
    "--yellow": settings.accent_color || "#FFE81F",
  } as React.CSSProperties;

  return (
    <div style={themeVars} className="min-h-screen flex flex-col">
      <SmoothScrollProvider enabled={settings.animations_enabled}>
        {children}
      </SmoothScrollProvider>
    </div>
  );
}
