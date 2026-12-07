import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Locale rewrite: bare EN paths → `/en/...` (URL stays without `/en`). */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/pl" || pathname.startsWith("/pl/")) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/",
    "/about",
    "/work",
    "/work/:path*",
    "/karo-lab",
    "/privacy",
    "/pl",
    "/pl/:path*",
  ],
};
