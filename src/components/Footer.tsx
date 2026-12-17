import React from "react";
import { MapPin, Phone, Mail, Globe, ShieldCheck } from "lucide-react";
import { ManadoEmblem } from "./ManadoEmblem";

export function Footer() {
  return (
    <footer className="bg-[#051426] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Balai Kota Address */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <ManadoEmblem className="w-11 h-11" />
              <div>
                <div className="text-lg font-extrabold text-white tracking-tight">
                  PEMERINTAH KOTA MANADO
                </div>
                <div className="text-xs text-teal-400 font-semibold uppercase tracking-wider">
                  Torang Samua Basudara · Sulawesi Utara
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Portal pelayanan publik terpadu, transparansi data pembangunan, pemantauan Smart
              City, serta etalase pariwisata bahari dan UMKM Kota Manado.
            </p>
            <div className="space-y-2 text-xs text-slate-300 pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>Jl. Balai Kota No. 1, Kel. Tikala Ares, Kec. Tikala, Kota Manado 95124</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Call Center Darurat 112 (24 Jam Bebas Pulsa)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>diskominfo@manadokota.go.id</span>
              </div>
            </div>
          </div>

          {/* Quick Links 1 */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Layanan Utama
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#layanan" className="hover:text-teal-300 transition-colors">
                  e-Dukcapil Digital
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-teal-300 transition-colors">
                  Perizinan & NIB UMKM
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-teal-300 transition-colors">
                  Retribusi & Parkir QRIS
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-teal-300 transition-colors">
                  Antrean RSUD & Puskesmas
                </a>
              </li>
              <li>
                <a href="#lapor" className="hover:text-teal-300 transition-colors">
                  Lapor Manado 112
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links 2 */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Jelajah Kota
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#smart-city" className="hover:text-teal-300 transition-colors">
                  Sensor Banjir 4 DAS
                </a>
              </li>
              <li>
                <a href="#smart-city" className="hover:text-teal-300 transition-colors">
                  Profil 11 Kecamatan
                </a>
              </li>
              <li>
                <a href="#wisata" className="hover:text-teal-300 transition-colors">
                  Taman Nasional Bunaken
                </a>
              </li>
              <li>
                <a href="#transparansi" className="hover:text-teal-300 transition-colors">
                  Transparansi APBD
                </a>
              </li>
              <li>
                <a href="#berita" className="hover:text-teal-300 transition-colors">
                  Berita & Pengumuman
                </a>
              </li>
            </ul>
          </div>

          {/* Civic Trust & Language Info */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-teal-300">
                <ShieldCheck className="w-4 h-4" />
                Standar Layanan SPBE & Open Data
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Dirancang dengan standar aksesibilitas modern, cepat di perangkat mobile, dan
                mendukung multi-bahasa untuk warga serta wisatawan internasional.
              </p>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300 pt-1">
                <Globe className="w-3.5 h-3.5 text-amber-400" />
                <span>ID · EN · 中文</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 Pemerintah Kota Manado — Purwarupa Portal Digital Generasi Baru (Next.js 16 &
            Tailwind CSS v4).
          </div>
          <div className="flex items-center gap-5">
            <a href="#transparansi" className="hover:text-slate-300 transition-colors">
              Kebijakan Privasi
            </a>
            <a href="#transparansi" className="hover:text-slate-300 transition-colors">
              PPID Utama
            </a>
            <a href="#lapor" className="hover:text-slate-300 transition-colors">
              Peta Situs
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
