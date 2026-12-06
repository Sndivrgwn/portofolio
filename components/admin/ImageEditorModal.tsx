"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Crop,
  FlipHorizontal2,
  FlipVertical2,
  RotateCcw,
  RotateCw,
  SlidersHorizontal,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export interface ImageEditorModalProps {
  /** Object URL or remote image URL to edit */
  src: string;
  /** Original filename (used for output .webp name) */
  fileName: string;
  /** Default max output width in pixels */
  maxWidth?: number;
  /** Whether the user can skip editing and upload the original file as-is */
  allowSkip?: boolean;
  onCancel: () => void;
  onSkip?: () => void;
  onApply: (editedFile: File) => void;
}

type AspectPreset = {
  label: string;
  value: number | null; // width / height, null = free
};

const ASPECT_PRESETS: AspectPreset[] = [
  { label: "Bebas", value: null },
  { label: "1:1", value: 1 },
  { label: "4:5", value: 4 / 5 },
  { label: "4:3", value: 4 / 3 },
  { label: "16:9", value: 16 / 9 },
];

type DragHandle =
  | "move"
  | "nw"
  | "n"
  | "ne"
  | "e"
  | "se"
  | "s"
  | "sw"
  | "w";

interface CropRect {
  /** Normalized 0..1 relative to the displayed transformed image box */
  x: number;
  y: number;
  w: number;
  h: number;
}

const MIN_CROP_SIZE = 0.05;

function clamp(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}

/**
 * Renders the source image with rotation & flip applied onto an offscreen canvas,
 * so the interactive preview and final crop coordinates match 1:1.
 */
function buildTransformedCanvas(
  img: HTMLImageElement,
  rotationDeg: number,
  flipH: boolean,
  flipV: boolean
): HTMLCanvasElement {
  const rad = (rotationDeg * Math.PI) / 180;
  const sin = Math.abs(Math.sin(rad));
  const cos = Math.abs(Math.cos(rad));
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const outW = Math.max(1, Math.round(w * cos + h * sin));
  const outH = Math.max(1, Math.round(w * sin + h * cos));

  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, outW, outH);
  ctx.translate(outW / 2, outH / 2);
  ctx.rotate(rad);
  ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
  ctx.drawImage(img, -w / 2, -h / 2, w, h);
  return canvas;
}

