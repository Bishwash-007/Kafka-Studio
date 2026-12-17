import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";

const protect = auth.middleware({ loginUrl: "/admin/login" });

export async function proxy(request: NextRequest) {
  // Login page must stay reachable while signed out.
  if (request.nextUrl.pathname.startsWith("/admin/login")) return NextResponse.next();
  return protect(request);
}

export const config = {
  matcher: ["/admin/:path*"],
};
