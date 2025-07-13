import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/laporan/[id]
export async function GET(req: NextRequest, context: { params: { id: string } }) {
  const id = parseInt(context.params.id);
  if (isNaN(id)) {
    return NextResponse.json({ error: "ID tidak valid" }, { status: 400 });
  }

  try {
    const laporan = await prisma.laporan.findUnique({ where: { id } });
    if (!laporan) {
      return NextResponse.json({ error: "Laporan tidak ditemukan" }, { status: 404 });
    }
    return NextResponse.json({ laporan });
  } catch (error) {
    console.error("Error GET laporan:", error);
    return NextResponse.json({ error: "Terjadi kesalahan" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, context: { params: { id: string } }) {
  const id = parseInt(context.params.id);
  try {
    const body = await req.json();
    const { tanggapan, status } = body;

    const laporan = await prisma.laporan.update({
      where: { id },
      data: {
        tanggapan,
        status: status || "selesai",
      },
    });

    return NextResponse.json({ laporan });
  } catch (error) {
    console.error("Error PUT laporan:", error);
    return NextResponse.json({ error: "Gagal update laporan" }, { status: 500 });
  }
}
