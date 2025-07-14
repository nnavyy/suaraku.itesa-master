import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { signJwt } from '@/lib/jwt'

export async function POST(request: Request) {
  const body = await request.json()
  const { token: adminToken } = body

  if (!adminToken || typeof adminToken !== 'string') {
    return NextResponse.json({ success: false, message: 'Token kosong/tidak valid' }, { status: 400 })
  }

  const admin = await prisma.adminToken.findFirst({
    where: { token: adminToken },
  })

  if (!admin) {
    return NextResponse.json({ success: false, message: 'Invalid token' }, { status: 401 })
  }

  const token = signJwt({ id: admin.id, role: 'admin' })

  const response = NextResponse.json({ success: true })
  response.cookies.set('token', token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })

  return response
}
