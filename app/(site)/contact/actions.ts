"use server";
import { db, schema as s } from "@/lib/db";
import { enquirySchema, type ActionResult, type EnquiryInput } from "@/lib/validation";
import { sendEnquiryEmails } from "@/lib/email";
import { clientIp, tooMany } from "@/lib/rate-limit";

export async function submitEnquiry(input: EnquiryInput): Promise<ActionResult> {
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  const d = parsed.data;
  if (d.website) return { ok: true }; // bot: pretend success

  const ip = await clientIp();
  if (await tooMany(s.messages, ip)) {
    return { ok: false, error: "You've sent a few messages already. Please try again in a few minutes, or email us directly." };
  }

  const [row] = await db
    .insert(s.messages)
    .values({ name: d.name, email: d.email, company: d.company || null, services: d.services, budget: d.budget, timeline: d.timeline, body: d.body, ip })
    .returning({ id: s.messages.id });

  try {
    await sendEnquiryEmails({ id: row.id, ...d, company: d.company || null });
  } catch (e) {
    console.error("[contact] email failed", e);
  }
  return { ok: true };
}
