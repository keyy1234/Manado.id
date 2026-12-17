"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Volume2, MapPin, QrCode, Sparkles, Square } from "lucide-react";
import { TOURISM_SPOTS } from "@/data/manado";
import { cn } from "@/lib/utils";

interface TourismSectionProps {
  lang: "id" | "en" | "zh";
}

export function TourismSection({ lang }: TourismSectionProps) {
  const [activeAudioSpot, setActiveAudioSpot] = useState<string>(TOURISM_SPOTS[0].id);
  const [audioLang, setAudioLang] = useState<"id" | "en" | "zh">(lang);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setAudioLang(lang);
  }, [lang]);

  const selectedSpot =
    TOURISM_SPOTS.find((s) => s.id === activeAudioSpot) ?? TOURISM_SPOTS[0];

  const handleSpeak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(selectedSpot.audioGuide[audioLang]);
    utterance.lang =
      audioLang === "zh" ? "zh-CN" : audioLang === "en" ? "en-US" : "id-ID";
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section id="wisata" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Gerbang Wisata Bahari & Kuliner Pasifik
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0b2545] tracking-tight leading-[1.12]">
              Pesona Alam, Laut &{" "}
              <span className="font-serif italic font-normal text-teal-700">
                Rasa Khas Manado
              </span>
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Dari dinding karang Taman Nasional Bunaken hingga kehangatan kuliner pesisir
              Malalayang—kini dilengkapi panduan audio QR 3 bahasa (ID / EN / 中文).
            </p>
          </div>
        </div>

        {/* Editorial 3-Card Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {TOURISM_SPOTS.map((spot, idx) => {
            const isActive = spot.id === activeAudioSpot;
            return (
              <motion.div
                key={spot.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onClick={() => {
                  setActiveAudioSpot(spot.id);
                  if (typeof window !== "undefined" && "speechSynthesis" in window) {
                    window.speechSynthesis.cancel();
                    setSpeaking(false);
                  }
                }}
                className={cn(
                  "group relative rounded-3xl overflow-hidden cursor-pointer border-2 transition-all duration-300",
                  idx === 0 ? "lg:col-span-6 min-h-[400px]" : "lg:col-span-3 min-h-[360px] lg:min-h-[400px]",
                  isActive
                    ? "border-teal-500 shadow-[0_20px_50px_rgba(13,148,136,0.18)]"
                    : "border-transparent hover:border-slate-300"
                )}
              >
                <Image
                  src={spot.image}
                  alt={spot.title}
                  fill
                  sizes={idx === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 100vw, 25vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051426]/95 via-[#051426]/40 to-transparent" />

                <div className="relative z-10 h-full p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-bold">
                      {spot.tag}
                    </span>
                    {isActive && (
                      <span className="px-2.5 py-1 rounded-full bg-teal-500 text-[#051426] text-[11px] font-extrabold">
                        Audio Aktif
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="text-xs text-amber-300 font-semibold flex items-center gap-1 mb-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {spot.distance}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                      {spot.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-200/90 line-clamp-2">
                      {spot.subtitle}
                    </p>
                    <div className="mt-3 pt-3 border-t border-white/15 text-[11px] text-teal-200 font-medium">
                      {spot.highlight}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive QR Audio Guide 3-Bahasa Showcase Bar */}
        <div className="mt-8 rounded-3xl bg-[#f7f9fc] border border-slate-200 p-6 sm:p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="w-12 h-12 rounded-2xl bg-[#0b2545] text-amber-300 flex items-center justify-center shrink-0">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                  Pratinjau QR Audio Guide Wisata · {selectedSpot.title}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#0b2545] leading-relaxed font-medium">
                &ldquo;{selectedSpot.audioGuide[audioLang]}&rdquo;
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full lg:w-auto">
            <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1">
              {(["id", "en", "zh"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setAudioLang(code);
                    if (typeof window !== "undefined" && "speechSynthesis" in window) {
                      window.speechSynthesis.cancel();
                      setSpeaking(false);
                    }
                  }}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer",
                    audioLang === code
                      ? "bg-[#0b2545] text-white"
                      : "text-slate-600 hover:text-[#0b2545]"
                  )}
                >
                  {code === "id" ? "Indonesia" : code === "en" ? "English" : "中文"}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSpeak}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer",
                speaking
                  ? "bg-amber-500 text-[#051426]"
                  : "bg-teal-600 hover:bg-teal-500 text-white"
              )}
            >
              {speaking ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{speaking ? "Hentikan Audio" : "Dengarkan Narasi"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
