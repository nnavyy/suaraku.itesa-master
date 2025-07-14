import { NextRequest, NextResponse } from 'next/server'
import { verifyJwt } from '@/lib/jwt'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value
  const url = request.nextUrl.clone()

  if (!token) {
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  const decoded = verifyJwt(token)

  if (!decoded || typeof decoded !== 'object' || !('role' in decoded)) {
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  const role = decoded.role

  if (url.pathname.startsWith('/dashboard/admin') && role !== 'admin') {
    url.pathname = '/not-found'
    return NextResponse.redirect(url)
  }

  if (url.pathname.startsWith('/dashboard/mahasiswa') && role !== 'mahasiswa') {
    url.pathname = '/not-found'
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*'],
}
