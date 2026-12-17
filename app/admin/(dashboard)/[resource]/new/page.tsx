import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { getResource, resourceKeys, type Resource } from "@/lib/admin/resources";
import { clientOptions } from "@/lib/admin/queries";
import { PageTitle } from "@/components/admin/PageTitle";
import { ResourceForm } from "@/components/admin/ResourceForm";
import { Bone, FieldsSkeleton } from "@/components/admin/Skeleton";

// Prerender the heading and field labels for every resource.
export function generateStaticParams() {
  return resourceKeys.map((resource) => ({ resource }));
}

const defaults: Record<string, unknown> = { status: "draft", showLogo: true, open: true, sortOrder: 0, type: "Full-time", location: "Remote", accent: "#FF2E88" };

async function Form({ res }: { res: Resource }) {
  const needsClients = res.fields.some((f) => f.type === "client");
  const [, clients] = await Promise.all([requireAdmin(), needsClients ? clientOptions() : Promise.resolve([])]);
  const initial = Object.fromEntries(res.fields.map((f) => [f.name, defaults[f.name] ?? (f.type === "images" || f.type === "list" ? [] : f.type === "boolean" ? false : null)]));
  return <ResourceForm resourceKey={res.key} id={null} fields={res.fields} initial={initial} clients={clients} publicHref={null} />;
}

async function NewView({ params }: { params: PageProps<"/admin/[resource]/new">["params"] }) {
  const res = getResource((await params).resource);
  if (!res) notFound();
  return (
    <>
      <Link href={`/admin/${res.key}`} className="text-sm font-semibold text-muted hover:text-fg">← {res.label}</Link>
      <PageTitle title={`New ${res.singular}`} />
      <Suspense fallback={<FieldsSkeleton fields={res.fields} />}>
        <Form res={res} />
      </Suspense>
    </>
  );
}

export default function NewResource({ params }: PageProps<"/admin/[resource]/new">) {
  return (
    <Suspense fallback={<><Bone className="h-4 w-20" /><Bone className="mb-8 mt-2 block h-12 w-64 rounded-xl" /></>}>
      <NewView params={params} />
    </Suspense>
  );
}
