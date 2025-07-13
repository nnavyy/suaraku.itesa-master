"use client";
import { useEffect, useState } from "react";

interface StatProps {
  total: number;
}

export default function StatLaporanTotal({ total }: StatProps) {
  const [displayedCount, setDisplayedCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 800;
    const steps = 30;
    const increment = Math.ceil(total / steps);
    const interval = setInterval(() => {
      start += increment;
      if (start >= total) {
        setDisplayedCount(total);
        clearInterval(interval);
      } else {
        setDisplayedCount(start);
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [total]);

  return (
    <section className="bg-blue-600 rounded-xl text-white py-12 px-6 shadow-md text-center mb-12 transition-all duration-500">
      <h2 className="text-xl font-semibold tracking-wide mb-3">Jumlah Laporan Sekarang</h2>
      <p className="text-5xl sm:text-6xl font-bold tracking-wider drop-shadow-sm">
        {displayedCount.toLocaleString("id-ID")}
      </p>
    </section>
  );
}
