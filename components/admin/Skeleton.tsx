import type { ReactNode } from "react";
import type { Field } from "@/lib/admin/resources";
import { LIST_COLS, LIST_ROW } from "./ListTable";
import { PAGE_SIZE } from "@/lib/admin/paging";

/** A shimmering placeholder sized by its className (height + width). */
export function Bone({ className = "" }: { className?: string }) {
  // Inline by default; pass "block" to stack bars (both classes at once would fight).
  const display = /(^|\s)block(\s|$)/.test(className) ? "" : "inline-block align-middle";
  return <span aria-hidden className={`skeleton ${display} ${className}`} />;
}

/** Marks a region as loading for assistive tech while bones are shown. */
function Busy({ children, as: Tag = "div", className }: { children: ReactNode; as?: "div" | "li" | "tbody"; className?: string }) {
  return (
    <Tag aria-busy="true" className={className}>
      <span className="sr-only">Loading…</span>
      {children}
    </Tag>
  );
}

const widths = ["w-[62%]", "w-[48%]", "w-[71%]", "w-[55%]", "w-[66%]", "w-[44%]"];

/** Rows for the bordered `<ul>` lists (messages, applications); `compact` matches the overview's enquiries. */
export function ListRowsSkeleton({ rows = PAGE_SIZE, compact = false }: { rows?: number; compact?: boolean }) {
  return (
    <>
      {Array.from({ length: rows }, (_, i) =>
        compact ? (
          <Busy as="li" key={i} className="flex items-center justify-between gap-4 p-4">
            <span className="min-w-0 flex-1 space-y-2">
              <Bone className="block h-4 w-40" />
              <Bone className={`block h-3 ${widths[i % widths.length]}`} />
            </span>
            <span className="flex shrink-0 items-center gap-3">
              <Bone className="h-3.5 w-20" />
              <Bone className="h-6 w-14 rounded-full" />
            </span>
          </Busy>
        ) : (
          <Busy as="li" key={i} className={`grid gap-2 p-5 md:items-center ${LIST_COLS} ${LIST_ROW}`}>
            <span className="space-y-2">
              <Bone className="block h-4 w-32" />
              <Bone className="block h-3 w-24" />
            </span>
            <Bone className={`h-3.5 ${widths[i % widths.length]}`} />
            <span className="flex items-center gap-3">
              <Bone className="h-3.5 w-20" />
              <Bone className="h-6 w-14 rounded-full" />
            </span>
          </Busy>
        ),
      )}
    </>
  );
}

/** Body rows for the resource tables; the real `<thead>` stays visible above. */
export function TableRowsSkeleton({ cols, rows = PAGE_SIZE }: { cols: number; rows?: number }) {
  return (
    <Busy as="tbody" className="divide-y divide-line">
      {Array.from({ length: rows }, (_, r) => (
        <tr key={r}>
          {Array.from({ length: cols }, (_, c) => (
            <td key={c} className="h-14 px-5 py-0">
              <Bone className={`h-4 ${c === 0 ? widths[r % widths.length] : "w-16"}`} />
            </td>
          ))}
        </tr>
      ))}
    </Busy>
  );
}

/** The resource form with its real labels and placeholder inputs. */
export function FieldsSkeleton({ fields }: { fields: Field[] }) {
  return (
    <Busy className="grid gap-x-8 gap-y-7 pb-28 md:grid-cols-2">
      {fields.map((f) => {
        const wide = f.wide || f.type === "markdown" || f.type === "images";
        const input =
          f.type === "markdown" ? "h-72 w-full rounded-2xl"
          : f.type === "images" || f.type === "image" ? "h-40 w-full rounded-2xl"
          : f.type === "boolean" ? "h-8 w-14 rounded-full"
          : f.type === "textarea" ? "h-28 w-full rounded-xl"
          : "h-12 w-full rounded-xl";
        return (
          <div key={f.name} className={wide ? "md:col-span-2" : ""}>
            <div className="mb-2 text-sm font-semibold">
              {f.label}
              {f.required && <span className="text-pink"> *</span>}
            </div>
            <Bone className={`block ${input}`} />
          </div>
        );
      })}
    </Busy>
  );
}

/** Message / application detail: body card on the left, facts on the right. */
export function DetailBodySkeleton({ facts }: { facts: string[] }) {
  return (
    <Busy className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
      <div className="space-y-3 rounded-2xl border border-line p-6 sm:p-8">
        {["w-full", "w-[92%]", "w-[96%]", "w-[70%]"].map((w) => (
          <Bone key={w} className={`block h-4 ${w}`} />
        ))}
      </div>
      <aside className="space-y-6">
        <Bone className="block h-12 w-full rounded-xl" />
        <dl className="divide-y divide-line rounded-2xl border border-line">
          {facts.map((k) => (
            <div key={k} className="flex items-center justify-between gap-4 px-5 py-3">
              <dt className="text-muted">{k}</dt>
              <dd><Bone className="h-4 w-28" /></dd>
            </div>
          ))}
        </dl>
      </aside>
    </Busy>
  );
}

/** Back link + title placeholder, for pages whose title comes from data. */
export function TitleSkeleton({ back, actions = 0 }: { back?: ReactNode; actions?: number }) {
  return (
    <>
      {back ?? <Bone className="h-4 w-20" />}
      <div className="mb-8 mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Bone className="h-11 w-72 rounded-xl sm:h-14" />
        {actions > 0 && (
          <div className="flex gap-2">
            {Array.from({ length: actions }, (_, i) => <Bone key={i} className="h-10 w-28 rounded-full" />)}
          </div>
        )}
      </div>
    </>
  );
}
