"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Search, X, ArrowRight, Building2, Compass, FileText, MapPin } from "lucide-react";
import {
  PUBLIC_SERVICES,
  KECAMATAN_LIST,
  TOURISM_SPOTS,
  NEWS_ARTICLES,
  type PublicService,
  type NewsArticle,
} from "@/data/manado";

interface SpotlightSearchProps {
  open: boolean;
  onClose: () => void;
  onSelectService: (service: PublicService) => void;
  onSelectArticle: (article: NewsArticle) => void;
}

export function SpotlightSearch({
  open,
  onClose,
  onSelectService,
  onSelectArticle,
}: SpotlightSearchProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const services = PUBLIC_SERVICES.filter(
      (s) =>
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    ).slice(0, 4);

    const kecamatan = KECAMATAN_LIST.filter(
      (k) => !q || k.name.toLowerCase().includes(q) || k.focus.toLowerCase().includes(q)
    ).slice(0, 3);

    const tourism = TOURISM_SPOTS.filter(
      (t) => !q || t.title.toLowerCase().includes(q) || t.subtitle.toLowerCase().includes(q)
    ).slice(0, 2);

    const news = NEWS_ARTICLES.filter(
      (n) => !q || n.title.toLowerCase().includes(q) || n.category.toLowerCase().includes(q)
    ).slice(0, 2);

    return { services, kecamatan, tourism, news };
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#051426]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200">
          <Search className="w-5 h-5 text-teal-600 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari layanan KTP, UMKM, parkir QRIS, Kecamatan, Bunaken, atau berita..."
            className="w-full text-sm sm:text-base text-[#0b192c] placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Tutup pencarian"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {results.services.length > 0 && (
            <div>
              <div className="px-2 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" /> Layanan Publik Digital
              </div>
              <div className="space-y-1">
                {results.services.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => {
                      onSelectService(service);
                      onClose();
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-2xl hover:bg-teal-50/70 flex items-center justify-between gap-3 group transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#0b2545] group-hover:text-teal-700">
                        {service.title}
                      </div>
                      <div className="text-xs text-slate-500 line-clamp-1">{service.shortDesc}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-teal-600 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.kecamatan.length > 0 && (
            <div>
              <div className="px-2 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> Wilayah 11 Kecamatan
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {results.kecamatan.map((kec) => (
                  <a
                    key={kec.name}
                    href="#smart-city"
                    onClick={onClose}
                    className="px-3 py-2.5 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200/70 transition-colors"
                  >
                    <div className="text-xs font-bold text-[#0b2545]">Kec. {kec.name}</div>
                    <div className="text-[11px] text-slate-500">{kec.kelurahanCount} Kelurahan</div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {results.tourism.length > 0 && (
            <div>
              <div className="px-2 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" /> Destinasi & Panduan Wisata
              </div>
              <div className="space-y-1">
                {results.tourism.map((spot) => (
                  <a
                    key={spot.id}
                    href="#wisata"
                    onClick={onClose}
                    className="px-3 py-2 rounded-2xl hover:bg-slate-50 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#0b2545]">{spot.title}</div>
                      <div className="text-xs text-slate-500">{spot.distance}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {results.news.length > 0 && (
            <div>
              <div className="px-2 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> Berita & Pengumuman Resmi
              </div>
              <div className="space-y-1">
                {results.news.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      onSelectArticle(art);
                      onClose();
                    }}
                    className="w-full text-left px-3 py-2 rounded-2xl hover:bg-slate-50 flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="text-sm font-medium text-[#0b2545] line-clamp-1">{art.title}</div>
                    <span className="text-[11px] text-slate-400 shrink-0">{art.date}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.services.length === 0 &&
            results.kecamatan.length === 0 &&
            results.tourism.length === 0 &&
            results.news.length === 0 && (
              <div className="py-10 text-center text-sm text-slate-500">
                Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;. Coba kata kunci seperti{" "}
                <strong className="text-[#0b2545]">KTP</strong>,{" "}
                <strong className="text-[#0b2545]">Bunaken</strong>, atau{" "}
                <strong className="text-[#0b2545]">Banjir</strong>.
              </div>
            )}
        </div>

        {/* Footer tip */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span>Pencarian Terpadu Portal Resmi Kota Manado</span>
          <span className="font-mono">ESC untuk tutup</span>
        </div>
      </div>
    </div>
  );
}
