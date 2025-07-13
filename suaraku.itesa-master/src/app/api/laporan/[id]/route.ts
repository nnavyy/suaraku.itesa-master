import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const laporan = await prisma.laporan.findUnique({
      where: { id: Number(params.id) },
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

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const { tanggapan } = body;

    const laporan = await prisma.laporan.update({
      where: { id: Number(params.id) },
      data: {
        tanggapan,
        status: 'selesai',
      },
    });

    return NextResponse.json({ laporan });
  } catch (error) {
    console.error("Gagal update laporan:", error);
    return NextResponse.json({ error: "Terjadi kesalahan saat update" }, { status: 500 });
  }
}
