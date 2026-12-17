import { getObject, PUBLIC_PREFIX } from "@/lib/storage";

export async function GET(
  _req: Request,
  ctx: RouteContext<"/media/[...key]">,
) {
  const { key } = await ctx.params;
  const path = key.join("/");
  if (path.includes("..")) return new Response("Not found", { status: 404 });
  try {
    const obj = await getObject(PUBLIC_PREFIX + path);
    if (!obj.Body) return new Response("Not found", { status: 404 });
    return new Response(obj.Body.transformToWebStream(), {
      headers: {
        "Content-Type": obj.ContentType ?? "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        ...(obj.ContentType === "image/svg+xml"
          ? { "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox" }
          : {}),
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
