
import { NextRequest, NextResponse } from "next/server";

export const config = {
  matcher: ['/home', '/register', '/login', '/', '/verify-otp'],
};

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value || "";
  const url = request.nextUrl;

  if (
    token &&
    (url.pathname.startsWith("/register") ||
      url.pathname.startsWith("/verify") ||
      url.pathname.startsWith("/login") ||
      url.pathname === "/")
  ) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

if(!token && url.pathname === "/"){
  return NextResponse.redirect(new URL('login', request.url))
}

  if(!token && url.pathname.startsWith('/home')){
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}
