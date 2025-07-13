import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const tokenAdmin = request.cookies.get('tokenAdmin')?.value
  const tokenMahasiswa = request.cookies.get('tokenMahasiswa')?.value

  // Akses admin tapi belum login sebagai admin
  if (pathname.startsWith('/dashboard/admin') && !tokenAdmin) {
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = '/login'
    return NextResponse.redirect(loginUrl)
  }

  // Akses mahasiswa tapi belum login sebagai mahasiswa
  if (pathname.startsWith('/dashboard/mahasiswa') && !tokenMahasiswa) {
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = '/login'
    return NextResponse.redirect(loginUrl)
  }

  // Lolos
  return NextResponse.next()
}

// Hanya dashboard yang diperiksa (biar /login atau halaman publik tetap bisa diakses)
export const config = {
  matcher: ['/dashboard/:path*'],
}
