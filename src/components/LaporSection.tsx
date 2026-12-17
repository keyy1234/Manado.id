"use client";

import React, { useState } from "react";
import {
  Send,
  PhoneCall,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import {
  INITIAL_REPORTS,
  KECAMATAN_LIST,
  type CitizenReport,
} from "@/data/manado";
import { cn } from "@/lib/utils";

const REPORT_CATEGORIES = [
  "Drainase & Banjir",
  "Sampah Pesisir & Kebersihan",
  "Jalan & Lampu PJU",
  "Parkir & Lalu Lintas",
  "Layanan Publik / Kelurahan",
];

export function LaporSection() {
  const [reports, setReports] = useState<CitizenReport[]>(INITIAL_REPORTS);
  const [category, setCategory] = useState(REPORT_CATEGORIES[0]);
  const [kecamatan, setKecamatan] = useState(KECAMATAN_LIST[0].name);
  const [summary, setSummary] = useState("");
  const [reporterName, setReporterName] = useState("");
  const [lastTicket, setLastTicket] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!summary.trim()) return;
    const ticketId = `MND-2026-${Math.floor(5000 + Math.random() * 4999)}`;
    const nextReport: CitizenReport = {
      ticketId,
      category,
      kecamatan,
      summary: summary.trim(),
      status: "Diverifikasi",
      timeAgo: "Baru saja",
    };
    setReports((prev) => [nextReport, ...prev.slice(0, 4)]);
    setLastTicket(ticketId);
    setSummary("");
    setReporterName("");
  };

  return (
    <section
      id="lapor"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#f7f9fc] to-[#edf3fa] border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-[0_20px_50px_rgba(11,37,69,0.06)]">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-700 mb-3">
              <ShieldAlert className="w-4 h-4" />
              Aspirasi & Pengaduan Cepat Warga
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b2545] tracking-tight">
              Lapor Masalah Kota{" "}
              <span className="font-serif italic font-normal text-teal-700">
                Langsung ke Command Center
              </span>
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Temukan saluran tersumbat, lampu jalan mati, atau pungli parkir? Laporkan di sini—
              diteruskan otomatis ke dinas & kecamatan terkait dengan nomor tiket lacak.
            </p>

            {lastTicket && (
              <div className="mt-5 p-4 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                  <div className="text-xs sm:text-sm text-[#0b2545]">
                    Laporan diterima! Nomor tiket resmi Anda:{" "}
                    <strong className="font-mono text-teal-700">{lastTicket}</strong>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0b2545] mb-1.5">
                    Kategori Laporan
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-[#0b192c] focus:outline-none focus:bg-white focus:border-teal-600"
                  >
                    {REPORT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0b2545] mb-1.5">
                    Lokasi Kecamatan
                  </label>
                  <select
                    value={kecamatan}
                    onChange={(e) => setKecamatan(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-[#0b192c] focus:outline-none focus:bg-white focus:border-teal-600"
                  >
                    {KECAMATAN_LIST.map((k) => (
                      <option key={k.name} value={k.name}>
                        Kec. {k.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0b2545] mb-1.5">
                  Nama Pelapor (Opsional — Privasi Terjaga)
                </label>
                <input
                  type="text"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="Nama Anda atau kosongkan untuk anonim"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-[#0b192c] focus:outline-none focus:bg-white focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0b2545] mb-1.5">
                  Uraian Lokasi & Keluhan
                </label>
                <textarea
                  required
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Contoh: Saluran air tersumbat di dekat persimpangan Jl. Sam Ratulangi..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-[#0b192c] focus:outline-none focus:bg-white focus:border-teal-600 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0b2545] hover:bg-teal-600 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Kirim Laporan & Terbitkan Tiket
              </button>
            </form>
          </div>

          {/* Right: Live Citizen Report Tracker + Emergency 112 Box */}
          <div className="lg:col-span-5 space-y-5">
            {/* Emergency Hotline Banner */}
            <div className="rounded-3xl bg-[#06182e] text-white p-6 border border-white/10 relative overflow-hidden">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1">
                    Kegawatdaruratan 24 Jam
                  </div>
                  <div className="text-2xl font-extrabold font-mono">MANADO SIAGA 112</div>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    Bebas pulsa dari seluruh operator untuk laporan kebakaran, ambulans, banjir
                    mendadak, dan penyelamatan warga.
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                  <PhoneCall className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Live Feed */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-extrabold text-[#0b2545]">
                  Pelacakan Laporan Warga Terkini
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-700">
                  <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                  Transparan
                </span>
              </div>

              <div className="space-y-3">
                {reports.map((rep) => (
                  <div
                    key={rep.ticketId}
                    className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/70"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[11px] font-bold text-[#0b2545]">
                        {rep.ticketId}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold",
                          rep.status === "Selesai"
                            ? "bg-emerald-100 text-emerald-800"
                            : rep.status === "Dalam Penanganan"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-sky-100 text-sky-800"
                        )}
                      >
                        {rep.status === "Dalam Penanganan" && <Wrench className="w-2.5 h-2.5" />}
                        {rep.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{rep.summary}</p>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> Kec. {rep.kecamatan} · {rep.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {rep.timeAgo}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
