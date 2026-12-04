"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  FolderKanban,
  Inbox,
  Plus,
  RefreshCw,
} from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { triggerRevalidate } from "@/lib/revalidate-client";
import { useToast } from "@/components/ui/Toast";

export default function AdminOverviewPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState({
    published: 0,
    draft: 0,
    messages: 0,
    unread: 0,
  });

  useEffect(() => {
    async function load() {
      if (!isSupabaseConfigured()) {
        setLoading(false);
        return;
      }
      try {
        const supabase = createClient();
        const [projRes, msgRes] = await Promise.all([
          supabase.from("projects").select("status"),
          supabase.from("messages").select("is_read"),
        ]);

        const projects = projRes.data || [];
        const messages = msgRes.data || [];

        setCounts({
          published: projects.filter((p) => p.status === "published").length,
          draft: projects.filter((p) => p.status === "draft").length,
          messages: messages.length,
          unread: messages.filter((m) => !m.is_read).length,
        });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleRevalidate = async () => {
    await triggerRevalidate();
    toast("Cache website publik berhasil diperbarui!");
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-brand-ink/15 pb-5">
        <div>
          <span className="label-caps text-brand-blue">DASHBOARD</span>
          <h1 className="mt-1 font-display-title text-4xl md:text-5xl">
            OVERVIEW
          </h1>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleRevalidate}
            className="inline-flex items-center gap-2 rounded-full border border-brand-ink/25 bg-white px-4 py-2.5 text-xs font-bold uppercase text-brand-ink hover:bg-brand-gray"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Sync Cache</span>
          </button>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-full border border-brand-ink/25 bg-white px-4 py-2.5 text-xs font-bold uppercase text-brand-ink hover:bg-brand-gray"
          >
            <span>Lihat Website</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-ink hover:scale-105 transition-transform"
          >
            <Plus className="h-4 w-4" />
            <span>Tambah Proyek</span>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="rounded-[20px] bg-brand-blue text-brand-paper p-6">
          <span className="label-caps text-brand-yellow">PUBLISHED</span>
          <p className="mt-3 font-display-stat text-5xl">
            {loading ? "—" : counts.published}
          </p>
          <p className="mt-1 text-xs text-brand-paper/80">Proyek tayang</p>
        </div>

        <div className="rounded-[20px] bg-white border border-brand-ink/10 p-6 text-brand-ink">
          <span className="label-caps text-brand-muted">DRAFT</span>
          <p className="mt-3 font-display-stat text-5xl">
            {loading ? "—" : counts.draft}
          </p>
          <p className="mt-1 text-xs text-brand-muted">Proyek belum tayang</p>
        </div>

        <div className="rounded-[20px] bg-white border border-brand-ink/10 p-6 text-brand-ink">
          <span className="label-caps text-brand-blue">PESAN BELUM DIBACA</span>
          <p className="mt-3 font-display-stat text-5xl">
            {loading ? "—" : counts.unread}
          </p>
          <p className="mt-1 text-xs text-brand-muted">
            Dari total {counts.messages} pesan masuk
          </p>
        </div>

        <div className="rounded-[20px] bg-brand-gray p-6 text-brand-ink flex flex-col justify-between">
          <span className="label-caps text-brand-ink">AKSES CEPAT</span>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="/admin/projects"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:underline"
            >
              <FolderKanban className="h-4 w-4" />
              <span>Kelola Semua Proyek</span>
            </Link>
            <Link
              href="/admin/messages"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:underline"
            >
              <Inbox className="h-4 w-4" />
              <span>Buka Kotak Masuk</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
