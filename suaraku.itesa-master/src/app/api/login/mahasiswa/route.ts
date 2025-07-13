import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { comparePassword } from '../../../lib/hash'
import { signJwt } from '@/lib/jwt'

const prisma = new PrismaClient()

export async function POST(request: Request) {
  const body = await request.json()
  const { nim, email, password } = body

  const user = await prisma.mahasiswa.findFirst({
    where: { nim, email },
  })

  if (!user || !comparePassword(password, user.password)) {
    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 })
  }

  const token = signJwt({ id: user.id, role: 'mahasiswa' })

  const response = NextResponse.json({ success: true, data: user })
  response.cookies.set('token', token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })

  return response
}
