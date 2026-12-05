"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { triggerRevalidate } from "@/lib/revalidate-client";
import { getErrorMessage } from "@/lib/error-message";
import { useToast } from "@/components/ui/Toast";
import type { StatItem } from "@/lib/types";

export default function AdminStatsPage() {
  const { toast } = useToast();
  const [items, setItems] = useState<StatItem[]>([]);
  const [loading, setLoading] = useState(() => isSupabaseConfigured());
  const [saving, setSaving] = useState(false);

  const fetchStats = async (): Promise<StatItem[]> => {
    if (!isSupabaseConfigured()) return [];
    const supabase = createClient();
    const { data } = await supabase
      .from("stats")
      .select("*")
      .order("sort_order", { ascending: true });
    return (data || []).map((d) => ({
      ...d,
      value: Number(d.value),
      suffix: d.suffix || "",
    }));
  };

  useEffect(() => {
    let active = true;
    if (!isSupabaseConfigured()) return;
    fetchStats().then((data) => {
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
        value: 10,
        suffix: "+",
        label: "NEW STATISTIC",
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

  const remove = async (item: StatItem) => {
    if (!item.id.startsWith("temp-") && isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.from("stats").delete().eq("id", item.id);
    }
    setItems(items.filter((i) => i.id !== item.id));
    await triggerRevalidate();
    toast("Statistik dihapus.");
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
          value: Number(it.value),
          suffix: it.suffix,
          label: it.label,
          sort_order: i + 1,
        };
        if (it.id.startsWith("temp-")) {
          const { error } = await supabase.from("stats").insert(payload);
          if (error) throw error;
        } else {
          const { error } = await supabase
            .from("stats")
            .update(payload)
            .eq("id", it.id);
          if (error) throw error;
        }
      }
      setItems(await fetchStats());
      await triggerRevalidate();
      toast("Semua statistik berhasil disimpan!");
    } catch (err) {
      console.error("Failed to save stats:", err);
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
          <h1 className="font-display-title text-4xl">STATS</h1>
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
      ) : items.length === 0 ? (
        <div className="rounded-[20px] bg-white p-8 text-center text-sm text-brand-muted border border-brand-ink/10">
          Belum ada statistik. Klik &ldquo;Tambah&rdquo; untuk membuat item pertama.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-[16px] bg-white p-5 border border-brand-ink/10 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
            >
              <div className="md:col-span-2">
                <label className="label-caps text-brand-ink/70 block mb-1">
                  Angka
                </label>
                <input
                  type="number"
                  step="any"
                  value={item.value}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx] = { ...item, value: Number(e.target.value) };
                    setItems(copy);
                  }}
                  className="w-full rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
                />
              </div>
              <div className="md:col-span-2">
                <label className="label-caps text-brand-ink/70 block mb-1">
                  Sufiks
                </label>
                <input
                  type="text"
                  value={item.suffix}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx] = { ...item, suffix: e.target.value };
                    setItems(copy);
                  }}
                  placeholder="+, %, K"
                  className="w-full rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
                />
              </div>
              <div className="md:col-span-6">
                <label className="label-caps text-brand-ink/70 block mb-1">
                  Label
                </label>
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx] = { ...item, label: e.target.value };
                    setItems(copy);
                  }}
                  className="w-full rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
                />
              </div>
              <div className="md:col-span-2 flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0}
                  className="rounded-lg border border-brand-ink/20 p-2 disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  disabled={idx === items.length - 1}
                  className="rounded-lg border border-brand-ink/20 p-2 disabled:opacity-30"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => remove(item)}
                  className="rounded-lg border border-red-200 p-2 text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
