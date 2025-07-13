import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/laporan/[id]
export async function GET(
  req: NextRequest,
  context: { params: { id: string } }
) {
  const { id } = context.params;

  try {
    const laporan = await prisma.laporan.findUnique({
      where: { id: Number(id) },
    });

    if (!laporan) {
      return NextResponse.json({ error: "Laporan tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json({ laporan });
  } catch (error) {
    console.error("Gagal ambil laporan:", error);
    return NextResponse.json({ error: "Terjadi kesalahan" }, { status: 500 });
  }
}

// PUT /api/laporan/[id]
export async function PUT(
  req: NextRequest,
  context: { params: { id: string } }
) {
  const { id } = context.params;

  try {
    const body = await req.json();
    const { tanggapan, status } = body;

    const laporan = await prisma.laporan.update({
      where: { id: Number(id) },
      data: {
        tanggapan,
        status: status || "selesai",
      },
    });

    return NextResponse.json({ laporan });
  } catch (error) {
    console.error("Gagal update laporan:", error);
    return NextResponse.json({ error: "Terjadi kesalahan saat update" }, { status: 500 });
  }
}
