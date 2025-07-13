import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const id = parseInt(params.id);

  if (isNaN(id)) {
    return NextResponse.json({ error: "ID tidak valid" }, { status: 400 });
  }

  try {
    const laporan = await prisma.laporan.findUnique({
      where: { id },
    });

    if (!laporan) {
      return NextResponse.json({ error: "Laporan tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json({ laporan });
  } catch (error) {
    console.error("❌ Error ambil laporan:", error);
    return NextResponse.json({ error: "Gagal mengambil laporan" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const id = parseInt(params.id);
  if (isNaN(id)) {
    return NextResponse.json({ error: "ID tidak valid" }, { status: 400 });
  }

  try {
    const body = await req.json();
    const { status, tanggapan } = body;

    const updated = await prisma.laporan.update({
      where: { id },
      data: { status, tanggapan },
    });

    return NextResponse.json({ laporan: updated });
  } catch (error) {
    console.error("❌ Error update laporan:", error);
    return NextResponse.json({ error: "Gagal memperbarui laporan" }, { status: 500 });
  }
}
