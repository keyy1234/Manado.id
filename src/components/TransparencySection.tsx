"use client";

import React from "react";
import { motion } from "framer-motion";
import { Landmark, Users, ShieldCheck, FileSpreadsheet, Award } from "lucide-react";
import { APBD_ALLOCATIONS } from "@/data/manado";

const CITY_STATS = [
  { label: "Total Penduduk", value: "476.900+", sub: "11 Kecamatan · 87 Kelurahan", icon: Users },
  { label: "Cakupan Kesehatan UHC", value: "98,4%", sub: "Akses RSUD & 16 Puskesmas", icon: ShieldCheck },
  { label: "Opini Laporan Keuangan", value: "WTP", sub: "Wajar Tanpa Pengecualian BPK", icon: Award },
  { label: "Total Ringkasan APBD", value: "Rp 1,73 T", sub: "Terbuka & Dapat Diaudit Publik", icon: Landmark },
];

export function TransparencySection() {
  return (
    <section id="transparansi" className="py-20 sm:py-28 bg-[#f7f9fc] border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-700 mb-3">
            <span className="w-6 h-[2px] bg-teal-600 rounded-full" />
            Transparansi & Satu Data Manado
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0b2545] tracking-tight leading-[1.12]">
            Anggaran Terbuka,{" "}
            <span className="font-serif italic font-normal text-teal-700">
              Pembangunan Terukur
            </span>
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Setiap rupiah pajak dan retribusi warga dipublikasikan secara ringkas dan mudah
            dipahami untuk mewujudkan tata kelola pemerintahan yang bersih.
          </p>
        </div>

        {/* 4 Key Civic KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {CITY_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-xs font-semibold text-slate-500">{stat.label}</div>
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-[#0b2545] mt-1">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-500 mt-1">{stat.sub}</div>
              </div>
            );
          })}
        </div>

        {/* APBD Breakdown Visual */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0b2545]">
                Proporsi Prioritas Belanja Daerah (Ilustrasi Ringkasan APBD)
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Fokus utama diarahkan pada mitigasi banjir, pendidikan, kesehatan UHC, dan ekonomi pesisir.
              </p>
            </div>
            <a
              href="#lapor"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-[#0b2545] hover:text-white text-[#0b2545] text-xs font-bold transition-colors self-start sm:self-auto"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Portal PPID & Open Data
            </a>
          </div>

          <div className="mt-6 space-y-5">
            {APBD_ALLOCATIONS.map((item, idx) => (
              <div key={item.sector}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                  <span className="text-sm font-bold text-[#0b2545]">{item.sector}</span>
                  <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm">
                    <span className="text-slate-500">{item.amount}</span>
                    <span className="font-extrabold text-[#0b2545]">{item.percent}%</span>
                  </div>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percent}%` }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: idx * 0.08, ease: "easeOut" }}
                    className={`h-full rounded-full ${item.color}`}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
