import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

type Params = { params: { id: string } };

export async function GET(req: NextRequest, context: Params) {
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
    return NextResponse.json({ error: "Terjadi kesalahan" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, context: Params) {
  const { id } = context.params;

  try {
    const { tanggapan, status } = await req.json();

    const laporan = await prisma.laporan.update({
      where: { id: Number(id) },
      data: {
        tanggapan,
        status: status || "selesai",
      },
    });

    return NextResponse.json({ laporan });
  } catch (error) {
    return NextResponse.json({ error: "Terjadi kesalahan saat update" }, { status: 500 });
  }
}
