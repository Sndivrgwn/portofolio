"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Copy, Trash2 } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { useToast } from "@/components/ui/Toast";
import { ImageUploader } from "@/components/admin/ImageUploader";

interface MediaFile {
  name: string;
  path: string;
  url: string;
}

const FOLDERS = ["uploads", "profile", "services", "projects", "testimonials", "workstation", "seo"];

export default function AdminMediaPage() {
  const { toast } = useToast();
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(() => isSupabaseConfigured());
  const [newUrl, setNewUrl] = useState("");

  const fetchMedia = async (): Promise<MediaFile[]> => {
    if (!isSupabaseConfigured()) return [];
    const supabase = createClient();
    const collected: MediaFile[] = [];

    for (const folder of FOLDERS) {
      const { data } = await supabase.storage.from("media").list(folder, {
        limit: 100,
        sortBy: { column: "created_at", order: "desc" },
      });
      if (data) {
        for (const f of data) {
          if (!f.name || f.name.startsWith(".")) continue;
          const path = `${folder}/${f.name}`;
          const { data: pub } = supabase.storage
            .from("media")
            .getPublicUrl(path);
          collected.push({ name: f.name, path, url: pub.publicUrl });
        }
      }
    }
    return collected;
  };

  const reloadMedia = async () => {
    setLoading(true);
    try {
      const data = await fetchMedia();
      setFiles(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    if (!isSupabaseConfigured()) return;
    fetchMedia().then((data) => {
      if (!active) return;
      setFiles(data);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleCopy = async (url: string) => {
    await navigator.clipboard.writeText(url);
    toast("URL gambar disalin!");
  };

  const handleDelete = async (file: MediaFile) => {
    if (!window.confirm(`Hapus file "${file.name}" dari Storage?`)) return;
    const supabase = createClient();
    const { error } = await supabase.storage.from("media").remove([file.path]);
    if (error) {
      toast("Gagal menghapus file.", "error");
      return;
    }
    setFiles(files.filter((f) => f.path !== file.path));
    toast("File dihapus.");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="border-b border-brand-ink/15 pb-4">
        <span className="label-caps text-brand-blue">STORAGE</span>
        <h1 className="font-display-title text-4xl">MEDIA LIBRARY</h1>
      </div>

      <section className="rounded-[20px] bg-white p-6 border border-brand-ink/10">
        <ImageUploader
          label="Upload Media Baru (otomatis dikonversi ke WebP)"
          value={newUrl}
          folder="uploads"
          onChange={(url) => {
            setNewUrl(url);
            if (url) reloadMedia();
          }}
        />
      </section>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="aspect-square rounded-[16px] bg-brand-gray animate-pulse"
            />
          ))}
        </div>
      ) : files.length === 0 ? (
        <div className="rounded-[20px] bg-white p-10 text-center text-sm text-brand-muted border border-brand-ink/10">
          Belum ada file media di bucket Supabase Storage <code className="font-mono">media</code>.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {files.map((file) => (
            <div
              key={file.path}
              className="rounded-[16px] bg-white border border-brand-ink/10 overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full bg-brand-gray">
                <Image
                  src={file.url}
                  alt={file.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain p-2"
                />
              </div>
              <div className="p-3 flex items-center justify-between gap-2 border-t border-brand-ink/10">
                <span className="text-xs font-medium text-brand-ink truncate">
                  {file.name}
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(file.url)}
                    aria-label="Salin URL"
                    className="rounded-lg border border-brand-ink/15 p-1.5 hover:bg-brand-yellow"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(file)}
                    aria-label="Hapus file"
                    className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
