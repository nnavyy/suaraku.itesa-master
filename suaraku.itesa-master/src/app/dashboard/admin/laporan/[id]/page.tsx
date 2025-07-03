'use client';
import { useParams } from "next/navigation";

const dummyData = [
  {
    id: 1,
    judul: "Ruangan Lembab",
    kategori: "ruang lingkup",
    status: "pending",
    tanggal: "07/13/25",
    pelapor: "Zhafran",
    deskripsi: "Ruangan terasa lembab setiap pagi.",
    file: "file1.jpg"
  },
  // tambahkan data lain
];

export default function DetailLaporanPage() {
  const { id } = useParams();
  const laporan = dummyData.find((item) => item.id === Number(id));

  if (!laporan) {
    return <div className="p-8">Laporan tidak ditemukan</div>;
  }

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
            <input disabled value={laporan.kategori} className="w-full px-3 py-2 border rounded bg-gray-100" />
          </div>
          <div>
            <label className="block font-medium text-gray-600">Status</label>
            <select defaultValue={laporan.status} className="w-full px-3 py-2 border rounded">
              <option value="pending">Pending</option>
              <option value="diproses">Diproses</option>
              <option value="selesai">Selesai</option>
            </select>
          </div>
          <div>
            <label className="block font-medium text-gray-600">Tanggal</label>
            <input disabled value={laporan.tanggal} className="w-full px-3 py-2 border rounded bg-gray-100" />
          </div>
          <div className="col-span-2">
            <label className="block font-medium text-gray-600">Deskripsi</label>
            <textarea disabled value={laporan.deskripsi} rows={3} className="w-full px-3 py-2 border rounded bg-gray-100" />
          </div>
          <div className="col-span-2">
            <label className="block font-medium text-gray-600">File Lampiran</label>
            <img src={`/uploads/${laporan.file}`} alt="Lampiran" className="w-40 mt-2" />
          </div>
        </div>

        <hr className="my-6" />

        <h2 className="text-lg font-bold mb-2">Tanggapan</h2>
        <textarea placeholder="Masukkan tanggapan..." className="w-full border px-3 py-2 rounded mb-4" rows={4}></textarea>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Simpan</button>
      </div>
    </div>
  );
}
