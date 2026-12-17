"use client";

import React, { useEffect, useState } from "react";
import {
  Search,
  PhoneCall,
  Menu,
  X,
  ShieldCheck,
  Clock,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import { ManadoEmblem } from "./ManadoEmblem";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenSearch: () => void;
  lang: "id" | "en" | "zh";
  onChangeLang: (lang: "id" | "en" | "zh") => void;
}

const NAV_ITEMS = [
  { href: "#layanan", label: { id: "Layanan Publik", en: "Public Services", zh: "政务服务" } },
  { href: "#smart-city", label: { id: "Smart City", en: "Smart City", zh: "智慧城市" } },
  { href: "#wisata", label: { id: "Wisata & UMKM", en: "Tourism & MSME", zh: "旅游美食" } },
  { href: "#transparansi", label: { id: "Transparansi", en: "Transparency", zh: "政务公开" } },
  { href: "#berita", label: { id: "Berita", en: "News", zh: "新闻动态" } },
];

export function Navbar({ onOpenSearch, lang, onChangeLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [witaTime, setWitaTime] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("id-ID", {
          timeZone: "Asia/Makassar",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setWitaTime(`${formatted} WITA`);
      } catch {
        setWitaTime("WITA");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Official Government Trust Bar (Gov.sg / Gov.uk style) */}
      <div className="bg-[#051426] text-slate-300 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-400 shrink-0" />
            <span className="truncate">
              <strong className="text-white font-semibold">Portal Resmi Pemerintah Kota Manado</strong>
              <span className="hidden md:inline text-slate-400">
                {" "}
                — Provinsi Sulawesi Utara · Torang Samua Basudara
              </span>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {witaTime && (
              <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                <Clock className="w-3 h-3 text-amber-400" />
                <span>{witaTime}</span>
              </div>
            )}

            {/* Multi-language switcher (ID / EN / ZH for Manado Tourism) */}
            <div className="flex items-center gap-1 bg-white/5 rounded-full p-0.5 border border-white/10">
              <Globe className="w-3 h-3 text-slate-400 ml-1.5 hidden sm:block" />
              {(["id", "en", "zh"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={cn(
                    "px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer",
                    lang === code
                      ? "bg-teal-500 text-[#051426]"
                      : "text-slate-300 hover:text-white"
                  )}
                >
                  {code === "zh" ? "中文" : code.toUpperCase()}
                </button>
              ))}
            </div>

            <a
              href="#lapor"
              className="hidden sm:inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-semibold transition-colors"
            >
              <PhoneCall className="w-3 h-3" />
              <span>Darurat 112</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={cn(
          "transition-all duration-300",
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_8px_30px_rgba(11,37,69,0.06)]"
            : "bg-gradient-to-b from-[#051426]/80 via-[#051426]/45 to-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <ManadoEmblem className="w-10 h-10 sm:w-11 sm:h-11 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-tight">
              <div
                className={cn(
                  "text-base sm:text-lg font-extrabold tracking-tight transition-colors",
                  scrolled ? "text-[#0b2545]" : "text-white"
                )}
              >
                KOTA MANADO
              </div>
              <div
                className={cn(
                  "text-[11px] font-medium tracking-wide uppercase transition-colors",
                  scrolled ? "text-teal-700" : "text-teal-300"
                )}
              >
                manadokota.go.id
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3.5 py-2 rounded-full text-sm font-semibold transition-all",
                  scrolled
                    ? "text-slate-700 hover:text-[#0b2545] hover:bg-slate-100"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                )}
              >
                {item.label[lang]}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer",
                scrolled
                  ? "bg-slate-100/90 border-slate-200 text-slate-600 hover:border-teal-500/50 hover:text-[#0b2545]"
                  : "bg-white/10 border-white/20 text-white/90 hover:bg-white/20"
              )}
              aria-label="Cari layanan atau informasi Kota Manado"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Cari cepat...</span>
              <kbd
                className={cn(
                  "hidden md:inline-block font-mono text-[10px] px-1.5 py-0.5 rounded border",
                  scrolled
                    ? "bg-white border-slate-300 text-slate-500"
                    : "bg-white/10 border-white/20 text-white/75"
                )}
              >
                Ctrl K
              </kbd>
            </button>

            <a
              href="#lapor"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold bg-teal-600 hover:bg-teal-500 text-white shadow-sm shadow-teal-900/20 transition-all"
            >
              <span>{lang === "en" ? "Report 112" : lang === "zh" ? "市民报事" : "Lapor Warga"}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className={cn(
                "lg:hidden p-2 rounded-xl border transition-colors cursor-pointer",
                scrolled
                  ? "border-slate-200 text-[#0b2545] bg-white"
                  : "border-white/20 text-white bg-white/10"
              )}
              aria-label="Buka menu navigasi"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-3 pb-5 space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0b2545] hover:bg-slate-100"
              >
                {item.label[lang]}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
              <a
                href="#lapor"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center py-2.5 rounded-xl bg-teal-600 text-white text-sm font-bold"
              >
                Lapor Manado 112
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
