'use client';

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Laporan {
  id: number;
  judul: string;
  kategori: string;
  status: string;
  tanggal: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [laporanList, setLaporanList] = useState<Laporan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLaporan = async () => {
      try {
        const res = await fetch('/api/laporan', { cache: "no-store" }); // Hindari cache untuk realtime
        const data = await res.json();
        setLaporanList(Array.isArray(data) ? data : data.laporan || []);
        
      } catch (error) {
        console.error("Gagal mengambil laporan:", error);
        setLaporanList([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLaporan();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-lg">
        Loading laporan...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-blue-100 font-sans">
      {/* Sidebar */}
      <aside className="w-16 bg-white border-r p-4 flex flex-col items-center space-y-4">
        <div className="w-6 h-6 bg-gray-300 rounded-full" />
        <div className="w-6 h-6 bg-gray-300 rounded-full" />
        <div className="w-6 h-6 bg-gray-300 rounded-full" />
      </aside>

      {/* Main */}
      <main className="flex-1 px-8 py-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-lg font-semibold text-gray-800">Welcome, Arya (Admin)</h1>
            <p className="text-sm text-gray-500">{new Date().toLocaleDateString()}</p>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search"
              className="px-3 py-1 border rounded-md text-sm w-48 shadow-sm"
            />
            <div className="w-8 h-8 rounded-full bg-gray-300"></div>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-4 mb-6">
          <button className="px-4 py-1 bg-white text-sm font-medium text-blue-600 border-2 border-blue-500 rounded-full shadow">Show All</button>
          <button className="px-4 py-1 bg-white text-sm font-medium text-gray-700 rounded-full shadow">Category</button>
          <button className="px-4 py-1 bg-white text-sm font-medium text-gray-700 rounded-full shadow">Status</button>
          <button className="px-4 py-1 bg-white text-sm font-medium text-gray-700 rounded-full shadow">Date</button>
        </div>

        {/* List Laporan */}
        <div className="space-y-4">
          {laporanList.map((lap) => (
            <div
              key={lap.id}
              className="bg-white p-4 rounded-xl shadow flex justify-between items-center cursor-pointer hover:bg-gray-50"
              onClick={() => router.push(`/dashboard/admin/laporan/${lap.id}`)}
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center">
                  ✉️
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{lap.judul}</p>
                  <div className="flex gap-4 text-xs text-gray-500 mt-1">
                    <span className="text-green-600 capitalize">{lap.kategori.replace('_', ' ')}</span>
                    <span className={
                      lap.status.toLowerCase() === 'pending' ? 'text-yellow-500' :
                      lap.status.toLowerCase() === 'diproses' ? 'text-orange-500' :
                      'text-green-500'
                    }>
                      {lap.status}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-400">{new Date(lap.tanggal).toLocaleDateString("id-ID")}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
