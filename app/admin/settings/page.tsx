"use client";

import React, { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { SEED_PORTFOLIO_DATA } from "@/lib/seed-data";
import { siteSettingsSchema } from "@/lib/validators";
import { triggerRevalidate } from "@/lib/revalidate-client";
import { getErrorMessage } from "@/lib/error-message";
import { useToast } from "@/components/ui/Toast";
import { ImageUploader } from "@/components/admin/ImageUploader";

export default function AdminSettingsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [rowId, setRowId] = useState<string | null>(null);

  const [form, setForm] = useState({
    site_title: SEED_PORTFOLIO_DATA.settings.site_title || "",
    site_description: SEED_PORTFOLIO_DATA.settings.site_description || "",
    favicon_url: SEED_PORTFOLIO_DATA.settings.favicon_url || "",
    og_image_url: SEED_PORTFOLIO_DATA.settings.og_image_url || "",
    primary_color: SEED_PORTFOLIO_DATA.settings.primary_color || "#4468D8",
    accent_color: SEED_PORTFOLIO_DATA.settings.accent_color || "#FFE81F",
    animations_enabled: SEED_PORTFOLIO_DATA.settings.animations_enabled,
  });

  useEffect(() => {
    async function load() {
      if (!isSupabaseConfigured()) {
        setLoading(false);
        return;
      }
      const supabase = createClient();
      const { data } = await supabase
        .from("site_settings")
        .select("*")
        .limit(1)
        .maybeSingle();

      if (data) {
        setRowId(data.id);
        setForm({
          site_title: data.site_title || "",
          site_description: data.site_description || "",
          favicon_url: data.favicon_url || "",
          og_image_url: data.og_image_url || "",
          primary_color: data.primary_color || "#4468D8",
          accent_color: data.accent_color || "#FFE81F",
          animations_enabled: data.animations_enabled ?? true,
        });
      }
      setLoading(false);
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = siteSettingsSchema.safeParse(form);
    if (!parsed.success) {
      toast(parsed.error.issues[0]?.message || "Data tidak valid.", "error");
      return;
    }
    if (!isSupabaseConfigured()) {
      toast("Supabase belum dikonfigurasi.", "error");
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      if (rowId) {
        const { error } = await supabase
          .from("site_settings")
          .update(parsed.data)
          .eq("id", rowId);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("site_settings")
          .insert(parsed.data)
          .select("id")
          .single();
        if (error) throw error;
        if (data) setRowId(data.id);
      }

      await triggerRevalidate();
      toast("Pengaturan situs disimpan & cache diperbarui!");
    } catch (err) {
      console.error("Failed to save settings:", err);
      toast(getErrorMessage(err, "Gagal menyimpan."), "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="h-48 rounded-[20px] bg-brand-gray animate-pulse" />;
  }

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-ink/15 pb-4">
        <div>
          <span className="label-caps text-brand-blue">SYSTEM</span>
          <h1 className="font-display-title text-4xl">SITE SETTINGS</h1>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-xs font-bold uppercase text-brand-ink"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Menyimpan..." : "Simpan Pengaturan"}</span>
        </button>
      </div>

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10 flex flex-col gap-5">
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Judul Situs (SEO Title)
          </label>
          <input
            type="text"
            value={form.site_title}
            onChange={(e) => setForm({ ...form, site_title: e.target.value })}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Deskripsi Situs (Meta Description)
          </label>
          <textarea
            rows={3}
            value={form.site_description}
            onChange={(e) =>
              setForm({ ...form, site_description: e.target.value })
            }
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ImageUploader
            label="Favicon"
            value={form.favicon_url}
            folder="seo"
            maxWidth={256}
            onChange={(url) => setForm({ ...form, favicon_url: url })}
          />
          <ImageUploader
            label="Default OG Image"
            value={form.og_image_url}
            folder="seo"
            maxWidth={1200}
            onChange={(url) => setForm({ ...form, og_image_url: url })}
          />
        </div>
      </section>

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10 flex flex-col gap-5">
        <h2 className="label-caps text-brand-blue">WARNA &amp; ANIMASI</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Warna Utama (Default #4468D8)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={form.primary_color}
                onChange={(e) =>
                  setForm({ ...form, primary_color: e.target.value })
                }
                className="h-11 w-16 rounded-[10px] border border-brand-ink/20 cursor-pointer"
              />
              <input
                type="text"
                value={form.primary_color}
                onChange={(e) =>
                  setForm({ ...form, primary_color: e.target.value })
                }
                className="flex-1 rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm font-mono text-brand-ink"
              />
            </div>
          </div>

          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Warna Aksen (Default #FFE81F)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={form.accent_color}
                onChange={(e) =>
                  setForm({ ...form, accent_color: e.target.value })
                }
                className="h-11 w-16 rounded-[10px] border border-brand-ink/20 cursor-pointer"
              />
              <input
                type="text"
                value={form.accent_color}
                onChange={(e) =>
                  setForm({ ...form, accent_color: e.target.value })
                }
                className="flex-1 rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm font-mono text-brand-ink"
              />
            </div>
          </div>
        </div>

        <label className="inline-flex items-center gap-3 pt-2 text-sm font-semibold text-brand-ink cursor-pointer">
          <input
            type="checkbox"
            checked={form.animations_enabled}
            onChange={(e) =>
              setForm({ ...form, animations_enabled: e.target.checked })
            }
            className="h-4 w-4 accent-brand-blue"
          />
          <span>Aktifkan Animasi Scroll Global (GSAP + Lenis)</span>
        </label>
      </section>
    </form>
  );
}
