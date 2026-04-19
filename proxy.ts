import { auth } from "@/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const { nextUrl } = req
  const isLoggedIn = !!req.auth
  const userRole = req.auth?.user?.role as string | undefined

  const isApiAuthRoute = nextUrl.pathname.startsWith("/api/auth")
  const isPublicRoute = ["/", "/login", "/register", "/about"].includes(nextUrl.pathname) || 
                        nextUrl.pathname.startsWith("/products") || 
                        nextUrl.pathname.startsWith("/rfq")
  
  const isAuthRoute = ["/login", "/register"].includes(nextUrl.pathname)
  const isSellerRoute = nextUrl.pathname.startsWith("/seller")
  const isBuyerRoute = nextUrl.pathname.startsWith("/buyer")

  if (isApiAuthRoute) return NextResponse.next()

  if (isAuthRoute) {
    if (isLoggedIn) {
      // Redirect already logged in users to their dashboard
      return NextResponse.redirect(new URL(userRole === 'buyer' ? '/buyer' : '/seller', nextUrl))
    }
    return NextResponse.next()
  }

  if (!isLoggedIn && !isPublicRoute) {
    return NextResponse.redirect(new URL("/login", nextUrl))
  }

  // Role-based protection
  if (isLoggedIn) {
    if (isSellerRoute && userRole === 'buyer') {
      return NextResponse.redirect(new URL("/buyer", nextUrl))
    }
    if (isBuyerRoute && (userRole === 'admin' || userRole === 'seller')) {
      // Admins/Sellers should stay on /seller
      return NextResponse.redirect(new URL("/seller", nextUrl))
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
}
