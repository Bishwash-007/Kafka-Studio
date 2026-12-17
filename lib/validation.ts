import { z } from "zod";

export const SERVICE_OPTIONS = ["Website", "Mobile app", "Web app", "Internal system", "E-commerce", "Design only", "Not sure yet"] as const;
export const BUDGET_OPTIONS = ["Under $10k", "$10k – $25k", "$25k – $50k", "$50k – $100k", "$100k+", "Not sure yet"] as const;
export const TIMELINE_OPTIONS = ["ASAP", "1–3 months", "3–6 months", "Flexible"] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Tell us your name").max(120),
  email: z.email("That email doesn't look right").max(200),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  services: z.array(z.enum(SERVICE_OPTIONS)).min(1, "Pick at least one"),
  budget: z.enum(BUDGET_OPTIONS, { error: "Pick a budget range" }),
  timeline: z.enum(TIMELINE_OPTIONS, { error: "Pick a timeline" }),
  body: z.string().trim().min(20, "A couple of sentences helps us a lot (20+ characters)").max(5000),
  website: z.string().max(0).optional(), // honeypot
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

export const applicationSchema = z.object({
  jobSlug: z.string().min(1),
  name: z.string().trim().min(2, "Tell us your name").max(120),
  email: z.email("That email doesn't look right").max(200),
  links: z.string().trim().max(500).optional().or(z.literal("")),
  message: z.string().trim().min(20, "Tell us a little about you (20+ characters)").max(4000),
  resumeKey: z.string().startsWith("private/resumes/").optional().or(z.literal("")),
  website: z.string().max(0).optional(),
});
export type ApplicationInput = z.infer<typeof applicationSchema>;

export type ActionResult = { ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string[]> };
