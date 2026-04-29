import { NextRequest, NextResponse } from "next/server";
import { verifyJwt } from "@/lib/auth";

const protectedRoutes = ["/dashboard", "/accounts", "/transactions", "/admin"];

export function proxy(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const pathname = req.nextUrl.pathname;
  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));

  if (!isProtected) return NextResponse.next();
  if (!token) return NextResponse.redirect(new URL("/login", req.url));

  try {
    const auth = verifyJwt(token);
    if (pathname.startsWith("/admin") && auth.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/accounts/:path*", "/transactions/:path*", "/admin/:path*"],
};
