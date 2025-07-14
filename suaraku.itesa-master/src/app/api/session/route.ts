import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import prisma from "@/lib/prisma";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("tokenMahasiswa");

  if (!token?.value) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const mahasiswa = await prisma.mahasiswa.findUnique({
    where: { nim: token.value },
  });

  if (!mahasiswa) {
    return NextResponse.json({ error: "Mahasiswa not found" }, { status: 404 });
  }

  return NextResponse.json({
    nim: mahasiswa.nim,
    nama: mahasiswa.nama,
  });
}
