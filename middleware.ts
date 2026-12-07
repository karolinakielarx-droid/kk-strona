import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function withLocale(res: NextResponse, locale: "en" | "pl") {
  res.headers.set("x-locale", locale);
  return res;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/pl" || pathname.startsWith("/pl/")) {
    return withLocale(NextResponse.next(), "pl");
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  return withLocale(NextResponse.rewrite(url), "en");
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
