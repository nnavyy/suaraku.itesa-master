import { NextResponse, NextRequest } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest, context: any) {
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
    console.error("❌ Error ambil laporan:", error);
    return NextResponse.json({ error: "Gagal mengambil laporan" }, { status: 500 });
  }

export async function PUT(req: NextRequest, context: any) {
  const id = parseInt(context.params.id);
  if (isNaN(id)) {
    return NextResponse.json({ error: "ID tidak valid" }, { status: 400 });
  }

  try {
    const body = await req.json();
    const { tanggapan, status } = body;

    const updated = await prisma.laporan.update({
      where: { id },
      data: { tanggapan, status: status || "selesai" },
    });

    return NextResponse.json({ laporan: updated });
  } catch (error) {
    console.error("❌ Error update laporan:", error);
    return NextResponse.json({ error: "Gagal update" }, { status: 500 });
  }
}
}