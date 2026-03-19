import { withAuth,NextAuthMiddlewareOptions, NextRequestWithAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

const proxy = (request: NextRequestWithAuth) => {
    console.log('[MIDDLEWARE_NEXTAUTH_TOKEN]: ', request.nextauth.token)

    const isPrivateRoutes = request.nextUrl.pathname.startsWith("/private")
    const isAdminUser = request.nextauth.token?.role === "admin"

    if (isPrivateRoutes && !isAdminUser) {
        return NextResponse.redirect(new URL("/denied", request.url))
    }

    return NextResponse.next()

}

const callbackOptions: NextAuthMiddlewareOptions = {
  
}


export default withAuth(proxy, callbackOptions)


export const config = {
    matcher: ['/private/:path*']
}