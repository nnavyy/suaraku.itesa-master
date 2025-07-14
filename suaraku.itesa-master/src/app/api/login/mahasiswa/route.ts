import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { comparePassword } from '../../../lib/hash'
import { signJwt } from '@/lib/jwt'

export async function POST(request: Request) {
  const body = await request.json()
  const { nim, email, password } = body

  if (!nim || !email || !password) {
    return NextResponse.json({ success: false, message: 'Data tidak lengkap' }, { status: 400 })
  }

  const user = await prisma.mahasiswa.findFirst({
    where: { nim, email },
  })

  if (!user || !comparePassword(password, user.password)) {
    return NextResponse.json({ success: false, message: 'NIM, email, atau password salah' }, { status: 401 })
  }

  const token = signJwt({ id: user.id, role: 'mahasiswa' })
  const response = NextResponse.json({
    success: true,
    user: {
      id: user.id,
      nama: user.nama,
      nim: user.nim,
      email: user.email,
    },
  })

  response.cookies.set('token', token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })

  return response
}
