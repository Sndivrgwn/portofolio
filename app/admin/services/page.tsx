"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { triggerRevalidate } from "@/lib/revalidate-client";
import { getErrorMessage } from "@/lib/error-message";
import { useToast } from "@/components/ui/Toast";
import { ImageUploader } from "@/components/admin/ImageUploader";
import type { ServiceItem } from "@/lib/types";

export default function AdminServicesPage() {
  const { toast } = useToast();
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(() => isSupabaseConfigured());
  const [saving, setSaving] = useState(false);

  const fetchServices = async () => {
    if (!isSupabaseConfigured()) return [];
    const supabase = createClient();
    const { data } = await supabase
      .from("services")
      .select("*")
      .order("sort_order", { ascending: true });
    return data || [];
  };

  useEffect(() => {
    let active = true;
    if (!isSupabaseConfigured()) return;
    fetchServices().then((data) => {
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
        title: "Layanan Baru",
        description: "",
        image_url: "/placeholders/service-web.svg",
        link: "#contact",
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

  const remove = async (item: ServiceItem) => {
    if (!item.id.startsWith("temp-") && isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.from("services").delete().eq("id", item.id);
    }
    setItems(items.filter((i) => i.id !== item.id));
    await triggerRevalidate();
    toast("Layanan dihapus.");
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
          title: it.title,
          description: it.description,
          image_url: it.image_url,
          link: it.link,
          sort_order: i + 1,
        };
        if (it.id.startsWith("temp-")) {
          const { error } = await supabase.from("services").insert(payload);
          if (error) throw error;
        } else {
          const { error } = await supabase
            .from("services")
            .update(payload)
            .eq("id", it.id);
          if (error) throw error;
        }
      }
      setItems(await fetchServices());
      await triggerRevalidate();
      toast("Layanan berhasil disimpan!");
    } catch (err) {
      console.error("Failed to save services:", err);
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
          <h1 className="font-display-title text-4xl">SERVICES</h1>
        </div>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-ink/25 bg-white px-4 py-2 text-xs font-bold uppercase text-brand-ink"
          >
            <Plus className="h-4 w-4" />
            <span>Tambah Layanan</span>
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
                <span className="label-caps text-brand-blue">
                  LAYANAN #{idx + 1}
                </span>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label-caps text-brand-ink/70 block mb-1">
                    Judul
                  </label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const copy = [...items];
                      copy[idx] = { ...item, title: e.target.value };
                      setItems(copy);
                    }}
                    className="w-full rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
                  />
                </div>
                <div>
                  <label className="label-caps text-brand-ink/70 block mb-1">
                    Link Detail
                  </label>
                  <input
                    type="text"
                    value={item.link || ""}
                    onChange={(e) => {
                      const copy = [...items];
                      copy[idx] = { ...item, link: e.target.value };
                      setItems(copy);
                    }}
                    placeholder="#contact atau /work/..."
                    className="w-full rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
                  />
                </div>
              </div>

              <div>
                <label className="label-caps text-brand-ink/70 block mb-1">
                  Deskripsi
                </label>
                <textarea
                  rows={2}
                  value={item.description || ""}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx] = { ...item, description: e.target.value };
                    setItems(copy);
                  }}
                  className="w-full rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
                />
              </div>

              <ImageUploader
                label="Gambar Layanan"
                value={item.image_url || ""}
                folder="services"
                onChange={(url) => {
                  const copy = [...items];
                  copy[idx] = { ...item, image_url: url };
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
