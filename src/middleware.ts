import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Block /studio in production — serve your custom 404 page instead
  if (pathname.startsWith("/studio")) {
    const isProduction = process.env.NODE_ENV === "production";

    if (isProduction) {
      // Rewrite the URL to the _not-found route internally
      // This renders your custom not-found.tsx with a 404 status
      const url = req.nextUrl.clone();
      url.pathname = "/_not-found";
      return NextResponse.rewrite(url, { status: 404 });
    }
  }

  return NextResponse.next();
}

export const config = {
  // Run on /studio and all sub-paths like /studio/structure/project
  matcher: ["/studio", "/studio/:path*"],
};
