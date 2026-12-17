"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  CloudSun,
  Waves,
  Activity,
  PhoneCall,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { PUBLIC_SERVICES, type PublicService } from "@/data/manado";

interface HeroSectionProps {
  lang: "id" | "en" | "zh";
  onSelectService: (service: PublicService) => void;
}

const QUICK_TAGS = [
  { label: "e-KTP & KK", id: "dukcapil-digital" },
  { label: "NIB UMKM", id: "oss-umkm" },
  { label: "Parkir & PBB QRIS", id: "parkir-retribusi-qris" },
  { label: "Info Banjir 112", id: "manado-siaga-112" },
  { label: "Tiket Bunaken", id: "e-tiket-bunaken" },
];

const HERO_COPY = {
  id: {
    badge: "Portal Digital Terpadu · Sulawesi Utara",
    titleLead: "Manado Maju,",
    titleAccent: "Sejahtera & Berdaya Saing Pasifik",
    subtitle:
      "Akses cepat layanan kependudukan, perizinan UMKM, pantauan sensor sungai real-time, transparansi APBD, hingga panduan wisata Bunaken dalam satu pintu.",
    placeholder: "Apa yang ingin Anda urus hari ini? (mis. KTP, NIB UMKM, PBB, Bunaken...)",
    searchBtn: "Cari Layanan",
  },
  en: {
    badge: "Unified Civic Digital Portal · North Sulawesi",
    titleLead: "Forward Manado,",
    titleAccent: "Prosperous Pacific Waterfront City",
    subtitle:
      "One-stop access to digital citizen services, MSME permits, real-time flood telemetry, budget transparency, and Bunaken marine tourism guides.",
    placeholder: "What service do you need today? (e.g. ID, MSME, Tax, Bunaken...)",
    searchBtn: "Search",
  },
  zh: {
    badge: "北苏拉威西省 · 美娜多市官方数字政务门户",
    titleLead: "智慧美娜多，",
    titleAccent: "面向太平洋的宜居海滨名城",
    subtitle:
      "一站式办理政务服务、中小微企业许可、实时河道汛情监测、财政公开及布纳肯国家海洋公园多语种导览。",
    placeholder: "搜索政务服务、布纳肯旅游指南、实时防汛监测...",
    searchBtn: "立即搜索",
  },
};

export function HeroSection({ lang, onSelectService }: HeroSectionProps) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const copy = HERO_COPY[lang];

  const matchedServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PUBLIC_SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-32 pb-10 sm:pt-36 sm:pb-12 overflow-hidden bg-[#051426]">
      {/* Full-bleed Manado Dusk Waterfront Photo */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-manado.jpg"
          alt="Panorama Senja Waterfront Malalayang dan Pulau Manado Tua, Kota Manado"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-[1.02]"
        />
        {/* Layered editorial gradient scrim for sharp legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#051426]/80 via-[#071c36]/55 to-[#051426]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#051426]/85 via-[#051426]/35 to-transparent" />
      </div>

      {/* Center Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-auto py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {/* Eyebrow pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-teal-200 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{copy.badge}</span>
          </div>

          {/* Display Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-extrabold text-white tracking-tight leading-[1.06]">
            {copy.titleLead}{" "}
            <span className="font-serif italic font-normal text-amber-300 block sm:inline">
              {copy.titleAccent}
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-200/95 max-w-2xl leading-relaxed font-normal">
            {copy.subtitle}
          </p>

          {/* Gov.sg-style Hero Omni-Search Box */}
          <div className="mt-8 relative max-w-2xl">
            <div className="flex items-center bg-white rounded-2xl p-1.5 shadow-[0_20px_50px_rgba(5,20,38,0.45)] ring-4 ring-white/15 focus-within:ring-teal-400/40 transition-all">
              <Search className="w-5 h-5 text-slate-400 ml-3.5 shrink-0" />
              <input
                type="text"
                value={query}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 180)}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.placeholder}
                className="w-full px-3 py-3 text-sm sm:text-base text-[#0b192c] placeholder:text-slate-400 focus:outline-none bg-transparent"
              />
              <a
                href="#layanan"
                className="shrink-0 px-4 sm:px-5 py-3 rounded-xl bg-[#0b2545] hover:bg-teal-600 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5"
              >
                <span>{copy.searchBtn}</span>
                <ArrowRight className="w-4 h-4 hidden sm:block" />
              </a>
            </div>

            {/* Instant Search Dropdown */}
            {focused && matchedServices.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-30">
                {matchedServices.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onMouseDown={() => onSelectService(svc)}
                    className="w-full text-left px-4 py-3 hover:bg-teal-50/70 flex items-center justify-between gap-3 border-b last:border-b-0 border-slate-100 cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#0b2545]">{svc.title}</div>
                      <div className="text-xs text-slate-500 line-clamp-1">{svc.shortDesc}</div>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 shrink-0">
                      {svc.sla}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Quick Service Chips */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-300 mr-1">Populer:</span>
              {QUICK_TAGS.map((tag) => {
                const service = PUBLIC_SERVICES.find((s) => s.id === tag.id);
                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => service && onSelectService(service)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/15 backdrop-blur-md transition-all cursor-pointer"
                  >
                    {tag.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Live City Pulse Telemetry Strip */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.2 }}
        className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mt-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-[#091d36]/80 backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-5 shadow-2xl">
          {/* Weather */}
          <div className="flex items-center gap-3.5 px-2">
            <div className="w-11 h-11 rounded-2xl bg-amber-400/15 border border-amber-400/25 flex items-center justify-center text-amber-300 shrink-0">
              <CloudSun className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Teluk Manado
              </div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <span className="font-mono">29°C</span>
                <span className="text-xs font-normal text-slate-300">Cerah Berawan</span>
              </div>
            </div>
          </div>

          {/* River Flood Telemetry */}
          <a
            href="#smart-city"
            className="flex items-center gap-3.5 px-2 group hover:opacity-95 transition-opacity"
          >
            <div className="w-11 h-11 rounded-2xl bg-teal-400/15 border border-teal-400/25 flex items-center justify-center text-teal-300 shrink-0">
              <Waves className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Sensor 4 DAS Sungai
              </div>
              <div className="text-sm font-bold text-white flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>3 Aman · 1 Waspada</span>
              </div>
            </div>
          </a>

          {/* Online Services Uptime */}
          <div className="flex items-center gap-3.5 px-2">
            <div className="w-11 h-11 rounded-2xl bg-sky-400/15 border border-sky-400/25 flex items-center justify-center text-sky-300 shrink-0">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Layanan Digital Aktif
              </div>
              <div className="text-sm font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                <span className="font-mono">98,6%</span>
                <span className="text-xs font-normal text-slate-300">11 Kecamatan</span>
              </div>
            </div>
          </div>

          {/* Emergency 112 */}
          <a
            href="#lapor"
            className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-teal-500/20 to-amber-500/20 border border-white/15 hover:border-teal-400/50 transition-all"
          >
            <div className="flex items-center gap-3">
              <PhoneCall className="w-5 h-5 text-amber-300 shrink-0" />
              <div>
                <div className="text-[11px] uppercase tracking-wider text-amber-200 font-semibold">
                  Manado Siaga 24 Jam
                </div>
                <div className="text-sm font-extrabold text-white font-mono">
                  Call Center 112
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-white/80 shrink-0" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
