"use client";

import { useId, useRef, useState, type DragEvent } from "react";
import { ChevronLeftIcon, ChevronRightIcon, DragHandleIcon, TrashIcon, UploadIcon } from "@/components/icons";
import { IconButton } from "./button";
import { cn } from "./cn";

/** A photo in the list. `file` is set for photos picked in this session; `url` is a preview (object URL) or a stored image URL. */
export type UploadItem = { id: string; url: string; file?: File };

export type ImageUploaderLabels = {
  /** Add tile text, e.g. "Fotoğraf ekle". */
  add: string;
  /** Under the add text, e.g. "Sürükleyip bırakın ya da dokunun". */
  addHint: string;
  /** Badge on the first photo, e.g. "Kapak". */
  cover: string;
  remove: string;
  moveEarlier: string;
  moveLater: string;
  /** Screen-reader name per photo, e.g. (i, n) => `Fotoğraf ${i} / ${n}`. */
  item: (position: number, total: number) => string;
  /** Spoken after a move, e.g. (i, n) => `${i}. sıraya taşındı` */
  moved: (position: number, total: number) => string;
};

export type ImageUploaderProps = {
  value: UploadItem[];
  onChange: (items: UploadItem[]) => void;
  labels: ImageUploaderLabels;
  /** MIME filter for picked/dropped files. Default "image/*". */
  accept?: string;
  max?: number;
  /** Text label for the group, shown above the grid. */
  label?: string;
  hint?: string;
  error?: string;
  className?: string;
};

const accepts = (file: File, accept: string) =>
  accept.split(",").some((a) => {
    const t = a.trim();
    return t.endsWith("/*") ? file.type.startsWith(t.slice(0, -1)) : file.type === t || file.name.toLowerCase().endsWith(t);
  });

/**
 * Pick or drop photos, see thumbnails, reorder by dragging (or with the visible ‹ › buttons), and remove.
 * Controlled; it does no uploading. The first photo is the cover. Get files with items.filter(i => i.file).
 */
export function ImageUploader({ value, onChange, labels, accept = "image/*", max = 12, label, hint, error, className }: ImageUploaderProps) {
  const id = useId();
  const picker = useRef<HTMLInputElement>(null);
  const addButton = useRef<HTMLButtonElement>(null);
  const dragging = useRef<number | null>(null);
  const [dropping, setDropping] = useState(false);
  const [announce, setAnnounce] = useState("");

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const room = max - value.length;
    const picked = [...files].filter((f) => accepts(f, accept)).slice(0, room);
    if (!picked.length) return;
    onChange([...value, ...picked.map((file) => ({ id: crypto.randomUUID(), url: URL.createObjectURL(file), file }))]);
  };

  const move = (from: number, to: number) => {
    if (to < 0 || to >= value.length || from === to) return;
    const next = [...value];
    next.splice(to, 0, next.splice(from, 1)[0]);
    onChange(next);
    setAnnounce(labels.moved(to + 1, value.length));
  };

  const remove = (index: number) => {
    const item = value[index];
    if (item.file) URL.revokeObjectURL(item.url);
    onChange(value.filter((_, i) => i !== index));
    requestAnimationFrame(() => addButton.current?.focus());
  };

  const isFileDrag = (e: DragEvent) => e.dataTransfer.types.includes("Files");

  return (
    <div
      role="group"
      aria-labelledby={label ? `${id}-label` : undefined}
      aria-describedby={cn(hint ? `${id}-hint` : "", error ? `${id}-error` : "") || undefined}
      className={cn("grid gap-2", className)}
      onDragOver={(e) => {
        if (!isFileDrag(e)) return;
        e.preventDefault();
        setDropping(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setDropping(false);
      }}
      onDrop={(e) => {
        if (!isFileDrag(e)) return;
        e.preventDefault();
        setDropping(false);
        addFiles(e.dataTransfer.files);
      }}
    >
      {label ? <span id={`${id}-label`} className="text-sm font-bold text-ink">{label}</span> : null}
      {hint ? <p id={`${id}-hint`} className="text-sm text-muted">{hint}</p> : null}
      <ol className="grid grid-cols-[repeat(auto-fill,minmax(min(9rem,100%),1fr))] gap-3">
        {value.map((item, i) => (
          <li
            key={item.id}
            draggable
            aria-label={labels.item(i + 1, value.length)}
            onDragStart={(e) => {
              dragging.current = i;
              e.dataTransfer.effectAllowed = "move";
            }}
            onDragOver={(e) => {
              if (dragging.current === null) return;
              e.preventDefault();
              if (dragging.current !== i) {
                move(dragging.current, i);
                dragging.current = i;
              }
            }}
            onDragEnd={() => (dragging.current = null)}
            className="group grid overflow-hidden rounded-lg border-[1.5px] border-line bg-surface shadow-sm"
          >
            <div className="relative aspect-square cursor-grab bg-sunken active:cursor-grabbing">
              {/* eslint-disable-next-line @next/next/no-img-element -- local object URLs, next/image can't optimise them */}
              <img src={item.url} alt="" draggable={false} className="size-full object-cover" />
              <span aria-hidden className="absolute end-2 top-2 grid size-8 place-items-center rounded-full bg-surface/90 text-ink shadow-sm">
                <DragHandleIcon size={18} />
              </span>
              {i === 0 ? (
                <span className="absolute start-2 top-2 rounded-full bg-brand px-2.5 py-0.5 text-xs font-bold text-white">{labels.cover}</span>
              ) : null}
            </div>
            <div className="flex items-center justify-between gap-1 p-1">
              <span className="flex">
                <IconButton size="sm" aria-label={labels.moveEarlier} aria-disabled={i === 0} onClick={() => move(i, i - 1)}>
                  <ChevronLeftIcon />
                </IconButton>
                <IconButton size="sm" aria-label={labels.moveLater} aria-disabled={i === value.length - 1} onClick={() => move(i, i + 1)}>
                  <ChevronRightIcon />
                </IconButton>
              </span>
              <IconButton size="sm" aria-label={labels.remove} onClick={() => remove(i)} className="text-danger! hover:bg-danger-soft">
                <TrashIcon />
              </IconButton>
            </div>
          </li>
        ))}
        {value.length < max ? (
          <li>
            <button
              ref={addButton}
              type="button"
              onClick={() => picker.current?.click()}
              className={cn(
                "grid size-full min-h-40 place-content-center justify-items-center gap-2 rounded-lg border-2 border-dashed p-4 text-center transition-colors",
                dropping ? "border-brand bg-brand-soft" : "border-line-strong bg-surface hover:border-brand",
              )}
            >
              <span className="grid size-12 place-items-center rounded-full bg-brand-soft text-brand">
                <UploadIcon />
              </span>
              <span className="font-bold text-ink">{labels.add}</span>
              <span className="text-sm text-muted">{labels.addHint}</span>
            </button>
          </li>
        ) : null}
      </ol>
      <input
        ref={picker}
        type="file"
        accept={accept}
        multiple
        tabIndex={-1}
        aria-hidden
        className="sr-only"
        onChange={(e) => {
          addFiles(e.target.files);
          e.target.value = "";
        }}
      />
      {error ? <p id={`${id}-error`} className="text-sm font-semibold text-danger">{error}</p> : null}
      <p aria-live="polite" className="sr-only">{announce}</p>
    </div>
  );
}
