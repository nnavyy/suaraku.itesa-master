import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  context: { params: Record<string, string> }
) {
  const id = context.params.id;

  try {
    const laporan = await prisma.laporan.findUnique({
      where: { id: parseInt(id, 10) },
    });

    if (!laporan) {
      return NextResponse.json({ error: "Laporan tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json({ laporan });
  } catch (err) {
    return NextResponse.json({ error: "Terjadi kesalahan" }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Record<string, string> }
) {
  const id = context.params.id;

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
  } catch (err) {
    return NextResponse.json({ error: "Terjadi kesalahan saat update" }, { status: 500 });
  }
}
