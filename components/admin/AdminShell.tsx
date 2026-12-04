"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  User,
  BarChart3,
  Briefcase,
  FolderKanban,
  MessageSquareQuote,
  Monitor,
  FileText,
  Mail,
  Inbox,
  Settings,
  Image as ImageIcon,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { useToast } from "@/components/ui/Toast";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/profile", label: "Hero & Profile", icon: User },
  { href: "/admin/stats", label: "Stats", icon: BarChart3 },
  { href: "/admin/services", label: "Services", icon: Briefcase },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/workstation", label: "Workstation", icon: Monitor },
  { href: "/admin/about", label: "About", icon: FileText },
  { href: "/admin/contact", label: "Contact & Social", icon: Mail },
  { href: "/admin/messages", label: "Messages", icon: Inbox },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon },
  { href: "/admin/settings", label: "Site Settings", icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Don't wrap the login page in the admin sidebar shell
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    try {
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        await supabase.auth.signOut();
      }
      toast("Berhasil keluar dari dashboard.");
      router.push("/admin/login");
      router.refresh();
    } catch {
      toast("Gagal logout.", "error");
    }
  };

  const navList = (onNavigate?: () => void) => (
    <nav className="flex flex-col gap-1" aria-label="Menu admin">
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-[12px] px-3.5 py-2.5 text-sm font-semibold transition-colors ${
              active
                ? "bg-brand-yellow text-brand-ink"
                : "text-brand-paper/85 hover:bg-brand-blue-deep hover:text-brand-paper"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div
      className={`min-h-screen flex flex-col lg:flex-row ${
        darkMode ? "bg-[#111318] text-[#F4F6FA]" : "bg-[#F5F6FA] text-brand-ink"
      }`}
    >
      {/* Desktop Blue Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 flex-col justify-between bg-brand-blue text-brand-paper p-5 sticky top-0 h-screen overflow-y-auto">
        <div>
          <div className="mb-6 flex items-center justify-between border-b border-brand-paper/20 pb-4">
            <Link href="/admin" className="font-display-title text-2xl tracking-wider">
              SANDI.CMS
            </Link>
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Ganti mode terang/gelap dashboard"
              className="rounded-full bg-brand-blue-deep p-2 text-brand-paper hover:text-brand-yellow"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
          {navList()}
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-brand-paper/20 pt-4">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-center gap-2 rounded-full border border-brand-paper/40 px-4 py-2 text-xs font-bold uppercase tracking-wider hover:bg-brand-paper hover:text-brand-ink transition-colors"
          >
            <span>Lihat Website</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 rounded-full bg-brand-blue-deep px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-paper hover:bg-brand-ink transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between bg-brand-blue text-brand-paper px-4 h-14">
        <Link href="/admin" className="font-display-title text-xl tracking-wider">
          SANDI.CMS
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            aria-label="Mode gelap"
            className="rounded-full bg-brand-blue-deep p-2"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Buka menu dashboard"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow px-3.5 py-1.5 text-xs font-bold uppercase text-brand-ink"
          >
            <Menu className="h-4 w-4" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-brand-ink/60"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 flex w-72 max-w-[85vw] flex-col justify-between bg-brand-blue text-brand-paper p-5 overflow-y-auto">
            <div>
              <div className="mb-5 flex items-center justify-between border-b border-brand-paper/20 pb-3">
                <span className="font-display-title text-2xl">SANDI.CMS</span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Tutup menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {navList(() => setDrawerOpen(false))}
            </div>
            <div className="mt-6 flex flex-col gap-2 border-t border-brand-paper/20 pt-4">
              <Link
                href="/"
                target="_blank"
                className="flex items-center justify-center gap-2 rounded-full border border-brand-paper/50 px-4 py-2.5 text-xs font-bold uppercase"
              >
                <span>Lihat Website</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 rounded-full bg-brand-blue-deep px-4 py-2.5 text-xs font-bold uppercase"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-10 pb-24 lg:pb-10 max-w-6xl w-full mx-auto">
        {children}
      </main>

      {/* Mobile Quick Bottom Bar */}
      <nav
        aria-label="Pintasan bawah mobile"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 grid grid-cols-4 bg-brand-blue text-brand-paper border-t border-brand-paper/20"
      >
        {[
          { href: "/admin", label: "Home", icon: LayoutDashboard },
          { href: "/admin/projects", label: "Projects", icon: FolderKanban },
          { href: "/admin/messages", label: "Messages", icon: Inbox },
          { href: "/admin/settings", label: "Settings", icon: Settings },
        ].map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-2.5 text-[11px] font-semibold ${
                active ? "text-brand-yellow" : "text-brand-paper/80"
              }`}
            >
              <Icon className="h-4 w-4 mb-0.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
