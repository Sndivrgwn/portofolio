"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";
import { ScrollTrigger } from "@/lib/gsap";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "services", label: "Services", href: "/#services" },
  { id: "works", label: "Works", href: "/#works" },
  { id: "testimonial", label: "Testimonial", href: "/#testimonial" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

interface HeaderProps {
  logoText: string;
  isHome?: boolean;
}

export function Header({ logoText, isHome = true }: HeaderProps) {
  const [activeId, setActiveId] = useState<string>("home");
  const [hidden, setHidden] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const lastY = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      if (y > 120 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y <= 120) {
        setHidden(false);
      }
      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const triggers: ScrollTrigger[] = [];
    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveId(item.id),
          onEnterBack: () => setActiveId(item.id),
        })
      );
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [isHome]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        data-tone="blue"
        className={`fixed top-0 left-0 right-0 z-50 bg-brand-blue text-brand-paper border-b border-brand-paper/15 transition-transform duration-300 ${
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        {/* Top Yellow Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-brand-blue-deep overflow-hidden"
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-brand-yellow will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        <div className="mx-auto flex h-16 md:h-20 max-w-[1600px] items-center justify-between px-4 md:px-7 lg:px-10">
          <Link
            href="/#home"
            className="font-display-title text-2xl md:text-3xl tracking-wider text-brand-paper"
          >
            {logoText || "SANDI.dev"}
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={isHome ? `#${item.id}` : item.href}
                  className={`label-caps transition-colors ${
                    isActive
                      ? "text-brand-yellow"
                      : "text-brand-paper/90 hover:text-brand-yellow"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <PillButton
                href={isHome ? "#contact" : "/#contact"}
                variant="yellow"
                size="sm"
              >
                HIRE ME
              </PillButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={menuOpen}
              className="lg:hidden label-caps border border-brand-paper/60 rounded-full px-4 py-2 text-brand-paper hover:bg-brand-paper hover:text-brand-ink transition-colors"
            >
              MENU
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Blue Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi mobile"
          data-tone="blue"
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-brand-blue text-brand-paper p-6"
        >
          <div className="flex items-center justify-between">
            <span className="font-display-title text-2xl tracking-wider">
              {logoText || "SANDI.dev"}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Tutup menu"
              className="inline-flex items-center gap-2 rounded-full border border-brand-paper/60 px-4 py-2 label-caps"
            >
              <span>CLOSE</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="flex flex-col gap-3 my-auto">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={isHome ? `#${item.id}` : item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`font-display-h2 tracking-tight transition-colors ${
                    isActive ? "text-brand-yellow" : "text-brand-paper"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-between border-t border-brand-paper/20 pt-5">
            <PillButton
              href={isHome ? "#contact" : "/#contact"}
              variant="yellow"
              size="md"
              onClick={() => setMenuOpen(false)}
            >
              HIRE ME
            </PillButton>
            <Link
              href="/admin"
              onClick={() => setMenuOpen(false)}
              className="label-caps text-brand-paper/70 hover:text-brand-yellow"
            >
              ADMIN
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
