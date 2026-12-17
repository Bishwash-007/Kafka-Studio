import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { getResource } from "@/lib/admin/resources";
import { clientOptions, getRow } from "@/lib/admin/queries";
import { deleteResource } from "@/lib/admin/actions";
import { PageTitle } from "@/components/admin/PageTitle";
import { ResourceForm } from "@/components/admin/ResourceForm";
import { ConfirmButton } from "@/components/admin/ConfirmButton";

const UUID = /^[0-9a-f-]{36}$/i;

export default async function EditResource({ params }: PageProps<"/admin/[resource]/[id]">) {
  await requireAdmin();
  const { resource, id } = await params;
  const res = getResource(resource);
  if (!res || !UUID.test(id)) notFound();
  const row = await getRow(res, id);
  if (!row) notFound();
  const clients = res.fields.some((f) => f.type === "client") ? await clientOptions() : [];
  const initial = Object.fromEntries(res.fields.map((f) => [f.name, row[f.name] instanceof Date ? (row[f.name] as Date).toISOString() : row[f.name]]));
  const title = String(row[res.fields[0].name] ?? res.singular);
  const remove = deleteResource.bind(null, res.key, id);
  return (
    <>
      <Link href={`/admin/${res.key}`} className="text-sm font-semibold text-muted hover:text-fg">← {res.label}</Link>
      <PageTitle title={title} actions={<ConfirmButton action={remove} confirm={`Delete this ${res.singular}? This can't be undone.`} />} />
      <ResourceForm resourceKey={res.key} id={id} fields={res.fields} initial={initial} clients={clients} publicHref={res.publicPath?.(row) ?? null} />
    </>
  );
}
