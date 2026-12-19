import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/admin")) {
    // Hide admin panel completely in production deployments unless explicitly enabled
    if (process.env.NODE_ENV === "production" && process.env.ENABLE_ADMIN !== "true") {
      return NextResponse.rewrite(new URL("/not-found", req.url));
    }

    if (pathname !== "/admin/login") {
      const token = await getToken({
        req,
        secret: process.env.NEXTAUTH_SECRET,
      });

      if (!token || token.role !== "ADMIN") {
        const loginUrl = new URL("/admin/login", req.url);
        loginUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(loginUrl);
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
