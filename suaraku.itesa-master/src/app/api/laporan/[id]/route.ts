import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const laporan = await prisma.laporan.findUnique({
    where: { id: parseInt(id, 10) },
  });

  if (!laporan) {
    return NextResponse.json({ error: "Laporan tidak ditemukan" }, { status: 404 });
  }
  return NextResponse.json({ laporan });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { tanggapan, status } = await req.json();

  const laporan = await prisma.laporan.update({
    where: { id: parseInt(id, 10) },
    data: {
      tanggapan,
      status: status || "selesai",
    },
  });
  return NextResponse.json({ laporan });
}
