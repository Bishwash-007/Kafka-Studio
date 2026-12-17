import "server-only";
import { Resend } from "resend";
import {
  NewEnquiryEmail, EnquiryAutoReplyEmail, NewApplicationEmail, type EnquiryData,
} from "./templates";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const from = process.env.RESEND_FROM ?? "Kafka Studio <onboarding@resend.dev>";
const to = process.env.CONTACT_TO_EMAIL;
const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

async function send(args: Parameters<Resend["emails"]["send"]>[0]) {
  if (!resend) {
    console.warn("[email] RESEND_API_KEY not set — skipping email:", args.subject);
    return;
  }
  const { error } = await resend.emails.send(args);
  if (error) console.error("[email] send failed:", error.message);
}

export async function sendEnquiryEmails(d: EnquiryData & { id: string }) {
  await Promise.all([
    to &&
      send({
        from, to, replyTo: d.email,
        subject: `New enquiry — ${d.name}${d.company ? ` (${d.company})` : ""}`,
        react: NewEnquiryEmail({ ...d, adminUrl: `${site}/admin/messages/${d.id}` }),
      }),
    send({
      from, to: d.email, replyTo: to || undefined,
      subject: "We got your message — Kafka Studio",
      react: EnquiryAutoReplyEmail({ name: d.name }),
    }),
  ]);
}

export async function sendApplicationEmail(d: { id: string; name: string; email: string; job: string; links?: string | null; message: string }) {
  if (!to) return;
  await send({
    from, to, replyTo: d.email,
    subject: `New application — ${d.job}: ${d.name}`,
    react: NewApplicationEmail({ ...d, adminUrl: `${site}/admin/applications/${d.id}` }),
  });
}
