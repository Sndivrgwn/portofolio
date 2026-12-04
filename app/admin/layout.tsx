import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ToastProvider } from "@/components/ui/Toast";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin CMS",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ToastProvider>
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-brand-blue text-brand-paper font-display-title text-2xl">
            MEMUAT DASHBOARD...
          </div>
        }
      >
        <AdminShell>{children}</AdminShell>
      </Suspense>
    </ToastProvider>
  );
}
