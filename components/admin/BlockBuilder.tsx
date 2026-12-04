"use client";

import React from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { ProjectBlock } from "@/lib/types";
import { ImageUploader } from "./ImageUploader";

interface BlockBuilderProps {
  blocks: ProjectBlock[];
  onChange: (blocks: ProjectBlock[]) => void;
}

const BLOCK_OPTIONS: { type: ProjectBlock["type"]; label: string }[] = [
  { type: "text", label: "Teks" },
  { type: "image_full", label: "Gambar Penuh" },
  { type: "image_grid_2", label: "Grid 2 Gambar" },
  { type: "image_grid_3", label: "Grid 3 Gambar" },
  { type: "video", label: "Video" },
  { type: "quote", label: "Kutipan" },
  { type: "code", label: "Code Snippet" },
];

export function BlockBuilder({ blocks, onChange }: BlockBuilderProps) {
  const addBlock = (type: ProjectBlock["type"]) => {
    const id = `blk-${crypto.randomUUID().slice(0, 8)}`;
    let next: ProjectBlock;
    switch (type) {
      case "text":
        next = { id, type: "text", heading: "", content: "" };
        break;
      case "image_full":
        next = { id, type: "image_full", url: "", caption: "", alt: "" };
        break;
      case "image_grid_2":
        next = {
          id,
          type: "image_grid_2",
          images: [
            { url: "", caption: "", alt: "" },
            { url: "", caption: "", alt: "" },
          ],
        };
        break;
      case "image_grid_3":
        next = {
          id,
          type: "image_grid_3",
          images: [
            { url: "", caption: "", alt: "" },
            { url: "", caption: "", alt: "" },
            { url: "", caption: "", alt: "" },
          ],
        };
        break;
      case "video":
        next = { id, type: "video", url: "", caption: "" };
        break;
      case "quote":
        next = { id, type: "quote", content: "", author: "" };
        break;
      case "code":
        next = { id, type: "code", language: "typescript", code: "" };
        break;
    }
    onChange([...blocks, next]);
  };

  const updateBlock = (index: number, updated: ProjectBlock) => {
    const copy = [...blocks];
    copy[index] = updated;
    onChange(copy);
  };

  const moveBlock = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= blocks.length) return;
    const copy = [...blocks];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy);
  };

  const removeBlock = (index: number) => {
    onChange(blocks.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {BLOCK_OPTIONS.map((opt) => (
          <button
            key={opt.type}
            type="button"
            onClick={() => addBlock(opt.type)}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-ink/25 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-ink hover:bg-brand-yellow transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{opt.label}</span>
          </button>
        ))}
      </div>

      {blocks.length === 0 && (
        <div className="rounded-[14px] border border-dashed border-brand-ink/25 p-6 text-center text-sm text-brand-muted">
          Belum ada blok konten. Klik tombol di atas untuk menambah teks, gambar, video, kutipan, atau kode.
        </div>
      )}

      {blocks.map((block, index) => (
        <div
          key={block.id}
          className="rounded-[16px] border border-brand-ink/15 bg-white p-4 sm:p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between border-b border-brand-ink/10 pb-2.5">
            <span className="label-caps text-brand-blue">
              #{index + 1} — {block.type.replace(/_/g, " ")}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => moveBlock(index, -1)}
                disabled={index === 0}
                aria-label="Naikkan blok"
                className="rounded-lg border border-brand-ink/15 p-1.5 disabled:opacity-30"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => moveBlock(index, 1)}
                disabled={index === blocks.length - 1}
                aria-label="Turunkan blok"
                className="rounded-lg border border-brand-ink/15 p-1.5 disabled:opacity-30"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => removeBlock(index)}
                aria-label="Hapus blok"
                className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {block.type === "text" && (
            <div className="flex flex-col gap-3">
              <input
                type="text"
                value={block.heading || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, heading: e.target.value })
                }
                placeholder="Subjudul (opsional)"
                className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
              />
              <textarea
                rows={4}
                value={block.content}
                onChange={(e) =>
                  updateBlock(index, { ...block, content: e.target.value })
                }
                placeholder="Isi paragraf..."
                className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
              />
            </div>
          )}

          {block.type === "image_full" && (
            <div className="flex flex-col gap-3">
              <ImageUploader
                label="Gambar Penuh"
                value={block.url}
                folder="projects"
                onChange={(url) => updateBlock(index, { ...block, url })}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={block.caption || ""}
                  onChange={(e) =>
                    updateBlock(index, { ...block, caption: e.target.value })
                  }
                  placeholder="Caption gambar"
                  className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
                />
                <input
                  type="text"
                  value={block.alt || ""}
                  onChange={(e) =>
                    updateBlock(index, { ...block, alt: e.target.value })
                  }
                  placeholder="Alt text (aksesibilitas)"
                  className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
                />
              </div>
            </div>
          )}

          {(block.type === "image_grid_2" || block.type === "image_grid_3") && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {block.images.map((img, imgIdx) => (
                <div
                  key={imgIdx}
                  className="rounded-[12px] bg-brand-gray p-3 flex flex-col gap-2"
                >
                  <ImageUploader
                    label={`Gambar ${imgIdx + 1}`}
                    value={img.url}
                    folder="projects"
                    onChange={(url) => {
                      const nextImgs = [...block.images];
                      nextImgs[imgIdx] = { ...nextImgs[imgIdx], url };
                      updateBlock(index, { ...block, images: nextImgs });
                    }}
                  />
                  <input
                    type="text"
                    value={img.caption || ""}
                    onChange={(e) => {
                      const nextImgs = [...block.images];
                      nextImgs[imgIdx] = {
                        ...nextImgs[imgIdx],
                        caption: e.target.value,
                      };
                      updateBlock(index, { ...block, images: nextImgs });
                    }}
                    placeholder="Caption"
                    className="rounded-[10px] border border-brand-ink/20 bg-white px-3 py-1.5 text-xs text-brand-ink"
                  />
                </div>
              ))}
            </div>
          )}

          {block.type === "video" && (
            <div className="flex flex-col gap-3">
              <input
                type="url"
                value={block.url}
                onChange={(e) =>
                  updateBlock(index, { ...block, url: e.target.value })
                }
                placeholder="URL Video MP4 atau embed YouTube/Vimeo"
                className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
              />
              <input
                type="text"
                value={block.caption || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, caption: e.target.value })
                }
                placeholder="Caption video"
                className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
              />
            </div>
          )}

          {block.type === "quote" && (
            <div className="flex flex-col gap-3">
              <textarea
                rows={3}
                value={block.content}
                onChange={(e) =>
                  updateBlock(index, { ...block, content: e.target.value })
                }
                placeholder="Isi kutipan..."
                className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
              />
              <input
                type="text"
                value={block.author || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, author: e.target.value })
                }
                placeholder="Sumber / Penulis kutipan"
                className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
              />
            </div>
          )}

          {block.type === "code" && (
            <div className="flex flex-col gap-3">
              <input
                type="text"
                value={block.language || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, language: e.target.value })
                }
                placeholder="Bahasa (misal: typescript, sql, bash)"
                className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm text-brand-ink"
              />
              <textarea
                rows={5}
                value={block.code}
                onChange={(e) =>
                  updateBlock(index, { ...block, code: e.target.value })
                }
                placeholder="Tempel cuplikan kode..."
                className="rounded-[10px] border border-brand-ink/20 px-3 py-2 text-sm font-mono text-brand-ink"
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
