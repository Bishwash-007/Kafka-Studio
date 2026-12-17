/** Public URL for a stored object key (served by app/media/[...key]/route.ts). */
export function mediaUrl(key: string | null | undefined) {
  if (!key) return null;
  if (key.startsWith("http") || key.startsWith("/")) return key;
  return `/media/${key.replace(/^public\//, "")}`;
}
