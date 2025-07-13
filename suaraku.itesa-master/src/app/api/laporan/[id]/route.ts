import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/laporan/[id]
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id;

  try {
    const laporan = await prisma.laporan.findUnique({
      where: { id: parseInt(id, 10) },
    });

    if (!laporan) {
      return NextResponse.json({ error: "Laporan tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json({ laporan });
  } catch (_) {
    // ignore error to avoid unused-vars eslint error
    return NextResponse.json({ error: "Terjadi kesalahan" }, { status: 500 });
  }
}

// PUT /api/laporan/[id]
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id;

  try {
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
  } catch (_) {
    return NextResponse.json({ error: "Terjadi kesalahan saat update" }, { status: 500 });
  }
}
