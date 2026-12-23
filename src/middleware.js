import { NextResponse } from "next/server";

const BLOCKED_PATH_PATTERNS = [
  /^\/\.env/i,
  /^\/\.git/i,
  /^\/wp-admin/i,
  /^\/wp-login/i,
  /^\/xmlrpc\.php/i,
  /^\/phpmyadmin/i,
];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Block common automated vulnerability scanners & secret-file probes
  if (BLOCKED_PATH_PATTERNS.some((pattern) => pattern.test(pathname))) {
    return new NextResponse("Not Found", { status: 404 });
  }

  // Reject unusually large API request bodies (> 2MB)
  if (pathname.startsWith("/api/")) {
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > 2 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Payload too large" },
        { status: 413 }
      );
    }
  }

  const response = NextResponse.next();

  // Defense-in-depth headers on dynamic responses
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
