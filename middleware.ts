import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { verifyTokenEdge } from "@/lib/auth"

export function middleware(request: NextRequest) {
  const authToken = request.cookies.get("auth_token")?.value
  const { pathname } = request.nextUrl

  console.log(`[Middleware] Path: ${pathname}, Has Token: ${!!authToken}`)

  // Public routes that don't require authentication
  const publicRoutes = ["/login", "/register", "/", "/register-simple"]
  const isPublicRoute = publicRoutes.includes(pathname)

  // API routes that don't require authentication
  const publicApiRoutes = ["/api/auth/login", "/api/auth/register", "/api/auth/me"]
  const isPublicApiRoute = publicApiRoutes.some((route) => pathname.startsWith(route))

  // If it's a public route or public API route, allow access
  if (isPublicRoute || isPublicApiRoute) {
    // If user is already logged in and trying to access login/register, redirect to dashboard
    if (authToken && (pathname === "/login" || pathname === "/register" || pathname === "/register-simple")) {
      const decoded = verifyTokenEdge(authToken)
      console.log(`[Middleware] User already logged in, decoded:`, decoded)
      if (decoded) {
        const dashboardPath = getDashboardPath(decoded.role)
        console.log(`[Middleware] Redirecting to: ${dashboardPath}`)
        return NextResponse.redirect(new URL(dashboardPath, request.url))
      }
    }
    return NextResponse.next()
  }

  // For protected routes, check if user is authenticated
  if (!authToken) {
    console.log(`[Middleware] No auth token, redirecting to login`)
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // Verify token
  const decoded = verifyTokenEdge(authToken)
  console.log(`[Middleware] Token verification result:`, decoded)
  if (!decoded) {
    console.log(`[Middleware] Invalid token, redirecting to login`)
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Token invalide" }, { status: 401 })
    }
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // Check if user is trying to access the wrong dashboard
  const userRole = decoded.role
  const expectedPath = getDashboardPath(userRole)
  
  // If user is trying to access /dashboard instead of their role-specific dashboard, redirect them
  if (pathname === "/dashboard" && expectedPath !== "/dashboard") {
    console.log(`[Middleware] User with role ${userRole} trying to access /dashboard, redirecting to ${expectedPath}`)
    return NextResponse.redirect(new URL(expectedPath, request.url))
  }

  console.log(`[Middleware] Access granted to ${pathname}`)
  return NextResponse.next()
}

function getDashboardPath(role: string): string {
  const rolePaths: { [key: string]: string } = {
    admin: "/admin/dashboard",
    employer: "/employer/dashboard",
    client: "/client/dashboard",
    agence: "/agence/dashboard",
    "employer-agence": "/employer-agence/dashboard",
    freelancer: "/freelancer/dashboard",
    team: "/team/dashboard",
    technicien: "/technicien/dashboard",
  }
  return rolePaths[role] || "/dashboard"
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
}
