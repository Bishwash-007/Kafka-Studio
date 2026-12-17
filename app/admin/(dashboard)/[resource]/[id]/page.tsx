import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { getResource, type Resource } from "@/lib/admin/resources";
import { clientOptions, getRow } from "@/lib/admin/queries";
import { deleteResource } from "@/lib/admin/actions";
import { PageTitle } from "@/components/admin/PageTitle";
import { ResourceForm } from "@/components/admin/ResourceForm";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Bone, FieldsSkeleton, TitleSkeleton } from "@/components/admin/Skeleton";

const UUID = /^[0-9a-f-]{36}$/i;

function Back({ res }: { res: Resource }) {
  return <Link href={`/admin/${res.key}`} className="text-sm font-semibold text-muted hover:text-fg">← {res.label}</Link>;
}

async function Editor({ res, id }: { res: Resource; id: string }) {
  const needsClients = res.fields.some((f) => f.type === "client");
  const [, row, clients] = await Promise.all([requireAdmin(), getRow(res, id), needsClients ? clientOptions() : Promise.resolve([])]);
  if (!row) notFound();
  const initial = Object.fromEntries(res.fields.map((f) => [f.name, row[f.name] instanceof Date ? (row[f.name] as Date).toISOString() : row[f.name]]));
  const title = String(row[res.fields[0].name] ?? res.singular);
  const remove = deleteResource.bind(null, res.key, id);
  return (
    <>
      <Back res={res} />
      <PageTitle title={title} actions={<ConfirmButton action={remove} confirm={`Delete this ${res.singular}? This can't be undone.`} />} />
      <ResourceForm resourceKey={res.key} id={id} fields={res.fields} initial={initial} clients={clients} publicHref={res.publicPath?.(row) ?? null} />
    </>
  );
}

async function EditView({ params }: { params: PageProps<"/admin/[resource]/[id]">["params"] }) {
  const { resource, id } = await params;
  const res = getResource(resource);
  if (!res || !UUID.test(id)) notFound();
  return (
    <Suspense
      fallback={
        <>
          <TitleSkeleton back={<Back res={res} />} actions={1} />
          <FieldsSkeleton fields={res.fields} />
        </>
      }
    >
      <Editor res={res} id={id} />
    </Suspense>
  );
}

export default function EditResource({ params }: PageProps<"/admin/[resource]/[id]">) {
  return (
    <Suspense fallback={<><TitleSkeleton actions={1} /><Bone className="block h-96 w-full rounded-2xl" /></>}>
      <EditView params={params} />
    </Suspense>
  );
}
