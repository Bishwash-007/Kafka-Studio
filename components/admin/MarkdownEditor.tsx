"use client";
import { useRef, useState } from "react";
import { Markdown } from "@/components/content/Markdown";
import { uploadImage } from "./upload";

const tools: { label: string; title: string; wrap: [string, string] }[] = [
  { label: "H2", title: "Heading", wrap: ["\n## ", ""] },
  { label: "B", title: "Bold", wrap: ["**", "**"] },
  { label: "I", title: "Italic", wrap: ["_", "_"] },
  { label: "Link", title: "Link", wrap: ["[", "](https://)"] },
  { label: "• List", title: "Bullet list", wrap: ["\n- ", ""] },
  { label: "Quote", title: "Quote", wrap: ["\n> ", ""] },
];

export function MarkdownEditor({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [tab, setTab] = useState<"write" | "preview" | "split">("split");
  const [busy, setBusy] = useState(false);

  function insert([a, b]: [string, string], placeholder = "text") {
    const el = ref.current!;
    const { selectionStart: s, selectionEnd: e } = el;
    const sel = value.slice(s, e) || placeholder;
    const next = value.slice(0, s) + a + sel + b + value.slice(e);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(s + a.length, s + a.length + sel.length);
    });
  }

  async function addImage(file: File) {
    setBusy(true);
    const r = await uploadImage(file);
    setBusy(false);
    if (r.ok) insert([`![`, `](${r.url})`], file.name.replace(/\.[^.]+$/, ""));
    else alert(r.error);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <div className="flex flex-wrap items-center gap-1 border-b border-line bg-surface px-2 py-2">
        {tools.map((t) => (
          <button key={t.label} type="button" title={t.title} onClick={() => insert(t.wrap)} className="h-8 rounded-lg px-2.5 text-sm font-semibold hover:bg-bg">
            {t.label}
          </button>
        ))}
        <label className="h-8 cursor-pointer rounded-lg px-2.5 text-sm font-semibold leading-8 hover:bg-bg">
          {busy ? "Uploading…" : "Image"}
          <input type="file" accept="image/*" className="sr-only" onChange={(e) => e.target.files?.[0] && addImage(e.target.files[0])} />
        </label>
        <div className="ml-auto flex rounded-lg bg-bg p-0.5 text-sm">
          {(["write", "split", "preview"] as const).map((t) => (
            <button key={t} type="button" onClick={() => setTab(t)} className={`h-7 rounded-md px-3 font-semibold capitalize ${tab === t ? "bg-fg text-bg" : ""}`}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className={`grid ${tab === "split" ? "lg:grid-cols-2" : ""}`}>
        {tab !== "preview" && (
          <textarea
            ref={ref}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            spellCheck
            className="min-h-[28rem] w-full resize-y bg-transparent p-5 text-[0.95rem] leading-relaxed outline-none"
            placeholder="Write in Markdown…  ## Heading, **bold**, - lists, [links](https://…)"
          />
        )}
        {tab !== "write" && (
          <div className={`max-h-[40rem] overflow-y-auto p-5 ${tab === "split" ? "border-t border-line lg:border-l lg:border-t-0" : ""}`}>
            {value.trim() ? <Markdown className="!text-base">{value}</Markdown> : <p className="text-muted">Nothing to preview yet.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
