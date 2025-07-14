'use client'

import Link from 'next/link'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl font-bold mb-4 text-red-600">Akses Ditolak</h1>
      <p className="text-lg text-gray-600 mb-6">
        Halaman tidak ditemukan atau Anda tidak memiliki izin untuk mengakses halaman ini.
      </p>
      <Link
        href="/"
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Kembali ke Beranda
      </Link>
    </div>
  )
}
