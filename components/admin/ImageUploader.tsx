"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Upload, Trash2, Loader2, Crop } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { compressToWebP } from "@/lib/image-compress";
import { getErrorMessage } from "@/lib/error-message";
import { useToast } from "@/components/ui/Toast";
import { ImageEditorModal } from "@/components/admin/ImageEditorModal";

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  accept?: string;
  helperText?: string;
  maxWidth?: number;
  isPdf?: boolean;
}

interface EditorSession {
  src: string;
  fileName: string;
  originalFile?: File;
  isObjectUrl: boolean;
}

export function ImageUploader({
  label,
  value,
  onChange,
  folder = "uploads",
  accept = "image/*",
  helperText,
  maxWidth = 1600,
  isPdf = false,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [editorSession, setEditorSession] = useState<EditorSession | null>(
    null
  );
  const { toast } = useToast();

  // Cleanup object URL when editor closes or component unmounts
  useEffect(() => {
    return () => {
      if (editorSession?.isObjectUrl) {
        URL.revokeObjectURL(editorSession.src);
      }
    };
  }, [editorSession]);

  const closeEditor = () => {
    if (editorSession?.isObjectUrl) {
      URL.revokeObjectURL(editorSession.src);
    }
    setEditorSession(null);
  };

  const uploadProcessedFile = async (fileToUpload: File, skipCompress = false) => {
    if (!isSupabaseConfigured()) {
      toast("Konfigurasi Supabase di .env.local untuk upload file.", "error");
      return;
    }

    setUploading(true);
    try {
      const processed =
        isPdf || skipCompress
          ? fileToUpload
          : await compressToWebP(fileToUpload, { maxWidth, quality: 0.84 });

      const supabase = createClient();
      const safeName = processed.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const filePath = `${folder}/${Date.now()}-${safeName}`;

      const { error } = await supabase.storage
        .from("media")
        .upload(filePath, processed, {
          cacheControl: "31536000",
          upsert: false,
          contentType: processed.type,
        });

      if (error) throw error;

      const { data } = supabase.storage.from("media").getPublicUrl(filePath);
      onChange(data.publicUrl);
      toast(
        isPdf
          ? "File PDF berhasil diunggah."
          : "Gambar berhasil disimpan & diunggah ke WebP."
      );
    } catch (err) {
      console.error("Failed to upload file:", err);
      toast(getErrorMessage(err, "Gagal mengunggah file."), "error");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!isSupabaseConfigured()) {
      toast("Konfigurasi Supabase di .env.local untuk upload file.", "error");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    // PDFs and SVGs upload directly without raster crop editor
    if (isPdf || file.type === "image/svg+xml") {
      await uploadProcessedFile(file, false);
      return;
    }

    // Open Photoshop-style crop/resize editor before uploading
    const objectUrl = URL.createObjectURL(file);
    setEditorSession({
      src: objectUrl,
      fileName: file.name,
      originalFile: file,
      isObjectUrl: true,
    });
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleEditExisting = () => {
    if (!value) return;
    const guessedName =
      value.split("/").pop()?.split("?")[0] || "edited-image.webp";
    setEditorSession({
      src: value,
      fileName: guessedName,
      isObjectUrl: false,
    });
  };

  const handleApplyEdit = async (editedFile: File) => {
    closeEditor();
    await uploadProcessedFile(editedFile, true);
  };

  const handleSkipEdit = async () => {
    const orig = editorSession?.originalFile;
    closeEditor();
    if (orig) {
      await uploadProcessedFile(orig, false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="label-caps text-brand-ink/80">{label}</label>

      {value && !isPdf && (
        <div className="relative h-44 w-full max-w-sm overflow-hidden rounded-[14px] border border-brand-ink/15 bg-brand-gray">
          <Image
            src={value}
            alt={label}
            fill
            sizes="384px"
            className="object-contain p-2"
          />
          <div className="absolute top-2 right-2 flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleEditExisting}
              disabled={uploading}
              aria-label="Edit & crop gambar"
              title="Edit, crop, resize & putar gambar"
              className="inline-flex items-center gap-1 rounded-full bg-brand-blue px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-paper shadow hover:bg-brand-blue-deep disabled:opacity-50"
            >
              <Crop className="h-3.5 w-3.5" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label="Hapus gambar"
              className="rounded-full bg-brand-ink p-1.5 text-brand-paper shadow hover:bg-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {value && isPdf && (
        <div className="flex items-center justify-between rounded-[12px] bg-brand-gray px-4 py-2.5 text-xs font-medium">
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-blue underline truncate max-w-xs"
          >
            {value}
          </a>
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-red-600 font-bold ml-3"
          >
            Hapus
          </button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... atau /placeholders/..."
          className="flex-1 rounded-[12px] border border-brand-ink/20 bg-white px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-blue focus:outline-none"
        />

        <input
          ref={inputRef}
          type="file"
          accept={isPdf ? "application/pdf" : accept}
          onChange={handleFile}
          className="hidden"
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-brand-blue px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-paper hover:bg-brand-blue-deep disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}
          <span>
            {uploading ? "Mengunggah..." : isPdf ? "Upload PDF" : "Upload & Edit"}
          </span>
        </button>
      </div>

      {helperText && <p className="text-xs text-brand-muted">{helperText}</p>}

      {editorSession && (
        <ImageEditorModal
          src={editorSession.src}
          fileName={editorSession.fileName}
          maxWidth={maxWidth}
          allowSkip={Boolean(editorSession.originalFile)}
          onCancel={closeEditor}
          onSkip={handleSkipEdit}
          onApply={handleApplyEdit}
        />
      )}
    </div>
  );
}
