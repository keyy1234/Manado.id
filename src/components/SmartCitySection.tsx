"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Waves,
  Sun,
  RefreshCw,
  MapPin,
  QrCode,
  Recycle,
  TrendingUp,
  Radio,
  CheckCircle2,
  AlertTriangle,
  Building2,
} from "lucide-react";
import { RIVER_SENSORS, KECAMATAN_LIST, type RiverSensor } from "@/data/manado";
import { cn } from "@/lib/utils";

type SmartTab = "banjir" | "inovasi" | "kecamatan";

export function SmartCitySection() {
  const [activeTab, setActiveTab] = useState<SmartTab>("banjir");
  const [sensors, setSensors] = useState<RiverSensor[]>(RIVER_SENSORS);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedKec, setSelectedKec] = useState(KECAMATAN_LIST[0]);

  const simulateSensorRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setSensors((prev) =>
        prev.map((s) => {
          const delta = Math.floor(Math.random() * 7) - 3;
          const nextLevel = Math.max(55, Math.min(s.maxThresholdCm - 40, s.waterLevelCm + delta));
          return {
            ...s,
            waterLevelCm: nextLevel,
            status: nextLevel > 145 ? "Waspada" : "Aman",
            trend: delta > 0 ? "Naik Ringan" : delta < 0 ? "Menurun" : "Stabil",
            lastUpdated: "Baru saja",
          };
        })
      );
      setRefreshing(false);
    }, 550);
  };

  return (
    <section
      id="smart-city"
      className="py-20 sm:py-28 bg-[#06182e] text-white relative overflow-hidden"
    >
      {/* Subtle radial glow accents */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-teal-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-400 mb-3">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              Manado Smart City Command
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12]">
              Teknologi Tepat Guna untuk{" "}
              <span className="font-serif italic font-normal text-amber-300">
                Kota Pesisir yang Tangguh
              </span>
            </h2>
            <p className="mt-3 text-slate-300 text-base leading-relaxed">
              Pantauan publik terbuka: sensor dini banjir tenaga surya di 4 DAS utama,
              transparansi parkir tepi jalan QRIS, bank sampah pesisir, dan peta 11 kecamatan.
            </p>
          </div>

          {/* Interactive Pill Switcher */}
          <div className="inline-flex flex-wrap sm:flex-nowrap shrink-0 gap-1.5 p-1.5 rounded-2xl bg-white/5 border border-white/10 self-start lg:self-auto">
            {[
              { id: "banjir" as const, label: "Sensor Banjir 4 DAS" },
              { id: "inovasi" as const, label: "Parkir QRIS & Bank Sampah" },
              { id: "kecamatan" as const, label: "11 Kecamatan" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer",
                  activeTab === tab.id
                    ? "bg-teal-500 text-[#051426] shadow-md"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: IOT FLOOD EARLY WARNING */}
        {activeTab === "banjir" && (
          <motion.div
            key="banjir"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5 text-emerald-300 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Telemetri IoT Ultrasonik · Tenaga Surya
                </span>
                <span className="hidden sm:inline text-slate-500">|</span>
                <span className="hidden sm:inline">Terhubung ke BPBD & Manado Siaga 112</span>
              </div>
              <button
                type="button"
                onClick={simulateSensorRefresh}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                <RefreshCw className={cn("w-3.5 h-3.5", refreshing && "animate-spin")} />
                Perbarui Data Sensor
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {sensors.map((sensor) => {
                const ratio = Math.round((sensor.waterLevelCm / sensor.maxThresholdCm) * 100);
                const isWarn = sensor.status === "Waspada";
                return (
                  <div
                    key={sensor.id}
                    className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 flex flex-col justify-between hover:border-teal-400/40 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border",
                            isWarn
                              ? "bg-amber-500/15 text-amber-300 border-amber-400/30"
                              : "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
                          )}
                        >
                          {isWarn ? (
                            <AlertTriangle className="w-3 h-3" />
                          ) : (
                            <CheckCircle2 className="w-3 h-3" />
                          )}
                          {sensor.status}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                          <Sun className="w-3 h-3 text-amber-400" />
                          {sensor.solarBattery}%
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-white leading-snug">
                        {sensor.name}
                      </h3>
                      <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {sensor.location}
                      </div>

                      <div className="mt-5 flex items-baseline gap-1.5">
                        <span className="font-mono text-3xl font-extrabold text-white">
                          {sensor.waterLevelCm}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          cm / {sensor.maxThresholdCm} cm
                        </span>
                      </div>

                      {/* Progress gauge */}
                      <div className="mt-3 h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-500",
                            isWarn
                              ? "bg-gradient-to-r from-amber-500 to-orange-400"
                              : "bg-gradient-to-r from-teal-500 to-sky-400"
                          )}
                          style={{ width: `${ratio}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <Waves className="w-3 h-3 text-teal-400" /> Tren: {sensor.trend}
                      </span>
                      <span>{sensor.lastUpdated}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* TAB 2: SMART PARKING QRIS & COASTAL RECYCLING */}
        {activeTab === "inovasi" && (
          <motion.div
            key="inovasi"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {/* Digital On-Street Parking Card */}
            <div className="rounded-3xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300">
                    <QrCode className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-sky-500/15 text-sky-200 text-xs font-bold border border-sky-400/25">
                    Pilot Koridor Wenang & Sario
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white">
                  Parkir Tepi Jalan Digital QRIS
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Modernisasi parkir bahu jalan umum memakai perangkat Handheld POS oleh juru
                  parkir resmi binaan Dishub. Setiap kendaraan terfoto, tercetak struk resmi, dan
                  setoran PAD terpantau transparan secara real-time.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-[#051426]/60 border border-white/10 p-3.5">
                    <div className="text-[11px] text-slate-400">Transaksi Hari Ini</div>
                    <div className="font-mono text-xl font-extrabold text-white mt-1">3.482</div>
                    <div className="text-[11px] text-emerald-400 mt-0.5 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> +42% PAD
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#051426]/60 border border-white/10 p-3.5">
                    <div className="text-[11px] text-slate-400">Adopsi QRIS</div>
                    <div className="font-mono text-xl font-extrabold text-teal-300 mt-1">68%</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Bebas Uang Pas</div>
                  </div>
                  <div className="rounded-2xl bg-[#051426]/60 border border-white/10 p-3.5">
                    <div className="text-[11px] text-slate-400">Jukir Resmi</div>
                    <div className="font-mono text-xl font-extrabold text-amber-300 mt-1">124</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Terlindungi BPJS</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-400 flex items-center justify-between">
                <span>Garansi Warga: Gratis bila tidak diberikan struk cetak resmi</span>
                <span className="font-mono text-teal-300">Dishub · Bapenda</span>
              </div>
            </div>

            {/* Smart Recycling Bin Card */}
            <div className="rounded-3xl bg-gradient-to-br from-teal-500/15 to-white/[0.02] border border-teal-400/20 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center text-teal-300">
                    <Recycle className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-teal-500/15 text-teal-200 text-xs font-bold border border-teal-400/25">
                    Jaga Teluk Manado & Bunaken
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white">
                  Bank Sampah Pintar Pesisir
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Mesin *Smart Recycling Bin* di Malalayang Beach Walk, Boulevard, dan Taman Kota
                  memungkinkan warga dan turis menukar botol plastik menjadi poin saldo e-wallet
                  atau voucher kuliner UMKM lokal.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-[#051426]/60 border border-white/10 p-3.5">
                    <div className="text-[11px] text-slate-400">Botol Terkumpul</div>
                    <div className="font-mono text-xl font-extrabold text-white mt-1">48.920</div>
                    <div className="text-[11px] text-teal-300 mt-0.5">Bulan Desember</div>
                  </div>
                  <div className="rounded-2xl bg-[#051426]/60 border border-white/10 p-3.5">
                    <div className="text-[11px] text-slate-400">Plastik Dicegah</div>
                    <div className="font-mono text-xl font-extrabold text-emerald-300 mt-1">
                      1,2 Ton
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Tak Masuk Laut</div>
                  </div>
                  <div className="rounded-2xl bg-[#051426]/60 border border-white/10 p-3.5">
                    <div className="text-[11px] text-slate-400">Titik Mesin</div>
                    <div className="font-mono text-xl font-extrabold text-amber-300 mt-1">18</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Pesisir & Kampus</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-400 flex items-center justify-between">
                <span>Didukung skema kemitraan CSR tanpa beban APBD</span>
                <span className="font-mono text-teal-300">DLH · Dispar</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: 11 KECAMATAN INTERACTIVE EXPLORER */}
        {activeTab === "kecamatan" && (
          <motion.div
            key="kecamatan"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* 11 Kecamatan Selector Pills */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {KECAMATAN_LIST.map((kec) => {
                const active = selectedKec.name === kec.name;
                return (
                  <button
                    key={kec.name}
                    type="button"
                    onClick={() => setSelectedKec(kec)}
                    className={cn(
                      "text-left p-3.5 rounded-2xl border transition-all cursor-pointer",
                      active
                        ? "bg-teal-500 text-[#051426] border-teal-400 shadow-lg shadow-teal-500/20"
                        : "bg-white/[0.04] text-white border-white/10 hover:bg-white/10 hover:border-white/20"
                    )}
                  >
                    <div className="text-sm font-extrabold">{kec.name}</div>
                    <div
                      className={cn(
                        "text-[11px] mt-0.5 font-medium",
                        active ? "text-[#051426]/80" : "text-slate-400"
                      )}
                    >
                      {kec.kelurahanCount} Kelurahan
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Kecamatan Detail Panel */}
            <div className="lg:col-span-5 rounded-3xl bg-white/[0.06] border border-white/15 p-6 sm:p-7">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/25 text-amber-300 text-xs font-bold mb-4">
                <Building2 className="w-3.5 h-3.5" />
                Zona {selectedKec.zone}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Kecamatan {selectedKec.name}
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#051426]/65 border border-white/10 p-3.5">
                  <div className="text-[11px] text-slate-400">Jumlah Kelurahan</div>
                  <div className="font-mono text-2xl font-extrabold text-teal-300 mt-0.5">
                    {selectedKec.kelurahanCount}
                  </div>
                </div>
                <div className="rounded-2xl bg-[#051426]/65 border border-white/10 p-3.5">
                  <div className="text-[11px] text-slate-400">Estimasi Penduduk</div>
                  <div className="font-mono text-2xl font-extrabold text-white mt-0.5">
                    {selectedKec.population}
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Karakter & Potensi Wilayah
                  </div>
                  <p className="text-slate-200 leading-relaxed">{selectedKec.focus}</p>
                </div>
                <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-400/25">
                  <div className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-1">
                    Program Smart City Prioritas
                  </div>
                  <p className="text-white font-medium">{selectedKec.smartHub}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
