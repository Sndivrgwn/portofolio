"use client";

import React, { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { SEED_PORTFOLIO_DATA } from "@/lib/seed-data";
import { triggerRevalidate } from "@/lib/revalidate-client";
import { getErrorMessage } from "@/lib/error-message";
import { useToast } from "@/components/ui/Toast";
import type { EducationItem, ExperienceItem } from "@/lib/types";

export default function AdminAboutPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profileId, setProfileId] = useState<string | null>(null);

  const [skillsText, setSkillsText] = useState(
    SEED_PORTFOLIO_DATA.profile.skills.join("\n")
  );
  const [toolsText, setToolsText] = useState(
    SEED_PORTFOLIO_DATA.profile.tools.join(", ")
  );
  const [experience, setExperience] = useState<ExperienceItem[]>(
    SEED_PORTFOLIO_DATA.profile.experience
  );
  const [education, setEducation] = useState<EducationItem[]>(
    SEED_PORTFOLIO_DATA.profile.education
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
        .select("id, skills, tools, experience, education")
        .limit(1)
        .maybeSingle();

      if (data) {
        setProfileId(data.id);
        setSkillsText(
          Array.isArray(data.skills) ? data.skills.join("\n") : ""
        );
        setToolsText(Array.isArray(data.tools) ? data.tools.join(", ") : "");
        setExperience(Array.isArray(data.experience) ? data.experience : []);
        setEducation(Array.isArray(data.education) ? data.education : []);
      }
      setLoading(false);
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSupabaseConfigured() || !profileId) {
      toast(
        "Simpan profil dasar di menu Hero & Profile terlebih dahulu.",
        "error"
      );
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      const skills = skillsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      const tools = toolsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const { error } = await supabase
        .from("profile")
        .update({
          skills,
          tools,
          experience,
          education,
          updated_at: new Date().toISOString(),
        })
        .eq("id", profileId);

      if (error) throw error;
      await triggerRevalidate();
      toast("Data About berhasil disimpan!");
    } catch (err) {
      console.error("Failed to save about:", err);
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
          <h1 className="font-display-title text-4xl">ABOUT &amp; RESUME</h1>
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

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10 grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Skills (satu skill per baris)
          </label>
          <textarea
            rows={6}
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Tools (pisahkan dengan koma)
          </label>
          <textarea
            rows={6}
            value={toolsText}
            onChange={(e) => setToolsText(e.target.value)}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>
      </section>

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="label-caps text-brand-blue">EXPERIENCE</h2>
          <button
            type="button"
            onClick={() =>
              setExperience([
                ...experience,
                { period: "", title: "", company: "" },
              ])
            }
            className="inline-flex items-center gap-1 rounded-full bg-brand-gray px-3 py-1 text-xs font-bold text-brand-ink"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah</span>
          </button>
        </div>

        {experience.map((exp, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={exp.period}
              onChange={(e) => {
                const copy = [...experience];
                copy[idx] = { ...exp, period: e.target.value };
                setExperience(copy);
              }}
              placeholder="2023 — Sekarang"
              className="sm:col-span-3 rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
            />
            <input
              type="text"
              value={exp.title}
              onChange={(e) => {
                const copy = [...experience];
                copy[idx] = { ...exp, title: e.target.value };
                setExperience(copy);
              }}
              placeholder="Posisi"
              className="sm:col-span-4 rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
            />
            <input
              type="text"
              value={exp.company}
              onChange={(e) => {
                const copy = [...experience];
                copy[idx] = { ...exp, company: e.target.value };
                setExperience(copy);
              }}
              placeholder="Perusahaan"
              className="sm:col-span-4 rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
            />
            <button
              type="button"
              onClick={() =>
                setExperience(experience.filter((_, i) => i !== idx))
              }
              className="sm:col-span-1 flex items-center justify-center rounded-[10px] border border-red-200 text-red-600 p-2"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </section>

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="label-caps text-brand-blue">EDUCATION</h2>
          <button
            type="button"
            onClick={() =>
              setEducation([
                ...education,
                { period: "", title: "", school: "" },
              ])
            }
            className="inline-flex items-center gap-1 rounded-full bg-brand-gray px-3 py-1 text-xs font-bold text-brand-ink"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah</span>
          </button>
        </div>

        {education.map((edu, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={edu.period}
              onChange={(e) => {
                const copy = [...education];
                copy[idx] = { ...edu, period: e.target.value };
                setEducation(copy);
              }}
              placeholder="2015 — 2019"
              className="sm:col-span-3 rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
            />
            <input
              type="text"
              value={edu.title}
              onChange={(e) => {
                const copy = [...education];
                copy[idx] = { ...edu, title: e.target.value };
                setEducation(copy);
              }}
              placeholder="Gelar / Jurusan"
              className="sm:col-span-4 rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
            />
            <input
              type="text"
              value={edu.school}
              onChange={(e) => {
                const copy = [...education];
                copy[idx] = { ...edu, school: e.target.value };
                setEducation(copy);
              }}
              placeholder="Institusi / Universitas"
              className="sm:col-span-4 rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
            />
            <button
              type="button"
              onClick={() =>
                setEducation(education.filter((_, i) => i !== idx))
              }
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
