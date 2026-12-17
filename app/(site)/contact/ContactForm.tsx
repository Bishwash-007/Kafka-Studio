"use client";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BUDGET_OPTIONS, SERVICE_OPTIONS, TIMELINE_OPTIONS, enquirySchema, type EnquiryInput } from "@/lib/validation";
import { Chip, Field, Honeypot, inputCls } from "@/components/ui/form";
import { Button } from "@/components/ui/Button";
import { AMark } from "@/components/brand/glyph";
import { submitEnquiry } from "./actions";

export function ContactForm() {
  const [pending, start] = useTransition();
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const { register, handleSubmit, control, setError, formState: { errors } } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { services: [], name: "", email: "", company: "", body: "", website: "" },
  });

  const onSubmit = (data: EnquiryInput) =>
    start(async () => {
      setServerError(null);
      const res = await submitEnquiry(data);
      if (res.ok) return setDone(true);
      setServerError(res.error);
      Object.entries(res.fieldErrors ?? {}).forEach(([k, v]) => setError(k as keyof EnquiryInput, { message: v[0] }));
    });

  if (done) {
    return (
      <div className="flex min-h-[28rem] flex-col items-start justify-center gap-6" role="status">
        <AMark className="h-24 w-24 animate-[spin_6s_linear_infinite] text-pink" title="" />
        <h2 className="text-huge font-bold">Got it. <span className="em">Thank you.</span></h2>
        <p className="max-w-[44ch] text-lg text-muted">
          Your idea is with us. A real person will reply within two working days. We&rsquo;ve also sent a copy to your inbox.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-10">
      <Honeypot {...register("website")} />

      <Controller
        control={control}
        name="services"
        render={({ field }) => (
          <fieldset>
            <legend className="mb-4 text-sm font-semibold">What can we help with?</legend>
            <div className="flex flex-wrap gap-2">
              {SERVICE_OPTIONS.map((o) => {
                const on = field.value.includes(o);
                return (
                  <Chip key={o} active={on} onClick={() => field.onChange(on ? field.value.filter((v) => v !== o) : [...field.value, o])}>
                    {o}
                  </Chip>
                );
              })}
            </div>
            {errors.services && <p role="alert" className="mt-2 text-sm font-medium text-accent-text">{errors.services.message}</p>}
          </fieldset>
        )}
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Your name" error={errors.name?.message}>
          <input className={inputCls} autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input type="email" className={inputCls} autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
        </Field>
        <Field label="Company" hint="Optional" error={errors.company?.message}>
          <input className={inputCls} autoComplete="organization" {...register("company")} />
        </Field>
      </div>

      {(["budget", "timeline"] as const).map((name) => (
        <Controller
          key={name}
          control={control}
          name={name}
          render={({ field }) => (
            <fieldset>
              <legend className="mb-4 text-sm font-semibold">{name === "budget" ? "Rough budget" : "Timeline"}</legend>
              <div className="flex flex-wrap gap-2">
                {(name === "budget" ? BUDGET_OPTIONS : TIMELINE_OPTIONS).map((o) => (
                  <Chip key={o} active={field.value === o} onClick={() => field.onChange(o)}>
                    {o}
                  </Chip>
                ))}
              </div>
              {errors[name] && <p role="alert" className="mt-2 text-sm font-medium text-accent-text">{errors[name]?.message}</p>}
            </fieldset>
          )}
        />
      ))}

      <Field label="Tell us about it" error={errors.body?.message}>
        <textarea rows={6} className={`${inputCls} resize-y`} placeholder="What are you building, who is it for, and what does success look like?" aria-invalid={!!errors.body} {...register("body")} />
      </Field>

      {serverError && <p role="alert" className="rounded-2xl border border-pink px-5 py-4 font-medium">{serverError}</p>}

      <Button type="submit" disabled={pending}>{pending ? "Sending…" : "Send it over"}</Button>
    </form>
  );
}
