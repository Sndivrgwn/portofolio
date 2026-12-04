"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Copy,
  Edit3,
  GripVertical,
  Plus,
  Star,
  Trash2,
} from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { triggerRevalidate } from "@/lib/revalidate-client";
import { useToast } from "@/components/ui/Toast";
import type { Project } from "@/lib/types";

export default function AdminProjectsPage() {
  const { toast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(() => isSupabaseConfigured());
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  const fetchProjects = async () => {
    if (!isSupabaseConfigured()) return [];
    const supabase = createClient();
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true });
    return (data as Project[]) || [];
  };

  useEffect(() => {
    let active = true;
    if (!isSupabaseConfigured()) return;
    fetchProjects().then((data) => {
      if (!active) return;
      setProjects(data);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const persistOrder = async (ordered: Project[]) => {
    setProjects(ordered);
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    await Promise.all(
      ordered.map((p, idx) =>
        supabase
          .from("projects")
          .update({ sort_order: idx + 1 })
          .eq("id", p.id)
      )
    );
    await triggerRevalidate();
    toast("Urutan proyek diperbarui.");
  };

  const handleDrop = (targetIdx: number) => {
    if (dragIdx === null || dragIdx === targetIdx) return;
    const copy = [...projects];
    const [moved] = copy.splice(dragIdx, 1);
    copy.splice(targetIdx, 0, moved);
    setDragIdx(null);
    persistOrder(copy);
  };

  const toggleFeatured = async (proj: Project) => {
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    const next = !proj.featured;
    const { error } = await supabase
      .from("projects")
      .update({ featured: next })
      .eq("id", proj.id);
    if (!error) {
      setProjects(
        projects.map((p) => (p.id === proj.id ? { ...p, featured: next } : p))
      );
      await triggerRevalidate(proj.slug);
      toast(next ? "Ditandai sebagai Featured." : "Dihapus dari Featured.");
    }
  };

  const duplicateProject = async (proj: Project) => {
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    const clone: Record<string, unknown> = { ...proj };
    delete clone.id;
    delete clone.created_at;
    delete clone.updated_at;
    const suffix = crypto.randomUUID().slice(0, 5);
    const { error } = await supabase.from("projects").insert({
      ...clone,
      title: `${proj.title} (Salinan)`,
      slug: `${proj.slug}-${suffix}`,
      status: "draft",
      sort_order: projects.length + 1,
    });
    if (error) {
      toast("Gagal menduplikasi proyek.", "error");
      return;
    }
    const updated = await fetchProjects();
    setProjects(updated);
    toast("Proyek berhasil diduplikasi sebagai Draft.");
  };

  const deleteProject = async (proj: Project) => {
    if (!window.confirm(`Hapus proyek "${proj.title}" secara permanen?`)) {
      return;
    }
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    const { error } = await supabase.from("projects").delete().eq("id", proj.id);
    if (!error) {
      setProjects(projects.filter((p) => p.id !== proj.id));
      await triggerRevalidate(proj.slug);
      toast("Proyek dihapus.");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-ink/15 pb-4">
        <div>
          <span className="label-caps text-brand-blue">PORTFOLIO</span>
          <h1 className="font-display-title text-4xl">PROJECTS</h1>
          <p className="text-xs text-brand-muted mt-1">
            Seret baris (drag &amp; drop) untuk mengatur urutan tampil di website.
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-ink hover:scale-105 transition-transform"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Proyek</span>
        </Link>
      </div>

      {loading ? (
        <div className="h-64 rounded-[20px] bg-brand-gray animate-pulse" />
      ) : projects.length === 0 ? (
        <div className="rounded-[20px] bg-white p-10 text-center text-sm text-brand-muted border border-brand-ink/10">
          Belum ada proyek di database. Klik &ldquo;Tambah Proyek&rdquo; untuk memulai.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[20px] bg-white border border-brand-ink/10">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-brand-ink/10 bg-brand-gray/60">
              <tr className="label-caps text-brand-ink/70">
                <th className="py-3.5 pl-4 w-10" />
                <th className="py-3.5 px-3">Proyek</th>
                <th className="py-3.5 px-3 hidden sm:table-cell">Kategori</th>
                <th className="py-3.5 px-3 hidden md:table-cell">Tahun</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3">Featured</th>
                <th className="py-3.5 pr-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-ink/10">
              {projects.map((proj, idx) => (
                <tr
                  key={proj.id}
                  draggable
                  onDragStart={() => setDragIdx(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDrop(idx)}
                  className="hover:bg-brand-gray/40 transition-colors"
                >
                  <td className="py-3 pl-4 cursor-grab text-brand-muted">
                    <GripVertical className="h-4 w-4" />
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-[8px] bg-brand-gray">
                        <Image
                          src={proj.cover_url || "/placeholders/project-1.svg"}
                          alt={proj.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-brand-ink">{proj.title}</p>
                        <p className="text-xs font-mono text-brand-muted">
                          /{proj.slug}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 hidden sm:table-cell text-brand-ink/80">
                    {proj.category || "-"}
                  </td>
                  <td className="py-3 px-3 hidden md:table-cell text-brand-ink/80">
                    {proj.year || "-"}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${
                        proj.status === "published"
                          ? "bg-brand-blue text-brand-paper"
                          : "bg-brand-gray text-brand-ink"
                      }`}
                    >
                      {proj.status}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(proj)}
                      aria-label="Toggle featured"
                      className={`rounded-full p-1.5 transition-colors ${
                        proj.featured
                          ? "bg-brand-yellow text-brand-ink"
                          : "bg-brand-gray text-brand-muted hover:text-brand-ink"
                      }`}
                    >
                      <Star
                        className="h-4 w-4"
                        fill={proj.featured ? "currentColor" : "none"}
                      />
                    </button>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        href={`/admin/projects/${proj.id}`}
                        aria-label="Edit proyek"
                        className="rounded-lg border border-brand-ink/15 p-2 hover:bg-brand-yellow"
                      >
                        <Edit3 className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => duplicateProject(proj)}
                        aria-label="Duplikasi proyek"
                        className="rounded-lg border border-brand-ink/15 p-2 hover:bg-brand-gray"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProject(proj)}
                        aria-label="Hapus proyek"
                        className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