export function ImageEditorModal({
  src,
  fileName,
  maxWidth = 1600,
  allowSkip = false,
  onCancel,
  onSkip,
  onApply,
}: ImageEditorModalProps) {
  const [loadedImage, setLoadedImage] = useState<{
    src: string;
    img: HTMLImageElement | null;
    error: string | null;
  }>({ src: "", img: null, error: null });
  const [processing, setProcessing] = useState(false);

  const imgEl = loadedImage.src === src ? loadedImage.img : null;
  const loadError = loadedImage.src === src ? loadedImage.error : null;

  // Transform state
  const [rotation, setRotation] = useState(0); // degrees, -180..180
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [zoom, setZoom] = useState(1); // 0.5..2.5 workspace zoom
  const [aspect, setAspect] = useState<number | null>(null);
  const [outputMaxWidth, setOutputMaxWidth] = useState(maxWidth);
  const [quality, setQuality] = useState(86);

  // Normalized crop rect (0..1) relative to transformed image dimensions
  const [crop, setCrop] = useState<CropRect>({ x: 0, y: 0, w: 1, h: 1 });

  // Preview canvas ref & container ref
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imageBoxRef = useRef<HTMLDivElement>(null);

  // Transformed natural dimensions (derived purely from image + rotation)
  const transformedSize = useMemo(() => {
    if (!imgEl) return { w: 1, h: 1 };
    const rad = (rotation * Math.PI) / 180;
    const sin = Math.abs(Math.sin(rad));
    const cos = Math.abs(Math.cos(rad));
    const w = imgEl.naturalWidth;
    const h = imgEl.naturalHeight;
    return {
      w: Math.max(1, Math.round(w * cos + h * sin)),
      h: Math.max(1, Math.round(w * sin + h * cos)),
    };
  }, [imgEl, rotation]);

  // Dragging ref
  const dragStateRef = useRef<{
    handle: DragHandle;
    startClientX: number;
    startClientY: number;
    startCrop: CropRect;
    boxWidth: number;
    boxHeight: number;
  } | null>(null);

  // Load image with CORS anonymous so remote Supabase images can be exported cleanly
  useEffect(() => {
    let cancelled = false;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      setLoadedImage({ src, img, error: null });
    };
    img.onerror = () => {
      if (cancelled) return;
      setLoadedImage({
        src,
        img: null,
        error:
          "Gagal memuat gambar ke editor. Pastikan URL gambar valid dan dapat diakses.",
      });
    };
    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src]);

  // Draw transformed preview whenever image or transform changes
  useEffect(() => {
    if (!imgEl) return;
    const transformed = buildTransformedCanvas(imgEl, rotation, flipH, flipV);

    const preview = previewCanvasRef.current;
    if (!preview) return;
    preview.width = transformed.width;
    preview.height = transformed.height;
    const ctx = preview.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, preview.width, preview.height);
    ctx.drawImage(transformed, 0, 0);
  }, [imgEl, rotation, flipH, flipV]);

  // Close on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onCancel]);

  // Compute displayed box size inside the stage (fit within 520px height / 760px width, then scale by zoom)
  const displayBox = useMemo(() => {
    const maxStageW = 680;
    const maxStageH = 440;
    const ratio = Math.min(
      maxStageW / transformedSize.w,
      maxStageH / transformedSize.h,
      1
    );
    const baseW = Math.max(120, Math.round(transformedSize.w * ratio));
    const baseH = Math.max(120, Math.round(transformedSize.h * ratio));
    return {
      w: Math.round(baseW * zoom),
      h: Math.round(baseH * zoom),
    };
  }, [transformedSize, zoom]);

  // Output pixel dimensions preview
  const outputDimensions = useMemo(() => {
    let outW = Math.max(1, Math.round(crop.w * transformedSize.w));
    let outH = Math.max(1, Math.round(crop.h * transformedSize.h));
    if (outW > outputMaxWidth) {
      const scale = outputMaxWidth / outW;
      outW = Math.round(outW * scale);
      outH = Math.max(1, Math.round(outH * scale));
    }
    return { w: outW, h: outH };
  }, [crop, transformedSize, outputMaxWidth]);

  // Apply aspect ratio preset immediately to current crop box
  const handleSelectAspect = useCallback(
    (nextAspect: number | null) => {
      setAspect(nextAspect);
      if (!nextAspect) return;

      const imgRatio = transformedSize.w / transformedSize.h;
      // Convert desired pixel aspect ratio to normalized ratio: (crop.w * W) / (crop.h * H) = nextAspect
      // => crop.w / crop.h = nextAspect / imgRatio
      const normRatio = nextAspect / imgRatio;

      setCrop((prev) => {
        const cx = prev.x + prev.w / 2;
        const cy = prev.y + prev.h / 2;
        let w = prev.w;
        let h = w / normRatio;

        if (h > 1) {
          h = 1;
          w = h * normRatio;
        }
        if (w > 1) {
          w = 1;
          h = w / normRatio;
        }

        const x = clamp(cx - w / 2, 0, 1 - w);
        const y = clamp(cy - h / 2, 0, 1 - h);
        return { x, y, w, h };
      });
    },
    [transformedSize]
  );

  // Pointer drag start on crop box or handles
  const startDrag = (handle: DragHandle, e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const box = imageBoxRef.current?.getBoundingClientRect();
    if (!box || box.width === 0 || box.height === 0) return;

    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragStateRef.current = {
      handle,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startCrop: { ...crop },
      boxWidth: box.width,
      boxHeight: box.height,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const drag = dragStateRef.current;
    if (!drag) return;

    const dx = (e.clientX - drag.startClientX) / drag.boxWidth;
    const dy = (e.clientY - drag.startClientY) / drag.boxHeight;
    const s = drag.startCrop;
    const handle = drag.handle;

    if (handle === "move") {
      setCrop({
        x: clamp(s.x + dx, 0, 1 - s.w),
        y: clamp(s.y + dy, 0, 1 - s.h),
        w: s.w,
        h: s.h,
      });
      return;
    }

    // Free or aspect-locked resizing
    let left = s.x;
    let right = s.x + s.w;
    let top = s.y;
    let bottom = s.y + s.h;

    if (handle.includes("w")) {
      left = clamp(s.x + dx, 0, right - MIN_CROP_SIZE);
    }
    if (handle.includes("e")) {
      right = clamp(s.x + s.w + dx, left + MIN_CROP_SIZE, 1);
    }
    if (handle.includes("n")) {
      top = clamp(s.y + dy, 0, bottom - MIN_CROP_SIZE);
    }
    if (handle.includes("s")) {
      bottom = clamp(s.y + s.h + dy, top + MIN_CROP_SIZE, 1);
    }

    let w = right - left;
    let h = bottom - top;

    if (aspect) {
      const imgRatio = transformedSize.w / transformedSize.h;
      const normRatio = aspect / imgRatio;

      const isHorizontalOnly = handle === "e" || handle === "w";
      const isVerticalOnly = handle === "n" || handle === "s";

      if (isVerticalOnly) {
        w = h * normRatio;
        const cx = s.x + s.w / 2;
        left = clamp(cx - w / 2, 0, 1 - w);
        if (w > 1) {
          w = 1;
          h = w / normRatio;
          left = 0;
        }
      } else if (isHorizontalOnly) {
        h = w / normRatio;
        const cy = s.y + s.h / 2;
        top = clamp(cy - h / 2, 0, 1 - h);
        if (h > 1) {
          h = 1;
          w = h * normRatio;
          top = 0;
        }
      } else {
        // Corner handle: derive height from width, keeping the opposite corner anchored
        h = w / normRatio;
        if (handle.includes("n")) {
          top = bottom - h;
          if (top < 0) {
            top = 0;
            h = bottom;
            w = h * normRatio;
            if (handle.includes("w")) left = right - w;
          }
        } else {
          if (top + h > 1) {
            h = 1 - top;
            w = h * normRatio;
            if (handle.includes("w")) left = right - w;
          }
        }
      }

      w = clamp(w, MIN_CROP_SIZE, 1);
      h = clamp(h, MIN_CROP_SIZE, 1);
      left = clamp(left, 0, 1 - w);
      top = clamp(top, 0, 1 - h);
    }

    setCrop({ x: left, y: top, w, h });
  };

  const endDrag = (e: React.PointerEvent) => {
    if (dragStateRef.current) {
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
      dragStateRef.current = null;
    }
  };

  const handleReset = () => {
    setRotation(0);
    setFlipH(false);
    setFlipV(false);
    setZoom(1);
    setAspect(null);
    setCrop({ x: 0, y: 0, w: 1, h: 1 });
    setOutputMaxWidth(maxWidth);
    setQuality(86);
  };

  const handleApply = async () => {
    if (!imgEl) return;
    setProcessing(true);
    try {
      const transformed = buildTransformedCanvas(imgEl, rotation, flipH, flipV);
      const sx = Math.round(crop.x * transformed.width);
      const sy = Math.round(crop.y * transformed.height);
      const sw = Math.max(1, Math.round(crop.w * transformed.width));
      const sh = Math.max(1, Math.round(crop.h * transformed.height));

      let outW = sw;
      let outH = sh;
      if (outW > outputMaxWidth) {
        const scale = outputMaxWidth / outW;
        outW = Math.round(outW * scale);
        outH = Math.max(1, Math.round(outH * scale));
      }

      const outCanvas = document.createElement("canvas");
      outCanvas.width = outW;
      outCanvas.height = outH;
      const ctx = outCanvas.getContext("2d");
      if (!ctx) throw new Error("Gagal menginisialisasi canvas.");

      ctx.clearRect(0, 0, outW, outH);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(transformed, sx, sy, sw, sh, 0, 0, outW, outH);

      const blob: Blob | null = await new Promise((resolve) =>
        outCanvas.toBlob((b) => resolve(b), "image/webp", quality / 100)
      );
      if (!blob) throw new Error("Gagal mengekspor gambar ke WebP.");

      const baseName = fileName.replace(/\.[^/.]+$/, "") || "edited-image";
      const editedFile = new File([blob], `${baseName}.webp`, {
        type: "image/webp",
        lastModified: Date.now(),
      });
      onApply(editedFile);
    } catch (err) {
      setLoadedImage((prev) => ({
        ...prev,
        src,
        error: err instanceof Error ? err.message : "Gagal memproses gambar.",
      }));
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Editor Gambar"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
    >
      <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-[22px] border border-white/15 bg-[#121318] text-white shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue text-white shrink-0">
              <Crop className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold uppercase tracking-wider truncate">
                Image Studio — Crop &amp; Resize
              </h2>
              <p className="text-[11px] text-white/60 truncate">
                Tarik sudut/sisi kotak untuk crop, geser bagian dalam untuk
                memindahkan posisi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-[11px] font-mono text-brand-yellow">
              {outputDimensions.w} × {outputDimensions.h} px
            </span>
            <button
              type="button"
              onClick={onCancel}
              aria-label="Tutup editor"
              className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Main Workspace + Controls */}
        <div className="flex flex-1 flex-col lg:flex-row min-h-0 overflow-hidden">
          {/* Canvas Stage */}
          <div
            ref={stageRef}
            onWheel={(e) => {
              if (e.ctrlKey || e.metaKey) {
                e.preventDefault();
                setZoom((z) =>
                  clamp(Number((z - e.deltaY * 0.002).toFixed(2)), 0.5, 2.5)
                );
              }
            }}
            className="relative flex-1 overflow-auto bg-[#0b0c10] flex items-center justify-center p-6 min-h-[300px] sm:min-h-[400px] select-none"
          >
            {loadError ? (
              <div className="max-w-sm rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-center text-sm text-red-200">
                {loadError}
              </div>
            ) : !imgEl ? (
              <div className="text-xs uppercase tracking-widest text-white/50 animate-pulse">
                Memuat gambar...
              </div>
            ) : (
              <div
                ref={imageBoxRef}
                style={{
                  width: `${displayBox.w}px`,
                  height: `${displayBox.h}px`,
                  backgroundImage:
                    "repeating-conic-gradient(#262934 0% 25%, #1a1c24 0% 50%)",
                  backgroundSize: "16px 16px",
                }}
                className="relative shrink-0 shadow-2xl ring-1 ring-white/15"
              >
                <canvas
                  ref={previewCanvasRef}
                  className="block h-full w-full pointer-events-none"
                />

                {/* Darkened Outside Mask (4 regions around crop rect) */}
                <div
                  className="pointer-events-none absolute left-0 right-0 top-0 bg-black/60"
                  style={{ height: `${crop.y * 100}%` }}
                />
                <div
                  className="pointer-events-none absolute left-0 right-0 bottom-0 bg-black/60"
                  style={{ height: `${(1 - crop.y - crop.h) * 100}%` }}
                />
                <div
                  className="pointer-events-none absolute left-0 bg-black/60"
                  style={{
                    top: `${crop.y * 100}%`,
                    height: `${crop.h * 100}%`,
                    width: `${crop.x * 100}%`,
                  }}
                />
                <div
                  className="pointer-events-none absolute right-0 bg-black/60"
                  style={{
                    top: `${crop.y * 100}%`,
                    height: `${crop.h * 100}%`,
                    width: `${(1 - crop.x - crop.w) * 100}%`,
                  }}
                />

                {/* Interactive Crop Box */}
                <div
                  onPointerDown={(e) => startDrag("move", e)}
                  onPointerMove={onPointerMove}
                  onPointerUp={endDrag}
                  onPointerCancel={endDrag}
                  style={{
                    left: `${crop.x * 100}%`,
                    top: `${crop.y * 100}%`,
                    width: `${crop.w * 100}%`,
                    height: `${crop.h * 100}%`,
                    touchAction: "none",
                  }}
                  className="absolute cursor-move border-2 border-brand-yellow shadow-[0_0_0_1px_rgba(0,0,0,0.6)]"
                >
                  {/* Rule of Thirds Grid */}
                  <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
                    <div className="border-r border-b border-white/30" />
                    <div className="border-r border-b border-white/30" />
                    <div className="border-b border-white/30" />
                    <div className="border-r border-b border-white/30" />
                    <div className="border-r border-b border-white/30" />
                    <div className="border-b border-white/30" />
                    <div className="border-r border-white/30" />
                    <div className="border-r border-white/30" />
                    <div />
                  </div>

                  {/* 4 Corner Handles */}
                  {(
                    [
                      { id: "nw", cls: "-top-2 -left-2 cursor-nwse-resize" },
                      { id: "ne", cls: "-top-2 -right-2 cursor-nesw-resize" },
                      { id: "sw", cls: "-bottom-2 -left-2 cursor-nesw-resize" },
                      { id: "se", cls: "-bottom-2 -right-2 cursor-nwse-resize" },
                    ] as const
                  ).map((h) => (
                    <div
                      key={h.id}
                      onPointerDown={(e) => startDrag(h.id, e)}
                      onPointerMove={onPointerMove}
                      onPointerUp={endDrag}
                      onPointerCancel={endDrag}
                      style={{ touchAction: "none" }}
                      className={`absolute h-4 w-4 rounded-sm border-2 border-brand-ink bg-brand-yellow shadow ${h.cls}`}
                    />
                  ))}

                  {/* 4 Edge Handles */}
                  {(
                    [
                      {
                        id: "n",
                        cls: "-top-1.5 left-1/2 -translate-x-1/2 h-3 w-8 cursor-ns-resize",
                      },
                      {
                        id: "s",
                        cls: "-bottom-1.5 left-1/2 -translate-x-1/2 h-3 w-8 cursor-ns-resize",
                      },
                      {
                        id: "w",
                        cls: "-left-1.5 top-1/2 -translate-y-1/2 w-3 h-8 cursor-ew-resize",
                      },
                      {
                        id: "e",
                        cls: "-right-1.5 top-1/2 -translate-y-1/2 w-3 h-8 cursor-ew-resize",
                      },
                    ] as const
                  ).map((h) => (
                    <div
                      key={h.id}
                      onPointerDown={(e) => startDrag(h.id, e)}
                      onPointerMove={onPointerMove}
                      onPointerUp={endDrag}
                      onPointerCancel={endDrag}
                      style={{ touchAction: "none" }}
                      className={`absolute rounded-full border border-brand-ink bg-white shadow ${h.cls}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar Controls */}
          <div className="w-full lg:w-72 shrink-0 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#171921] p-4 flex flex-col gap-4 overflow-y-auto">
            {/* Aspect Ratio */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-white/60 block mb-2">
                Rasio Crop
              </span>
              <div className="grid grid-cols-5 lg:grid-cols-3 gap-1.5">
                {ASPECT_PRESETS.map((preset) => {
                  const active = aspect === preset.value;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handleSelectAspect(preset.value)}
                      className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? "bg-brand-yellow text-brand-ink"
                          : "bg-white/5 text-white/80 hover:bg-white/15"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Zoom */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                  Zoom Kanvas
                </span>
                <span className="text-xs font-mono text-white/80">
                  {Math.round(zoom * 100)}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => clamp(Number((z - 0.15).toFixed(2)), 0.5, 2.5))}
                  aria-label="Zoom out"
                  className="rounded-lg bg-white/10 p-1.5 hover:bg-white/20"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <input
                  type="range"
                  min={50}
                  max={250}
                  step={5}
                  value={Math.round(zoom * 100)}
                  onChange={(e) => setZoom(Number(e.target.value) / 100)}
                  className="flex-1 accent-brand-yellow"
                />
                <button
                  type="button"
                  onClick={() => setZoom((z) => clamp(Number((z + 0.15).toFixed(2)), 0.5, 2.5))}
                  aria-label="Zoom in"
                  className="rounded-lg bg-white/10 p-1.5 hover:bg-white/20"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Rotate & Flip */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                  Putar &amp; Balik
                </span>
                <span className="text-xs font-mono text-white/80">
                  {rotation}°
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 mb-2">
                <button
                  type="button"
                  onClick={() => setRotation((r) => ((r - 90 + 540) % 360) - 180)}
                  title="Putar kiri 90°"
                  className="flex items-center justify-center rounded-lg bg-white/10 py-2 hover:bg-white/20"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setRotation((r) => ((r + 90 + 540) % 360) - 180)}
                  title="Putar kanan 90°"
                  className="flex items-center justify-center rounded-lg bg-white/10 py-2 hover:bg-white/20"
                >
                  <RotateCw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setFlipH((f) => !f)}
                  title="Balik horizontal"
                  className={`flex items-center justify-center rounded-lg py-2 ${
                    flipH
                      ? "bg-brand-yellow text-brand-ink"
                      : "bg-white/10 hover:bg-white/20"
                  }`}
                >
                  <FlipHorizontal2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setFlipV((f) => !f)}
                  title="Balik vertikal"
                  className={`flex items-center justify-center rounded-lg py-2 ${
                    flipV
                      ? "bg-brand-yellow text-brand-ink"
                      : "bg-white/10 hover:bg-white/20"
                  }`}
                >
                  <FlipVertical2 className="h-4 w-4" />
                </button>
              </div>
              <input
                type="range"
                min={-180}
                max={180}
                step={1}
                value={rotation}
                onChange={(e) => setRotation(Number(e.target.value))}
                className="w-full accent-brand-yellow"
              />
            </div>

            {/* Output Max Width & Quality */}
            <div className="border-t border-white/10 pt-3 flex flex-col gap-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/60">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Output WebP</span>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-white/70">Lebar Maks</span>
                  <span className="font-mono text-white/90">
                    {outputMaxWidth}px
                  </span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={2400}
                  step={50}
                  value={outputMaxWidth}
                  onChange={(e) => setOutputMaxWidth(Number(e.target.value))}
                  className="w-full accent-brand-yellow"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-white/70">Kualitas</span>
                  <span className="font-mono text-white/90">{quality}%</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  step={2}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-brand-yellow"
                />
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="w-full rounded-lg border border-white/15 py-1.5 text-xs font-semibold text-white/80 hover:bg-white/10"
              >
                Reset Semua
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#121318] px-5 py-3.5">
          <span className="text-xs font-mono text-white/60 sm:hidden">
            Output: {outputDimensions.w} × {outputDimensions.h} px
          </span>
          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={onCancel}
              disabled={processing}
              className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white/80 hover:bg-white/10 disabled:opacity-50"
            >
              Batal
            </button>
            {allowSkip && onSkip && (
              <button
                type="button"
                onClick={onSkip}
                disabled={processing}
                className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/15 disabled:opacity-50"
              >
                Upload Asli
              </button>
            )}
            <button
              type="button"
              onClick={handleApply}
              disabled={processing || !imgEl}
              className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2 text-xs font-bold uppercase tracking-wider text-brand-ink hover:brightness-95 disabled:opacity-50"
            >
              <Check className="h-4 w-4" />
              <span>{processing ? "Memproses..." : "Terapkan & Upload"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
