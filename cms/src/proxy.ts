import { NextResponse, type NextRequest } from 'next/server'

/*
 * Giver admin-siderne stien med som headeren x-pathname. To-trins-login (payload-totp og components/KraevToFaktor.tsx)
 * bruger den til at sende brugeren til koden eller opsætningen uden at lave en uendelig omdirigering.
 */
export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers)
  headers.set('x-pathname', request.nextUrl.pathname)
  const response = NextResponse.next({ request: { headers } })
  response.headers.set('x-pathname', request.nextUrl.pathname)
  return response
}

export const config = { matcher: ['/admin/:path*'] }
