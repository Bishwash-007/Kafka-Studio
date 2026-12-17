"use server";
import { eq } from "drizzle-orm";
import { db, schema as s } from "@/lib/db";
import { applicationSchema, type ActionResult, type ApplicationInput } from "@/lib/validation";
import { sendApplicationEmail } from "@/lib/email";
import { clientIp, tooMany } from "@/lib/rate-limit";
import { makeKey, PRIVATE_PREFIX, s3 } from "@/lib/storage";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const MAX_RESUME = 5 * 1024 * 1024;

/** Presigned PUT for a PDF resume. Content type and exact length are part of the signature. */
export async function getResumeUploadUrl(size: number, type: string) {
  if (type !== "application/pdf") return { ok: false as const, error: "Please upload a PDF." };
  if (!Number.isInteger(size) || size <= 0 || size > MAX_RESUME) return { ok: false as const, error: "PDF must be under 5 MB." };
  const ip = await clientIp();
  if (await tooMany(s.applications, ip, 5, 30)) return { ok: false as const, error: "Too many attempts. Try again later." };
  const key = makeKey(PRIVATE_PREFIX, "resumes", type);
  const url = await getSignedUrl(
    s3,
    new PutObjectCommand({ Bucket: process.env.S3_BUCKET ?? "kafka-studio", Key: key, ContentType: type, ContentLength: size }),
    { expiresIn: 300 },
  );
  return { ok: true as const, url, key };
}

export async function submitApplication(input: ApplicationInput): Promise<ActionResult> {
  const parsed = applicationSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  const d = parsed.data;
  if (d.website) return { ok: true };

  const ip = await clientIp();
  if (await tooMany(s.applications, ip)) return { ok: false, error: "Too many applications from this connection. Try again later." };

  const [job] = await db.select().from(s.jobs).where(eq(s.jobs.slug, d.jobSlug)).limit(1);
  if (!job || !job.open) return { ok: false, error: "This role is no longer open." };

  const [row] = await db
    .insert(s.applications)
    .values({ jobId: job.id, name: d.name, email: d.email, links: d.links || null, message: d.message, resumeKey: d.resumeKey || null, ip })
    .returning({ id: s.applications.id });

  try {
    await sendApplicationEmail({ id: row.id, name: d.name, email: d.email, job: job.title, links: d.links, message: d.message });
  } catch (e) {
    console.error("[careers] email failed", e);
  }
  return { ok: true };
}

