import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const body = await req.json()

    // Validasi wajib
    if (!body.nim || !body.judul || !body.kategori || !body.tanggal || !body.isi) {
      return NextResponse.json(
        { success: false, error: "Field wajib tidak lengkap" },
        { status: 400 }
      )
    }

    const laporan = await prisma.laporan.create({
      data: {
        nim: body.nim, // ← nim wajib disimpan
        judul: body.judul,
        kategori: body.kategori,
        status: 'Diproses',
        tanggal: new Date(body.tanggal),
        deskripsi: body.isi,
        gambar: body.gambar || '',
        mataKuliah: body.mataKuliah || '', 
        hari: body.hari || '',
        jam: body.jam || '',
        lokasi: body.lokasi || '',
        pihak: body.pihak || '',
        keluhanSpesifik: body.keluhanSpesifik || '',
        tanggapan: body.tanggapan || '',
      },
    })

    return NextResponse.json({ success: true, laporan })
  } catch (error: unknown) {
    let errorMessage = 'Unknown Error'
    if (error instanceof Error) {
      errorMessage = error.message
    } else if (typeof error === 'string') {
      errorMessage = error
    } else {
      errorMessage = JSON.stringify(error)
    }

    console.error("❌ Gagal kirim laporan:", errorMessage)

    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    )
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const nim = searchParams.get('nim')

    if (!nim) {
      return NextResponse.json({ error: "Parameter NIM dibutuhkan" }, { status: 400 })
    }

    const laporan = await prisma.laporan.findMany({
      where: { nim },
      orderBy: { tanggal: 'desc' },
    })

    return NextResponse.json({ laporan })
  } catch (error) {
    console.error("❌ Gagal mengambil data laporan:", error)
    return NextResponse.json(
      { error: "Gagal mengambil data laporan" },
      { status: 500 }
    )
  }
}
