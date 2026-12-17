import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { getResource } from "@/lib/admin/resources";
import { clientOptions } from "@/lib/admin/queries";
import { PageTitle } from "@/components/admin/PageTitle";
import { ResourceForm } from "@/components/admin/ResourceForm";

const defaults: Record<string, unknown> = { status: "draft", showLogo: true, open: true, sortOrder: 0, type: "Full-time", location: "Remote", accent: "#FF2E88" };

export default async function NewResource({ params }: PageProps<"/admin/[resource]/new">) {
  await requireAdmin();
  const res = getResource((await params).resource);
  if (!res) notFound();
  const initial = Object.fromEntries(res.fields.map((f) => [f.name, defaults[f.name] ?? (f.type === "images" || f.type === "list" ? [] : f.type === "boolean" ? false : null)]));
  const clients = res.fields.some((f) => f.type === "client") ? await clientOptions() : [];
  return (
    <>
      <Link href={`/admin/${res.key}`} className="text-sm font-semibold text-muted hover:text-fg">← {res.label}</Link>
      <PageTitle title={`New ${res.singular}`} />
      <ResourceForm resourceKey={res.key} id={null} fields={res.fields} initial={initial} clients={clients} publicHref={null} />
    </>
  );
}
