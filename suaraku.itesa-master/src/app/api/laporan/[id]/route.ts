import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/laporan/[id]
export async function GET(
  req: NextRequest,
  context: { params: Record<string, string> }
) {
  const id = context.params.id;

  const laporan = await prisma.laporan.findUnique({
    where: { id: parseInt(id, 10) },
  });

  if (!laporan) {
    return NextResponse.json({ error: "Laporan tidak ditemukan" }, { status: 404 });
  }

  return NextResponse.json({ laporan });
}

// PUT /api/laporan/[id]
export async function PUT(
  req: NextRequest,
  context: { params: Record<string, string> }
) {
  const id = context.params.id;
  const body = await req.json();
  const { tanggapan, status } = body;

  const laporan = await prisma.laporan.update({
    where: { id: parseInt(id, 10) },
    data: {
      tanggapan,
      status: status || "selesai",
    },
  });

  return NextResponse.json({ laporan });
}
