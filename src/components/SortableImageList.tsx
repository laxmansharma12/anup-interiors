"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  GripVertical,
  Plus,
  UploadCloud,
  X,
} from "lucide-react";
import {
  filesToDraftItems,
  revokeDraftItem,
  urlsToDraftItems,
  type DraftImageItem,
} from "@/lib/adminUpload";
import { getOptimizedImageUrl } from "@/lib/imageUrl";

interface SortableImageListProps {
  label: string;
  items: DraftImageItem[];
  onChange: React.Dispatch<React.SetStateAction<DraftImageItem[]>>;
  helperText?: string;
  urlPlaceholder?: string;
  coverBadge?: boolean;
}

export default function SortableImageList({
  label,
  items,
  onChange,
  helperText = "Drag thumbnails to set the display order. #1 appears first.",
  urlPlaceholder = "Paste image URL (e.g. /modular-kitchen/50.jpg or https://...)",
  coverBadge = true,
}: SortableImageListProps) {
  const [urlInput, setUrlInput] = useState("");
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const handleSelectFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const next = filesToDraftItems(e.target.files);
    onChange((prev) => [...prev, ...next]);
    e.target.value = "";
  };

  const handleAddUrl = () => {
    const rawLines = urlInput
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    if (rawLines.length === 0) return;
    const next = urlsToDraftItems(rawLines);
    onChange((prev) => [...prev, ...next]);
    setUrlInput("");
  };

  const moveItem = (fromIdx: number, toIdx: number) => {
    if (
      fromIdx === toIdx ||
      fromIdx < 0 ||
      toIdx < 0 ||
      fromIdx >= items.length ||
      toIdx >= items.length
    ) {
      return;
    }
    onChange((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      return next;
    });
  };

  const removeItem = (idx: number) => {
    const target = items[idx];
    if (target) {
      revokeDraftItem(target);
    }
    onChange((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="block text-xs font-semibold text-navy/75">
          {label} ({items.length})
        </label>
        {items.length > 1 && (
          <span className="text-[11px] text-navy/55">{helperText}</span>
        )}
      </div>

      {/* File Drop/Select Area */}
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-navy/25 bg-ivory-warm p-4 text-center transition hover:border-gold">
        <UploadCloud className="h-5 w-5 text-gold" />
        <span className="mt-1 text-xs font-semibold text-navy">
          Click to add project photos (JPG, PNG, WebP)
        </span>
        <span className="mt-0.5 text-[11px] text-navy/55">
          You can select multiple photos or add more in batches
        </span>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleSelectFiles}
          className="hidden"
        />
      </label>

      {/* Optional URL Add Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAddUrl();
            }
          }}
          placeholder={urlPlaceholder}
          className="min-w-0 flex-1 rounded-xl border border-navy/15 bg-ivory-warm px-3 py-2 text-base text-navy outline-none focus:border-gold sm:text-xs"
        />
        <button
          type="button"
          onClick={handleAddUrl}
          className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-navy/15 bg-white px-3 py-2 text-xs font-semibold text-navy transition hover:border-gold hover:text-gold"
        >
          <Plus className="h-3.5 w-3.5" />
          Add URL
        </button>
      </div>

      {/* Ordered Drag-and-Drop Thumbnail Grid */}
      {items.length > 0 && (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
          {items.map((item, idx) => {
            const isDragging = dragIndex === idx;
            const isDropTarget = overIndex === idx && dragIndex !== idx;
            const imgSrc = item.isObjectUrl
              ? item.previewUrl
              : getOptimizedImageUrl(item.previewUrl, 400, 80);

            return (
              <div
                key={item.key}
                draggable
                onDragStart={(e) => {
                  setDragIndex(idx);
                  e.dataTransfer.effectAllowed = "move";
                  e.dataTransfer.setData("text/plain", String(idx));
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                  if (overIndex !== idx) setOverIndex(idx);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragIndex !== null && dragIndex !== idx) {
                    moveItem(dragIndex, idx);
                  }
                  setDragIndex(null);
                  setOverIndex(null);
                }}
                onDragEnd={() => {
                  setDragIndex(null);
                  setOverIndex(null);
                }}
                className={`group relative cursor-grab overflow-hidden rounded-2xl border bg-ivory-warm transition active:cursor-grabbing ${
                  isDragging
                    ? "scale-95 border-gold opacity-50"
                    : isDropTarget
                      ? "border-gold ring-2 ring-gold/40"
                      : "border-navy/15 hover:border-gold/60"
                }`}
              >
                <div className="relative aspect-[4/3] bg-navy-dark/10">
                  <img
                    src={imgSrc}
                    alt={`Image #${idx + 1}`}
                    draggable={false}
                    className="h-full w-full select-none object-cover"
                  />

                  {/* Order Badge */}
                  <span
                    className={`absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold shadow-sm ${
                      idx === 0 && coverBadge
                        ? "bg-gold text-white"
                        : "bg-navy/85 text-ivory"
                    }`}
                  >
                    <GripVertical className="h-3 w-3 opacity-80" />
                    {idx === 0 && coverBadge ? "#1 Cover" : `#${idx + 1}`}
                  </span>

                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    aria-label={`Remove image ${idx + 1}`}
                    className="absolute right-1.5 top-1.5 rounded-full bg-white/95 p-1 text-red-600 shadow-sm transition hover:bg-red-50"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Mobile & Accessibility Reorder Controls */}
                <div className="flex items-center justify-between border-t border-navy/10 bg-white px-2 py-1 text-[10px] font-medium text-navy/65">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, idx - 1)}
                    aria-label={`Move image ${idx + 1} left`}
                    className="inline-flex items-center gap-0.5 rounded px-1 py-0.5 transition hover:bg-ivory disabled:opacity-30"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    Earlier
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => moveItem(idx, idx + 1)}
                    aria-label={`Move image ${idx + 1} right`}
                    className="inline-flex items-center gap-0.5 rounded px-1 py-0.5 transition hover:bg-ivory disabled:opacity-30"
                  >
                    Later
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
