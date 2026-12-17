import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Portal Resmi Pemerintah Kota Manado | Manado Maju & Sejahtera",
  description:
    "Portal layanan publik digital terpadu, pemantauan Smart City, transparansi anggaran, pariwisata Bunaken, dan pengaduan warga Pemerintah Kota Manado, Sulawesi Utara.",
  keywords: [
    "Pemerintah Kota Manado",
    "Portal Resmi Manado",
    "Layanan Publik Manado",
    "Manado Smart City",
    "Wisata Bunaken",
    "Lapor Manado 112",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f7f9fc] text-[#0b192c] selection:bg-teal-500/20 selection:text-teal-900">
        {children}
      </body>
    </html>
  );
}
