"use client";

import React, { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { SEED_PORTFOLIO_DATA } from "@/lib/seed-data";
import { triggerRevalidate } from "@/lib/revalidate-client";
import { getErrorMessage } from "@/lib/error-message";
import { useToast } from "@/components/ui/Toast";
import { ImageUploader } from "@/components/admin/ImageUploader";
import type { WorkstationStep } from "@/lib/types";

export default function AdminWorkstationPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [rowId, setRowId] = useState<string | null>(null);

  const [title, setTitle] = useState(
    SEED_PORTFOLIO_DATA.workstation.title || "MY WORKSTATION"
  );
  const [body, setBody] = useState(SEED_PORTFOLIO_DATA.workstation.body || "");
  const [imageUrl, setImageUrl] = useState(
    SEED_PORTFOLIO_DATA.workstation.image_url || ""
  );
  const [steps, setSteps] = useState<WorkstationStep[]>(
    SEED_PORTFOLIO_DATA.workstation.steps
  );

  useEffect(() => {
    async function load() {
      if (!isSupabaseConfigured()) {
        setLoading(false);
        return;
      }
      const supabase = createClient();
      const { data } = await supabase
        .from("workstation")
        .select("*")
        .limit(1)
        .maybeSingle();

      if (data) {
        setRowId(data.id);
        setTitle(data.title || "MY WORKSTATION");
        setBody(data.body || "");
        setImageUrl(data.image_url || "");
        setSteps(Array.isArray(data.steps) ? data.steps : []);
      }
      setLoading(false);
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSupabaseConfigured()) {
      toast("Supabase belum dikonfigurasi.", "error");
      return;
    }
    setSaving(true);
    try {
      const supabase = createClient();
      const payload = { title, body, image_url: imageUrl, steps };
      if (rowId) {
        const { error } = await supabase
          .from("workstation")
          .update(payload)
          .eq("id", rowId);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("workstation")
          .insert(payload)
          .select("id")
          .single();
        if (error) throw error;
        if (data) setRowId(data.id);
      }
      await triggerRevalidate();
      toast("Workstation & Process berhasil disimpan!");
    } catch (err) {
      console.error("Failed to save workstation:", err);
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
          <h1 className="font-display-title text-4xl">WORKSTATION &amp; PROCESS</h1>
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
            Judul Section
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>
        <div>
          <label className="label-caps text-brand-ink/80 block mb-1.5">
            Deskripsi Singkat
          </label>
          <textarea
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full rounded-[12px] border border-brand-ink/20 px-3.5 py-2.5 text-sm text-brand-ink"
          />
        </div>
        <ImageUploader
          label="Foto Workstation"
          value={imageUrl}
          folder="workstation"
          onChange={setImageUrl}
        />
      </section>

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="label-caps text-brand-blue">LANGKAH KERJA BERNOMOR</h2>
          <button
            type="button"
            onClick={() =>
              setSteps([...steps, { title: "", description: "" }])
            }
            className="inline-flex items-center gap-1 rounded-full bg-brand-gray px-3.5 py-1.5 text-xs font-bold text-brand-ink"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah Langkah</span>
          </button>
        </div>

        {steps.map((step, idx) => (
          <div
            key={idx}
            className="rounded-[14px] bg-brand-gray p-4 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="label-caps text-brand-blue">
                LANGKAH 0{idx + 1}
              </span>
              <button
                type="button"
                onClick={() => setSteps(steps.filter((_, i) => i !== idx))}
                className="text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <input
              type="text"
              value={step.title}
              onChange={(e) => {
                const copy = [...steps];
                copy[idx] = { ...step, title: e.target.value };
                setSteps(copy);
              }}
              placeholder="Judul langkah (Discover, Build, Test, Launch)"
              className="rounded-[10px] border border-brand-ink/20 bg-white px-3 py-2 text-sm text-brand-ink"
            />
            <textarea
              rows={2}
              value={step.description}
              onChange={(e) => {
                const copy = [...steps];
                copy[idx] = { ...step, description: e.target.value };
                setSteps(copy);
              }}
              placeholder="Penjelasan langkah..."
              className="rounded-[10px] border border-brand-ink/20 bg-white px-3 py-2 text-sm text-brand-ink"
            />
          </div>
        ))}
      </section>
    </form>
  );
}
