import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const needsMentor = pathname.startsWith("/topics/");
  if (needsMentor) {
    const mentorId = req.cookies.get("mentorId")?.value;
    if (!mentorId) {
      const url = req.nextUrl.clone();
      url.pathname = "/mentors";
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/topics/:path*"],
};




