"use client";

import React, { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { SEED_PORTFOLIO_DATA } from "@/lib/seed-data";
import { triggerRevalidate } from "@/lib/revalidate-client";
import { getErrorMessage } from "@/lib/error-message";
import { useToast } from "@/components/ui/Toast";
import { ImageUploader } from "@/components/admin/ImageUploader";

export default function AdminProfilePage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profileId, setProfileId] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: SEED_PORTFOLIO_DATA.profile.name,
    role: SEED_PORTFOLIO_DATA.profile.role || "",
    logo_text: SEED_PORTFOLIO_DATA.profile.logo_text || "SANDI.dev",
    hero_left_text: SEED_PORTFOLIO_DATA.profile.hero_left_text || "",
    hero_right_text: SEED_PORTFOLIO_DATA.profile.hero_right_text || "",
    hero_greeting: SEED_PORTFOLIO_DATA.profile.hero_greeting || "",
    hero_intro: SEED_PORTFOLIO_DATA.profile.hero_intro || "",
    hero_photo_url: SEED_PORTFOLIO_DATA.profile.hero_photo_url || "",
    photo_url: SEED_PORTFOLIO_DATA.profile.photo_url || "",
    bio: SEED_PORTFOLIO_DATA.profile.bio || "",
    location: SEED_PORTFOLIO_DATA.profile.location || "",
    cv_url: SEED_PORTFOLIO_DATA.profile.cv_url || "",
  });

  useEffect(() => {
    async function load() {
      if (!isSupabaseConfigured()) {
        setLoading(false);
        return;
      }
      const supabase = createClient();
      const { data, error } = await supabase
        .from("profile")
        .select("*")
        .limit(1)
        .maybeSingle();

      if (error) {
        console.error("Failed to load profile:", error);
        toast(getErrorMessage(error, "Gagal memuat profil dari database."), "error");
      } else if (data) {
        setProfileId(data.id);
        setForm({
          name: data.name || "",
          role: data.role || "",
          logo_text: data.logo_text || "SANDI.dev",
          hero_left_text: data.hero_left_text || "",
          hero_right_text: data.hero_right_text || "",
          hero_greeting: data.hero_greeting || "",
          hero_intro: data.hero_intro || "",
          hero_photo_url: data.hero_photo_url || "",
          photo_url: data.photo_url || "",
          bio: data.bio || "",
          location: data.location || "",
          cv_url: data.cv_url || "",
        });
      }
      setLoading(false);
    }
    load();
  }, [toast]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSupabaseConfigured()) {
      toast("Supabase belum dikonfigurasi.", "error");
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      const payload = { ...form, updated_at: new Date().toISOString() };

      if (profileId) {
        const { error } = await supabase
          .from("profile")
          .update(payload)
          .eq("id", profileId);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("profile")
          .insert(payload)
          .select("id")
          .single();
        if (error) throw error;
        if (data) setProfileId(data.id);
      }

      await triggerRevalidate();
      toast("Profil & Hero berhasil diperbarui!");
    } catch (err) {
      console.error("Failed to save profile:", err);
      toast(getErrorMessage(err, "Gagal menyimpan profil."), "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="h-64 rounded-[20px] bg-brand-gray animate-pulse" />;
  }

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-ink/15 pb-4">
        <div>
          <span className="label-caps text-brand-blue">CONTENT</span>
          <h1 className="font-display-title text-4xl">HERO &amp; PROFILE</h1>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-ink hover:scale-105 transition-transform disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Menyimpan..." : "Simpan Perubahan"}</span>
        </button>
      </div>

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10 grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Nama Lengkap *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Spesialisasi / Role
          </label>
          <input
            type="text"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Teks Logo Header
          </label>
          <input
            type="text"
            value={form.logo_text}
            onChange={(e) => setForm({ ...form, logo_text: e.target.value })}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Lokasi
          </label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>
      </section>

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10 flex flex-col gap-5">
        <h2 className="label-caps text-brand-blue">TEKS HERO DISPLAY</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Teks Hero Kiri (pisahkan baris dengan Enter)
            </label>
            <textarea
              rows={3}
              value={form.hero_left_text}
              onChange={(e) =>
                setForm({ ...form, hero_left_text: e.target.value })
              }
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm font-mono text-brand-ink"
            />
          </div>
          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Teks Hero Kanan (pisahkan baris dengan Enter)
            </label>
            <textarea
              rows={3}
              value={form.hero_right_text}
              onChange={(e) =>
                setForm({ ...form, hero_right_text: e.target.value })
              }
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm font-mono text-brand-ink"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Sapaan Hero (kiri bawah)
            </label>
            <input
              type="text"
              value={form.hero_greeting}
              onChange={(e) =>
                setForm({ ...form, hero_greeting: e.target.value })
              }
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>
          <div>
            <label className="label-caps text-brand-ink/80 block mb-1.5">
              Paragraf Pengantar Hero
            </label>
            <textarea
              rows={2}
              value={form.hero_intro}
              onChange={(e) => setForm({ ...form, hero_intro: e.target.value })}
              className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
            />
          </div>
        </div>
      </section>

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <ImageUploader
          label="Foto Cutout Hero (WebP Transparan, < 200KB)"
          value={form.hero_photo_url}
          onChange={(url) => setForm({ ...form, hero_photo_url: url })}
          folder="profile"
          maxWidth={900}
          helperText="Gunakan PNG/WebP tanpa background agar tampil di depan teks Hero."
        />
        <ImageUploader
          label="Foto Profil"
          value={form.photo_url}
          onChange={(url) => setForm({ ...form, photo_url: url })}
          folder="profile"
          maxWidth={600}
        />
      </section>

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10 flex flex-col gap-5">
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Bio Singkat (Section About)
          </label>
          <textarea
            rows={4}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>

        <ImageUploader
          label="File CV (PDF)"
          value={form.cv_url}
          onChange={(url) => setForm({ ...form, cv_url: url })}
          folder="cv"
          isPdf
        />
      </section>
    </form>
  );
}
