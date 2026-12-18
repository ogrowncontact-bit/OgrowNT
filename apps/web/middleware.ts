import { NextResponse, type NextRequest } from "next/server";

/** ?lang=pt / ?lang=es / ?lang=en pins the site language in a cookie (see lib/i18n/lang.ts). */
export function middleware(request: NextRequest) {
  const lang = request.nextUrl.searchParams.get("lang");
  if (lang !== "pt" && lang !== "en" && lang !== "es") return NextResponse.next();

  // Make the choice visible to this very request, then persist it.
  const requestHeaders = new Headers(request.headers);
  const existing = request.cookies.getAll().filter((c) => c.name !== "inner_lang").map((c) => `${c.name}=${c.value}`);
  requestHeaders.set("cookie", [...existing, `inner_lang=${lang}`].join("; "));
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.cookies.set("inner_lang", lang, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return response;
}

export const config = {
  matcher: ["/((?!api|_next|admin|.*\\..*).*)"],
};
