import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { signJwt } from '@/lib/jwt'

const prisma = new PrismaClient()

export async function POST(request: Request) {
  const body = await request.json()
  const { token: adminToken } = body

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
