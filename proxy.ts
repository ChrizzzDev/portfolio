import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { auth } from "@/lib/auth/auth";

export async function proxy(
  request: NextRequest
) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  const isAdminRoute =
    request.nextUrl.pathname.startsWith("/admin");

  const isLoginPage =
    request.nextUrl.pathname === "/admin/login";

  if (
    isAdminRoute &&
    !session &&
    !isLoginPage
  ) {
    return NextResponse.redirect(
      new URL("/admin/login", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};