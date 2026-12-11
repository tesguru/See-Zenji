import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * SeeZenji proxy (Next.js 16 network boundary).
 *
 * Runs before a request is completed. Use it for lightweight, fast checks:
 * - canonical host / HTTPS-style redirects
 * - locale or A/B routing
 * - auth gating / header rewrites
 *
 * Keep heavy work (DB calls, large auth logic) in server handlers, not here.
 */
export function proxy(request: NextRequest) {
  const { nextUrl } = request;
  const host = request.headers.get("host") ?? "";
  const proto = request.headers.get("x-forwarded-proto");

  // Force a single canonical host in production (avoids duplicate-content SEO).
  // Adjust the domain to your real production domain.
  const canonicalHost = "seezenji.com";
  const isLocal =
    host.startsWith("localhost") || host.startsWith("127.0.0.1");

  if (!isLocal && host === `www.${canonicalHost}`) {
    const url = nextUrl.clone();
    url.host = canonicalHost;
    url.protocol = "https:";
    return NextResponse.redirect(url, 308);
  }

  // Example: protect a future admin area (kept as a clear pattern).
  // if (nextUrl.pathname.startsWith("/admin")) {
  //   const session = request.cookies.get("seezenji_session")?.value;
  //   if (!session) {
  //     const loginUrl = nextUrl.clone();
  //     loginUrl.pathname = "/login";
  //     loginUrl.searchParams.set("next", nextUrl.pathname);
  //     return NextResponse.redirect(loginUrl);
  //   }
  // }

  const response = NextResponse.next();

  // Pass a request id downstream for logging/observability.
  const requestId = request.headers.get("x-request-id") ?? crypto.randomUUID();
  response.headers.set("x-request-id", requestId);

  // Hint to crawlers only on the canonical production host.
  if (!isLocal && host !== canonicalHost) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  // Optional: enforce HTTPS when behind a proxy/load balancer.
  if (!isLocal && proto === "http") {
    const url = nextUrl.clone();
    url.protocol = "https:";
    return NextResponse.redirect(url, 308);
  }

  return response;
}

export const config = {
  // Skip Next internals and static files so the proxy stays cheap.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map)$).*)",
  ],
};
