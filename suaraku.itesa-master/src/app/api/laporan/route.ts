// src/app/api/laporan/route.ts
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json(); // hanya satu kali

    const laporan = await prisma.laporan.create({
      data: {
        judul: body.judul,
        kategori: body.kategori,
        status: 'diproses',
        tanggal: new Date(body.tanggal),
        deskripsi: body.isi,
        gambar: body.gambar || '',
      },
    });

    return NextResponse.json(laporan);
  } catch (error) {
    console.error("Error kirim laporan:", error);
    return NextResponse.json({ error: "Gagal kirim laporan" }, { status: 500 });
  }
}
