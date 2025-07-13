'use client';

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Laporan {
  id: number;
  judul: string;
  kategori: string;
  status: string;
  tanggal: string;
  deskripsi: string;
  gambar?: string;
  tanggapan?: string;
  mataKuliah?: string;
  hari?: string;
  jam?: string;
  lokasi?: string;
  pihak?: string;
  keluhanSpesifik?: string;
}

export default function DetailLaporanPage() {
  const { id } = useParams();
  const router = useRouter();
  const [laporan, setLaporan] = useState<Laporan | null>(null);
  const [status, setStatus] = useState("");
  const [tanggapan, setTanggapan] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await fetch(`/api/laporan/${id}`);
        const json = await res.json();
        if (res.ok) {
          const lap = json.laporan;
          setLaporan(lap);
          setStatus(lap.status);
          setTanggapan(lap.tanggapan || "");
        } else {
          console.error("❌ Gagal ambil data:", json?.error);
        }
      } catch (err) {
        console.error("❌ Error ambil data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  const handleSimpan = async () => {
    try {
      const newStatus = tanggapan.trim() !== "" ? "Selesai" : status;

      const res = await fetch(`/api/laporan/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, tanggapan }),
      });

      const result = await res.json();
      if (res.ok) {
        alert("✅ Tanggapan berhasil disimpan.");
        setStatus(newStatus);
        router.push("/dashboard/admin");
      } else {
        alert("❌ Gagal menyimpan tanggapan.");
        console.error(result?.error);
      }
    } catch (error) {
      console.error("❌ Gagal simpan tanggapan:", error);
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;
  if (!laporan) return <div className="p-8">Laporan tidak ditemukan</div>;

  return (
    <div className="min-h-screen bg-blue-100 p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold mb-4">Tindak Lanjut Laporan</h1>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block font-medium text-gray-600">Judul Laporan</label>
            <input disabled value={laporan.judul} className="w-full px-3 py-2 border rounded bg-gray-100" />
          </div>
          <div>
            <label className="block font-medium text-gray-600">Kategori</label>
            <input disabled value={laporan.kategori} className="w-full px-3 py-2 border rounded bg-gray-100 capitalize" />
          </div>
          <div>
            <label className="block font-medium text-gray-600">Status</label>
            <input disabled value={status} className="w-full px-3 py-2 border rounded bg-gray-100" />
          </div>
          <div>
            <label className="block font-medium text-gray-600">Tanggal</label>
            <input
  disabled
  value={Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(laporan.tanggal))}
  className="w-full px-3 py-2 border rounded bg-gray-100"
/>

          </div>

          <div className="col-span-2">
            <label className="block font-medium text-gray-600">Deskripsi</label>
            <textarea disabled value={laporan.deskripsi} rows={3} className="w-full px-3 py-2 border rounded bg-gray-100" />
          </div>

          {laporan.gambar && (
            <div className="col-span-2">
              <label className="block font-medium text-gray-600">Gambar Lampiran</label>
              <a href={laporan.gambar} target="_blank" rel="noopener noreferrer">
                <img src={laporan.gambar} alt="Lampiran" className="w-40 mt-2 hover:opacity-90 cursor-pointer border" />
              </a>
            </div>
          )}

          {/* Field Tambahan */}
          {laporan.mataKuliah && (
            <div>
              <label className="block font-medium text-gray-600">Mata Kuliah</label>
              <input disabled value={laporan.mataKuliah} className="w-full px-3 py-2 border rounded bg-gray-100" />
            </div>
          )}
          {laporan.hari && (
            <div>
              <label className="block font-medium text-gray-600">Hari</label>
              <input disabled value={laporan.hari} className="w-full px-3 py-2 border rounded bg-gray-100" />
            </div>
          )}
          {laporan.jam && (
            <div>
              <label className="block font-medium text-gray-600">Jam</label>
              <input disabled value={laporan.jam} className="w-full px-3 py-2 border rounded bg-gray-100" />
            </div>
          )}
          {laporan.lokasi && (
            <div>
              <label className="block font-medium text-gray-600">Lokasi</label>
              <input disabled value={laporan.lokasi} className="w-full px-3 py-2 border rounded bg-gray-100" />
            </div>
          )}
          {laporan.pihak && (
            <div className="col-span-2">
              <label className="block font-medium text-gray-600">Pihak Terkait</label>
              <input disabled value={laporan.pihak} className="w-full px-3 py-2 border rounded bg-gray-100" />
            </div>
          )}
          {laporan.keluhanSpesifik && (
            <div className="col-span-2">
              <label className="block font-medium text-gray-600">Keluhan Spesifik</label>
              <textarea disabled value={laporan.keluhanSpesifik} className="w-full px-3 py-2 border rounded bg-gray-100" rows={2} />
            </div>
          )}
        </div>

        <hr className="my-6" />

        <h2 className="text-lg font-bold mb-2">Tanggapan</h2>
        <textarea
          placeholder="Masukkan tanggapan..."
          className="w-full border px-3 py-2 rounded mb-4"
          rows={4}
          value={tanggapan}
          onChange={(e) => setTanggapan(e.target.value)}
        ></textarea>
        <div className="flex gap-4">
          <button
            onClick={handleSimpan}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Simpan
          </button>
          <button
            onClick={() => router.push('/dashboard/admin')}
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
          >
            Kembali ke Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
