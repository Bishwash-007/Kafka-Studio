"use client";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { applicationSchema, type ApplicationInput } from "@/lib/validation";
import { Field, Honeypot, inputCls } from "@/components/ui/form";
import { Button } from "@/components/ui/Button";
import { getResumeUploadUrl, submitApplication } from "../actions";

export function ApplyForm({ jobSlug }: { jobSlug: string }) {
  const [pending, start] = useTransition();
  const [done, setDone] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const { register, handleSubmit, setError, formState: { errors } } = useForm<ApplicationInput>({
    resolver: zodResolver(applicationSchema),
    defaultValues: { jobSlug, name: "", email: "", links: "", message: "", resumeKey: "", website: "" },
  });

  const onSubmit = (data: ApplicationInput) =>
    start(async () => {
      setServerError(null);
      let resumeKey = "";
      if (file) {
        const up = await getResumeUploadUrl(file.size, file.type);
        if (!up.ok) return setServerError(up.error);
        const res = await fetch(up.url, { method: "PUT", body: file, headers: { "Content-Type": file.type } });
        if (!res.ok) return setServerError("Upload failed. Please try again.");
        resumeKey = up.key;
      }
      const res = await submitApplication({ ...data, resumeKey });
      if (res.ok) return setDone(true);
      setServerError(res.error);
      Object.entries(res.fieldErrors ?? {}).forEach(([k, v]) => setError(k as keyof ApplicationInput, { message: v[0] }));
    });

  if (done)
    return (
      <p role="status" className="mt-6 text-xl">
        Thank you. We read every application and will get back to you within a week. <span className="text-pink">✳</span>
      </p>
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative mt-8 space-y-5">
      <Honeypot {...register("website")} />
      <input type="hidden" {...register("jobSlug")} />
      <Field label="Name" error={errors.name?.message}>
        <input className={inputCls} autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
      </Field>
      <Field label="Email" error={errors.email?.message}>
        <input type="email" className={inputCls} autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
      </Field>
      <Field label="Portfolio / LinkedIn / GitHub" hint="Optional" error={errors.links?.message}>
        <input className={inputCls} placeholder="Links, comma separated" {...register("links")} />
      </Field>
      <Field label="Why this role?" error={errors.message?.message}>
        <textarea rows={5} className={`${inputCls} resize-y`} aria-invalid={!!errors.message} {...register("message")} />
      </Field>
      <Field label="CV" hint="PDF, max 5 MB · optional">
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="block w-full text-sm file:mr-4 file:h-11 file:rounded-full file:border-0 file:bg-fg file:px-5 file:font-semibold file:text-bg"
        />
      </Field>
      {serverError && <p role="alert" className="rounded-2xl border border-pink px-5 py-4 font-medium">{serverError}</p>}
      <Button type="submit" disabled={pending}>{pending ? "Sending…" : "Send application"}</Button>
    </form>
  );
}
