"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, Plus, Save, Trash2, X } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { projectSchema, slugify } from "@/lib/validators";
import { triggerRevalidate } from "@/lib/revalidate-client";
import { getErrorMessage } from "@/lib/error-message";
import { useToast } from "@/components/ui/Toast";
import { ImageUploader } from "./ImageUploader";
import { BlockBuilder } from "./BlockBuilder";
import type { ExternalLink, Project, ProjectBlock } from "@/lib/types";

interface ProjectFormProps {
  initialProject?: Project | null;
}

export function ProjectForm({ initialProject }: ProjectFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const isEdit = Boolean(initialProject?.id);
  const draftKey = `sandi-cms-project-draft-${initialProject?.id || "new"}`;

  const [title, setTitle] = useState(initialProject?.title || "");
  const [slug, setSlug] = useState(initialProject?.slug || "");
  const [slugEdited, setSlugEdited] = useState(Boolean(initialProject?.slug));
  const [category, setCategory] = useState(initialProject?.category || "");
  const [year, setYear] = useState<number>(initialProject?.year || 2026);
  const [summary, setSummary] = useState(initialProject?.summary || "");
  const [role, setRole] = useState(initialProject?.role || "");
  const [client, setClient] = useState(initialProject?.client || "");
  const [duration, setDuration] = useState(initialProject?.duration || "");
  const [tools, setTools] = useState<string[]>(initialProject?.tools || []);
  const [toolInput, setToolInput] = useState("");
  const [problem, setProblem] = useState(initialProject?.problem || "");
  const [solution, setSolution] = useState(initialProject?.solution || "");
  const [result, setResult] = useState(initialProject?.result || "");
  const [coverUrl, setCoverUrl] = useState(initialProject?.cover_url || "");
  const [galleryUrls, setGalleryUrls] = useState<string[]>(
    initialProject?.gallery_urls || []
  );
  const [externalLinks, setExternalLinks] = useState<ExternalLink[]>(
    initialProject?.external_links || []
  );
  const [blocks, setBlocks] = useState<ProjectBlock[]>(
    initialProject?.blocks || []
  );
  const [featured, setFeatured] = useState(initialProject?.featured ?? false);
  const [status, setStatus] = useState<"draft" | "published">(
    initialProject?.status || "draft"
  );
  const [sortOrder, setSortOrder] = useState<number>(
    initialProject?.sort_order ?? 0
  );
  const [seoTitle, setSeoTitle] = useState(initialProject?.seo_title || "");
  const [seoDescription, setSeoDescription] = useState(
    initialProject?.seo_description || ""
  );
  const [ogImageUrl, setOgImageUrl] = useState(
    initialProject?.og_image_url || ""
  );

  const [saving, setSaving] = useState(false);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [autosaveTime, setAutosaveTime] = useState<string | null>(null);

  // Auto-generate slug when title changes if user hasn't manually edited slug
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugEdited) {
      setSlug(slugify(val));
    }
  };

  // Autosave draft locally every 3 seconds when edited
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!title && !summary) return;
      try {
        localStorage.setItem(
          draftKey,
          JSON.stringify({
            title,
            slug,
            category,
            year,
            summary,
            role,
            client,
            duration,
            tools,
            problem,
            solution,
            result,
            coverUrl,
            galleryUrls,
            externalLinks,
            blocks,
            featured,
            status,
            seoTitle,
            seoDescription,
            ogImageUrl,
          })
        );
        setAutosaveTime(
          new Date().toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
          })
        );
      } catch {
        // ignore storage quota errors
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [
    draftKey,
    title,
    slug,
    category,
    year,
    summary,
    role,
    client,
    duration,
    tools,
    problem,
    solution,
    result,
    coverUrl,
    galleryUrls,
    externalLinks,
    blocks,
    featured,
    status,
    seoTitle,
    seoDescription,
    ogImageUrl,
  ]);

  const addTool = () => {
    const val = toolInput.trim();
    if (!val || tools.includes(val)) return;
    setTools([...tools, val]);
    setToolInput("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldError(null);

    const parsed = projectSchema.safeParse({
      title,
      slug,
      category,
      year,
      summary,
      role,
      client,
      duration,
      tools,
      problem,
      solution,
      result,
      cover_url: coverUrl,
      gallery_urls: galleryUrls.filter(Boolean),
      external_links: externalLinks.filter((l) => l.label && l.url),
      featured,
      status,
      sort_order: sortOrder,
      seo_title: seoTitle,
      seo_description: seoDescription,
      og_image_url: ogImageUrl,
    });

    if (!parsed.success) {
      setFieldError(parsed.error.issues[0]?.message || "Periksa kembali isian.");
      return;
    }

    if (!isSupabaseConfigured()) {
      toast("Supabase belum dikonfigurasi di .env.local.", "error");
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      const payload = {
        ...parsed.data,
        blocks,
        updated_at: new Date().toISOString(),
      };

      if (isEdit && initialProject?.id) {
        const { error } = await supabase
          .from("projects")
          .update(payload)
          .eq("id", initialProject.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("projects").insert(payload);
        if (error) throw error;
      }

      localStorage.removeItem(draftKey);
      await triggerRevalidate(parsed.data.slug);
      toast(isEdit ? "Proyek berhasil diperbarui!" : "Proyek baru disimpan!");
      router.push("/admin/projects");
      router.refresh();
    } catch (err) {
      console.error("Failed to save project:", err);
      toast(getErrorMessage(err, "Gagal menyimpan proyek."), "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-ink/15 pb-4">
        <div>
          <h1 className="font-display-title text-3xl md:text-4xl">
            {isEdit ? "EDIT PROYEK" : "TAMBAH PROYEK BARU"}
          </h1>
          {autosaveTime && (
            <p className="text-xs text-brand-muted mt-1">
              Draft lokal tersimpan otomatis pukul {autosaveTime}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {slug && status === "published" && (
            <Link
              href={`/work/${slug}`}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-brand-ink/30 bg-white px-4 py-2 text-xs font-bold uppercase text-brand-ink hover:bg-brand-gray"
            >
              <Eye className="h-4 w-4" />
              <span>Preview</span>
            </Link>
          )}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-ink hover:scale-105 transition-transform disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? "Menyimpan..." : "Simpan Proyek"}</span>
          </button>
        </div>
      </div>

      {fieldError && (
        <div className="rounded-[12px] bg-red-600 px-4 py-3 text-sm font-semibold text-white">
          {fieldError}
        </div>
      )}

      {/* Basic Info */}
      <section className="rounded-[20px] bg-white p-5 sm:p-7 border border-brand-ink/10 flex flex-col gap-5">
        <h2 className="label-caps text-brand-blue">INFORMASI DASAR</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Judul Proyek *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>

          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Slug URL *
            </label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => {
                setSlugEdited(true);
                setSlug(slugify(e.target.value));
              }}
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm font-mono text-brand-ink"
            />
          </div>

          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Kategori
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Fullstack SaaS, Web App, dll."
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>

          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Tahun
            </label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>

          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Peran (Role)
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Lead Fullstack Developer"
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>

          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Klien
            </label>
            <input
              type="text"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>

          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Durasi
            </label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="8 Minggu"
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>

          <div className="flex items-center gap-6 pt-5">
            <label className="inline-flex items-center gap-2 text-sm font-semibold text-brand-ink cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 accent-brand-blue"
              />
              <span>Featured (Sticky Showcase)</span>
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as "draft" | "published")
              }
              className="rounded-[10px] border border-brand-ink/20 bg-white px-3 py-2 text-xs font-bold uppercase text-brand-ink"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
        </div>

        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Ringkasan Proyek
          </label>
          <textarea
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>

        {/* Tech Stack Tags */}
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Tech Stack
          </label>
          <div className="flex flex-wrap gap-2 mb-2.5">
            {tools.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-gray px-3 py-1 text-xs font-semibold text-brand-ink"
              >
                {t}
                <button
                  type="button"
                  onClick={() => setTools(tools.filter((x) => x !== t))}
                  aria-label={`Hapus ${t}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={toolInput}
              onChange={(e) => setToolInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTool();
                }
              }}
              placeholder="Ketik teknologi lalu tekan Enter (Next.js, Supabase...)"
              className="flex-1 rounded-[12px] border border-brand-ink/20 px-3.5 py-2 text-sm text-brand-ink"
            />
            <button
              type="button"
              onClick={addTool}
              className="rounded-[12px] bg-brand-blue px-4 py-2 text-xs font-bold uppercase text-brand-paper"
            >
              Tambah
            </button>
          </div>
        </div>
      </section>

      {/* Case Study Summary */}
      <section className="rounded-[20px] bg-white p-5 sm:p-7 border border-brand-ink/10 flex flex-col gap-5">
        <h2 className="label-caps text-brand-blue">PROBLEM — SOLUTION — RESULT</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Problem
            </label>
            <textarea
              rows={4}
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>
          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Solution
            </label>
            <textarea
              rows={4}
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>
          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Result
            </label>
            <textarea
              rows={4}
              value={result}
              onChange={(e) => setResult(e.target.value)}
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>
        </div>
      </section>

      {/* Cover & Secondary Gallery */}
      <section className="rounded-[20px] bg-white p-5 sm:p-7 border border-brand-ink/10 flex flex-col gap-6">
        <h2 className="label-caps text-brand-blue">GAMBAR &amp; GALERI PARALLAX</h2>
        <ImageUploader
          label="Cover Utama (16:10)"
          value={coverUrl}
          onChange={setCoverUrl}
          folder="projects"
        />

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="label-caps text-brand-ink/80">
              Gambar Sekunder (untuk efek parallax sticky section)
            </span>
            <button
              type="button"
              onClick={() => setGalleryUrls([...galleryUrls, ""])}
              className="inline-flex items-center gap-1 rounded-full bg-brand-gray px-3 py-1 text-xs font-bold text-brand-ink"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah Gambar</span>
            </button>
          </div>
          {galleryUrls.map((url, idx) => (
            <div key={idx} className="flex items-end gap-2">
              <div className="flex-1">
                <ImageUploader
                  label={`Galeri #${idx + 1}`}
                  value={url}
                  folder="projects"
                  onChange={(newUrl) => {
                    const copy = [...galleryUrls];
                    copy[idx] = newUrl;
                    setGalleryUrls(copy);
                  }}
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  setGalleryUrls(galleryUrls.filter((_, i) => i !== idx))
                }
                aria-label="Hapus item galeri"
                className="mb-1 rounded-[10px] border border-red-200 p-2.5 text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* External Links */}
      <section className="rounded-[20px] bg-white p-5 sm:p-7 border border-brand-ink/10 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="label-caps text-brand-blue">LINK EKSTERNAL</h2>
          <button
            type="button"
            onClick={() =>
              setExternalLinks([...externalLinks, { label: "", url: "" }])
            }
            className="inline-flex items-center gap-1 rounded-full bg-brand-gray px-3 py-1 text-xs font-bold text-brand-ink"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah Link</span>
          </button>
        </div>

        {externalLinks.map((link, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={link.label}
              onChange={(e) => {
                const copy = [...externalLinks];
                copy[idx] = { ...copy[idx], label: e.target.value };
                setExternalLinks(copy);
              }}
              placeholder="Label (Live Demo, GitHub)"
              className="sm:col-span-4 rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
            />
            <input
              type="url"
              value={link.url}
              onChange={(e) => {
                const copy = [...externalLinks];
                copy[idx] = { ...copy[idx], url: e.target.value };
                setExternalLinks(copy);
              }}
              placeholder="https://..."
              className="sm:col-span-7 rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
            />
            <button
              type="button"
              onClick={() =>
                setExternalLinks(externalLinks.filter((_, i) => i !== idx))
              }
              className="sm:col-span-1 flex items-center justify-center rounded-[10px] border border-red-200 text-red-600 p-2"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </section>

      {/* Content Blocks Builder */}
      <section className="rounded-[20px] bg-white p-5 sm:p-7 border border-brand-ink/10 flex flex-col gap-4">
        <h2 className="label-caps text-brand-blue">CONTENT BLOCKS BUILDER</h2>
        <BlockBuilder blocks={blocks} onChange={setBlocks} />
      </section>

      {/* SEO & Sort Order */}
      <section className="rounded-[20px] bg-white p-5 sm:p-7 border border-brand-ink/10 flex flex-col gap-4">
        <h2 className="label-caps text-brand-blue">SEO &amp; URUTAN</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              SEO Title
            </label>
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>
          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Urutan (Sort Order)
            </label>
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>
        </div>
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            SEO Description
          </label>
          <textarea
            rows={2}
            value={seoDescription}
            onChange={(e) => setSeoDescription(e.target.value)}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>
        <ImageUploader
          label="OG Image (opsional)"
          value={ogImageUrl}
          onChange={setOgImageUrl}
          folder="seo"
        />
      </section>
    </form>
  );
}
