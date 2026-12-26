import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  if (pathname === '/register' || pathname.startsWith('/register/')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const { response, user } = await updateSession(request)

  const isPublic = pathname === '/login' || pathname.startsWith('/auth/callback')

  if (isPublic) {
    if (user && pathname === '/login') {
      return NextResponse.redirect(new URL('/pages/getting-started', request.url))
    }
    return response
  }

  if (!user) {
    const login = new URL('/login', request.url)
    login.searchParams.set('next', pathname)
    return NextResponse.redirect(login)
  }

  if (pathname === '/') {
    return NextResponse.redirect(new URL('/pages/getting-started', request.url))
  }

  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}