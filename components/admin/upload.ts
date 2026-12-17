"use client";
import { getImageUploadUrl } from "@/lib/admin/actions";
import { mediaUrl } from "@/lib/media";

/** Uploads an image straight to Neon storage via a presigned URL. Returns the stored key. */
export async function uploadImage(file: File): Promise<{ ok: true; key: string; url: string } | { ok: false; error: string }> {
  const r = await getImageUploadUrl(file.type, file.size);
  if (!r.ok) return r;
  const put = await fetch(r.url, { method: "PUT", body: file, headers: { "Content-Type": file.type } });
  if (!put.ok) return { ok: false, error: "Upload failed. Please try again." };
  return { ok: true, key: r.key, url: mediaUrl(r.key)! };
}
