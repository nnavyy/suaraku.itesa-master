import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import prisma from '@/lib/prisma';
import { verifyJwt } from '@/lib/jwt';

interface JwtPayload {
  id: number;
  role: string;
}

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  if (!token?.value) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = verifyJwt(token.value) as JwtPayload | null;

  if (!payload || !payload.id || payload.role !== 'mahasiswa') {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  const mahasiswa = await prisma.mahasiswa.findUnique({
    where: { id: payload.id },
  });

  if (!mahasiswa) {
    return NextResponse.json({ error: "Mahasiswa not found" }, { status: 404 });
  }

  return NextResponse.json({
    nim: mahasiswa.nim,
    nama: mahasiswa.nama,
  });
}
