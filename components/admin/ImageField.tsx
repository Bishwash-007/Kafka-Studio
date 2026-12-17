"use client";
import { useState } from "react";
import { mediaUrl } from "@/lib/media";
import { uploadImage } from "./upload";

function Thumb({ k, onRemove }: { k: string; onRemove: () => void }) {
  return (
    <div className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
      {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of arbitrary uploads */}
      <img src={mediaUrl(k)!} alt="" className="h-full w-full object-cover" />
      <button type="button" onClick={onRemove} className="absolute right-2 top-2 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-paper opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100">
        Remove
      </button>
    </div>
  );
}

function Picker({ multiple, onFiles, busy }: { multiple?: boolean; onFiles: (f: File[]) => void; busy: boolean }) {
  const [drag, setDrag] = useState(false);
  return (
    <label
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); onFiles([...e.dataTransfer.files].filter((f) => f.type.startsWith("image/"))); }}
      className={`grid aspect-[4/3] cursor-pointer place-items-center rounded-xl border-2 border-dashed text-center text-sm transition-colors ${drag ? "border-pink bg-pink/10" : "border-line hover:border-pink"}`}
    >
      <span className="px-4">{busy ? "Uploading…" : <>Drop {multiple ? "images" : "an image"} or <strong className="underline decoration-pink decoration-2">browse</strong></>}</span>
      <input type="file" accept="image/*" multiple={multiple} className="sr-only" onChange={(e) => onFiles([...(e.target.files ?? [])])} />
    </label>
  );
}

export function ImageField({ value, onChange }: { value: string | null; onChange: (v: string | null) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  async function handle(files: File[]) {
    if (!files[0]) return;
    setBusy(true); setErr(null);
    const r = await uploadImage(files[0]);
    setBusy(false);
    if (r.ok) onChange(r.key); else setErr(r.error);
  }
  return (
    <div className="max-w-sm">
      {value ? <Thumb k={value} onRemove={() => onChange(null)} /> : <Picker onFiles={handle} busy={busy} />}
      {err && <p role="alert" className="mt-2 text-sm text-accent-text">{err}</p>}
    </div>
  );
}

export function ImagesField({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  async function handle(files: File[]) {
    setBusy(true); setErr(null);
    const keys: string[] = [];
    for (const f of files) {
      const r = await uploadImage(f);
      if (r.ok) keys.push(r.key); else setErr(r.error);
    }
    setBusy(false);
    onChange([...value, ...keys]);
  }
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {value.map((k, i) => <Thumb key={k} k={k} onRemove={() => onChange(value.filter((_, j) => j !== i))} />)}
        <Picker multiple onFiles={handle} busy={busy} />
      </div>
      {err && <p role="alert" className="mt-2 text-sm text-accent-text">{err}</p>}
    </div>
  );
}
