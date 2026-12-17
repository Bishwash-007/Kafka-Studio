"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { Field } from "@/lib/admin/resources";
import { saveResource } from "@/lib/admin/actions";
import { inputCls } from "@/components/ui/form";
import { MarkdownEditor } from "./MarkdownEditor";
import { ImageField, ImagesField } from "./ImageField";

type Values = Record<string, unknown>;

const slugify = (v: string) =>
  v.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

const small = "w-full rounded-xl border border-line bg-transparent px-4 py-3 outline-none transition-colors focus:border-pink";

export function ResourceForm({
  resourceKey,
  id,
  fields,
  initial,
  clients,
  publicHref,
}: {
  resourceKey: string;
  id: string | null;
  fields: Field[];
  initial: Values;
  clients: { id: string; name: string }[];
  publicHref: string | null;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Values>(initial);
  const [slugTouched, setSlugTouched] = useState(!!id);
  const [error, setError] = useState<{ msg: string; field?: string } | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, start] = useTransition();

  const set = (name: string, v: unknown) => {
    setSaved(false);
    setValues((prev) => {
      const next = { ...prev, [name]: v };
      const slugField = fields.find((f) => f.type === "slug" && f.from === name);
      if (slugField && !slugTouched) next[slugField.name] = slugify(String(v ?? ""));
      return next;
    });
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    start(async () => {
      setError(null);
      const res = await saveResource(resourceKey, id, values);
      if (!res.ok) return setError({ msg: res.error, field: res.field });
      setSaved(true);
      if (!id) router.replace(`/admin/${resourceKey}/${res.id}`);
      else router.refresh();
    });
  }

  function control(f: Field) {
    const v = values[f.name];
    const invalid = error?.field === f.name;
    switch (f.type) {
      case "textarea":
        return <textarea id={`f-${f.name}`} rows={4} className={`${small} resize-y`} value={String(v ?? "")} onChange={(e) => set(f.name, e.target.value)} aria-invalid={invalid} />;
      case "markdown":
        return <MarkdownEditor value={String(v ?? "")} onChange={(x) => set(f.name, x)} />;
      case "number":
        return <input id={`f-${f.name}`} type="number" className={small} value={v == null ? "" : String(v)} onChange={(e) => set(f.name, e.target.value)} />;
      case "boolean":
        return (
          <button type="button" id={`f-${f.name}`} role="switch" aria-checked={!!v} onClick={() => set(f.name, !v)} className={`relative h-8 w-14 rounded-full transition-colors ${v ? "bg-pink" : "bg-line"}`}>
            <span className={`absolute left-0 top-1 h-6 w-6 rounded-full bg-bg shadow transition-transform duration-300 ${v ? "translate-x-7" : "translate-x-1"}`} />
          </button>
        );
      case "list":
        return <input id={`f-${f.name}`} className={small} value={Array.isArray(v) ? v.join(", ") : String(v ?? "")} onChange={(e) => set(f.name, e.target.value.split(",").map((x) => x.trimStart()))} />;
      case "status":
        return (
          <div className="inline-flex rounded-xl border border-line p-1">
            {(["draft", "published"] as const).map((s) => (
              <button key={s} type="button" onClick={() => set(f.name, s)} className={`h-9 rounded-lg px-4 text-sm font-semibold capitalize ${v === s ? (s === "published" ? "bg-pink text-ink" : "bg-fg text-bg") : ""}`}>
                {s}
              </button>
            ))}
          </div>
        );
      case "client":
        return (
          <select id={`f-${f.name}`} className={small} value={String(v ?? "")} onChange={(e) => set(f.name, e.target.value || null)}>
            <option value="">No client</option>
            {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        );
      case "date":
        return <input id={`f-${f.name}`} type="date" className={small} value={v ? String(v).slice(0, 10) : ""} onChange={(e) => set(f.name, e.target.value || null)} />;
      case "color":
        return (
          <div className="flex items-center gap-3">
            {["#FF2E88", "#0A0A0A"].map((c) => (
              <button key={c} type="button" aria-label={c} onClick={() => set(f.name, c)} className={`h-10 w-10 rounded-full border-2 ${String(v).toUpperCase() === c ? "border-pink ring-2 ring-pink ring-offset-2 ring-offset-bg" : "border-line"}`} style={{ background: c }} />
            ))}
          </div>
        );
      case "image":
        return <ImageField value={(v as string) ?? null} onChange={(x) => set(f.name, x)} />;
      case "images":
        return <ImagesField value={(v as string[]) ?? []} onChange={(x) => set(f.name, x)} />;
      case "slug":
        return (
          <input
            id={`f-${f.name}`}
            className={small}
            value={String(v ?? "")}
            aria-invalid={invalid}
            onChange={(e) => { setSlugTouched(true); set(f.name, slugify(e.target.value)); }}
          />
        );
      default:
        return <input id={`f-${f.name}`} type={f.type === "url" ? "url" : "text"} className={f.wide ? inputCls : small} value={String(v ?? "")} onChange={(e) => set(f.name, e.target.value)} aria-invalid={invalid} />;
    }
  }

  return (
    <form onSubmit={submit} className="pb-28">
      <div className="grid gap-x-8 gap-y-7 md:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.wide || f.type === "markdown" || f.type === "images" ? "md:col-span-2" : ""}>
            <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
              <label htmlFor={`f-${f.name}`} className="font-semibold">{f.label}{f.required && <span className="text-pink"> *</span>}</label>
              {f.hint && <span className="text-muted">{f.hint}</span>}
            </div>
            {control(f)}
            {error?.field === f.name && <p role="alert" className="mt-2 text-sm font-medium text-accent-text">{error.msg}</p>}
          </div>
        ))}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/90 backdrop-blur-md lg:left-64">
        <div className="flex items-center justify-between gap-4 px-6 py-4 lg:px-10">
          <div className="text-sm" aria-live="polite">
            {error && !error.field ? <span className="font-medium text-accent-text">{error.msg}</span> : saved ? <span className="font-semibold">Saved ✓</span> : <span className="text-muted">{id ? "Editing" : "New"}</span>}
          </div>
          <div className="flex items-center gap-3">
            {publicHref && <Link href={publicHref} target="_blank" className="text-sm font-semibold underline decoration-pink decoration-2 underline-offset-4">View on site ↗</Link>}
            <button type="submit" disabled={pending} className="h-11 rounded-full bg-pink px-6 font-semibold text-ink transition-transform hover:scale-[1.03] disabled:opacity-60">
              {pending ? "Saving…" : "Save"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
