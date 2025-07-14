import type { Metadata } from "next";
import { Poppins } from "next/font/google"; // Ganti font
import "./global.css";

// Inisialisasi font
const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "600"], // Tambah atau kurangi sesuai kebutuhan
});

export const metadata: Metadata = {
  title: "Suaraku Dashboard",
  description: "Aplikasi pelaporan mahasiswa ITESA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
