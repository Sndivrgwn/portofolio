"use client";

import React, { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { SEED_PORTFOLIO_DATA } from "@/lib/seed-data";
import { triggerRevalidate } from "@/lib/revalidate-client";
import { getErrorMessage } from "@/lib/error-message";
import { useToast } from "@/components/ui/Toast";
import type { SocialLink } from "@/lib/types";

export default function AdminContactPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profileId, setProfileId] = useState<string | null>(null);

  const [email, setEmail] = useState(
    SEED_PORTFOLIO_DATA.profile.email || "sandivirgiawan64@gmail.com"
  );
  const [contactHeading, setContactHeading] = useState(
    SEED_PORTFOLIO_DATA.profile.contact_heading || "HAVE A PROJECT?\nLET'S TALK"
  );
  const [socials, setSocials] = useState<SocialLink[]>(
    SEED_PORTFOLIO_DATA.profile.socials
  );

  useEffect(() => {
    async function load() {
      if (!isSupabaseConfigured()) {
        setLoading(false);
        return;
      }
      const supabase = createClient();
      const { data } = await supabase
        .from("profile")
        .select("id, email, contact_heading, socials")
        .limit(1)
        .maybeSingle();

      if (data) {
        setProfileId(data.id);
        setEmail(data.email || "");
        setContactHeading(data.contact_heading || "");
        setSocials(Array.isArray(data.socials) ? data.socials : []);
      }
      setLoading(false);
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSupabaseConfigured() || !profileId) {
      toast("Simpan profil dasar terlebih dahulu.", "error");
      return;
    }
    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("profile")
        .update({
          email,
          contact_heading: contactHeading,
          socials: socials.filter((s) => s.label && s.url),
          updated_at: new Date().toISOString(),
        })
        .eq("id", profileId);
      if (error) throw error;
      await triggerRevalidate();
      toast("Kontak & Sosial Media disimpan!");
    } catch (err) {
      console.error("Failed to save contact:", err);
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
          <span className="label-caps text-brand-blue">CONTENT</span>
          <h1 className="font-display-title text-4xl">CONTACT &amp; SOCIAL</h1>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-xs font-bold uppercase text-brand-ink"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Menyimpan..." : "Simpan"}</span>
        </button>
      </div>

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10 flex flex-col gap-5">
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Email Publik
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Heading Section Contact (2 baris dipisah Enter)
          </label>
          <textarea
            rows={2}
            value={contactHeading}
            onChange={(e) => setContactHeading(e.target.value)}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm font-mono text-brand-ink"
          />
        </div>
      </section>

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="label-caps text-brand-blue">DAFTAR LINK SOSIAL</h2>
          <button
            type="button"
            onClick={() => setSocials([...socials, { label: "", url: "" }])}
            className="inline-flex items-center gap-1 rounded-full bg-brand-gray px-3 py-1 text-xs font-bold text-brand-ink"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah Link</span>
          </button>
        </div>

        {socials.map((soc, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={soc.label}
              onChange={(e) => {
                const copy = [...socials];
                copy[idx] = { ...soc, label: e.target.value };
                setSocials(copy);
              }}
              placeholder="GitHub, LinkedIn, Instagram..."
              className="sm:col-span-4 rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
            />
            <input
              type="url"
              value={soc.url}
              onChange={(e) => {
                const copy = [...socials];
                copy[idx] = { ...soc, url: e.target.value };
                setSocials(copy);
              }}
              placeholder="https://..."
              className="sm:col-span-7 rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
            />
            <button
              type="button"
              onClick={() => setSocials(socials.filter((_, i) => i !== idx))}
              className="sm:col-span-1 flex items-center justify-center rounded-[10px] border border-red-200 text-red-600 p-2"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </section>
    </form>
  );
}
