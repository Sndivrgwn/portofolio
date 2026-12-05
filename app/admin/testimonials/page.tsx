"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { triggerRevalidate } from "@/lib/revalidate-client";
import { getErrorMessage } from "@/lib/error-message";
import { useToast } from "@/components/ui/Toast";
import { ImageUploader } from "@/components/admin/ImageUploader";
import type { TestimonialItem } from "@/lib/types";

export default function AdminTestimonialsPage() {
  const { toast } = useToast();
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(() => isSupabaseConfigured());
  const [saving, setSaving] = useState(false);

  const fetchTestimonials = async (): Promise<TestimonialItem[]> => {
    if (!isSupabaseConfigured()) return [];
    const supabase = createClient();
    const { data } = await supabase
      .from("testimonials")
      .select("*")
      .order("sort_order", { ascending: true });
    return data || [];
  };

  useEffect(() => {
    let active = true;
    if (!isSupabaseConfigured()) return;
    fetchTestimonials().then((data) => {
      if (!active) return;
      setItems(data);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const addItem = () => {
    setItems([
      ...items,
      {
        id: `temp-${Date.now()}`,
        name: "Nama Klien",
        job_title: "Product Manager",
        company: "Perusahaan",
        avatar_url: "/placeholders/avatar-1.svg",
        quote: "Kutipan testimoni...",
        visible: true,
        sort_order: items.length + 1,
      },
    ]);
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setItems(copy.map((it, i) => ({ ...it, sort_order: i + 1 })));
  };

  const remove = async (item: TestimonialItem) => {
    if (!item.id.startsWith("temp-") && isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.from("testimonials").delete().eq("id", item.id);
    }
    setItems(items.filter((i) => i.id !== item.id));
    await triggerRevalidate();
    toast("Testimoni dihapus.");
  };

  const handleSaveAll = async () => {
    if (!isSupabaseConfigured()) {
      toast("Supabase belum dikonfigurasi.", "error");
      return;
    }
    setSaving(true);
    try {
      const supabase = createClient();
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        const payload = {
          name: it.name,
          job_title: it.job_title,
          company: it.company,
          avatar_url: it.avatar_url,
          quote: it.quote,
          visible: it.visible,
          sort_order: i + 1,
        };
        if (it.id.startsWith("temp-")) {
          const { error } = await supabase.from("testimonials").insert(payload);
          if (error) throw error;
        } else {
          const { error } = await supabase
            .from("testimonials")
            .update(payload)
            .eq("id", it.id);
          if (error) throw error;
        }
      }
      setItems(await fetchTestimonials());
      await triggerRevalidate();
      toast("Testimoni berhasil disimpan!");
    } catch (err) {
      console.error("Failed to save testimonials:", err);
      toast(getErrorMessage(err, "Gagal menyimpan."), "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-ink/15 pb-4">
        <div>
          <span className="label-caps text-brand-blue">CONTENT</span>
          <h1 className="font-display-title text-4xl">TESTIMONIALS</h1>
        </div>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-ink/25 bg-white px-4 py-2 text-xs font-bold uppercase text-brand-ink"
          >
            <Plus className="h-4 w-4" />
            <span>Tambah</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSaveAll}
            className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-xs font-bold uppercase text-brand-ink"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? "Menyimpan..." : "Simpan Semua"}</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="h-48 rounded-[20px] bg-brand-gray animate-pulse" />
      ) : (
        <div className="flex flex-col gap-5">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-[20px] bg-white p-6 border border-brand-ink/10 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between border-b border-brand-ink/10 pb-3">
                <label className="inline-flex items-center gap-2 text-xs font-bold uppercase text-brand-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.visible}
                    onChange={(e) => {
                      const copy = [...items];
                      copy[idx] = { ...item, visible: e.target.checked };
                      setItems(copy);
                    }}
                    className="h-4 w-4 accent-brand-blue"
                  />
                  <span>Tampilkan di Website</span>
                </label>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => move(idx, -1)}
                    disabled={idx === 0}
                    className="rounded-lg border border-brand-ink/20 p-1.5 disabled:opacity-30"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(idx, 1)}
                    disabled={idx === items.length - 1}
                    className="rounded-lg border border-brand-ink/20 p-1.5 disabled:opacity-30"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(item)}
                    className="rounded-lg border border-red-200 p-1.5 text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx] = { ...item, name: e.target.value };
                    setItems(copy);
                  }}
                  placeholder="Nama"
                  className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
                />
                <input
                  type="text"
                  value={item.job_title || ""}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx] = { ...item, job_title: e.target.value };
                    setItems(copy);
                  }}
                  placeholder="Jabatan"
                  className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
                />
                <input
                  type="text"
                  value={item.company || ""}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx] = { ...item, company: e.target.value };
                    setItems(copy);
                  }}
                  placeholder="Perusahaan"
                  className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
                />
              </div>

              <textarea
                rows={3}
                value={item.quote}
                onChange={(e) => {
                  const copy = [...items];
                  copy[idx] = { ...item, quote: e.target.value };
                  setItems(copy);
                }}
                placeholder="Kutipan testimoni..."
                className="w-full rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
              />

              <ImageUploader
                label="Avatar"
                value={item.avatar_url || ""}
                folder="testimonials"
                maxWidth={400}
                onChange={(url) => {
                  const copy = [...items];
                  copy[idx] = { ...item, avatar_url: url };
                  setItems(copy);
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
