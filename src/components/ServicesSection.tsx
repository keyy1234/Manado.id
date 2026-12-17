"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileBadge,
  Store,
  Car,
  Stethoscope,
  GraduationCap,
  Receipt,
  ShieldAlert,
  Recycle,
  Compass,
  Clock,
  ArrowUpRight,
  X,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  PUBLIC_SERVICES,
  SERVICE_CATEGORIES,
  type PublicService,
  type ServiceCategory,
} from "@/data/manado";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  FileBadge,
  Store,
  Car,
  Stethoscope,
  GraduationCap,
  Receipt,
  ShieldAlert,
  Recycle,
  Compass,
};

interface ServicesSectionProps {
  selectedService: PublicService | null;
  onSelectService: (service: PublicService | null) => void;
}

export function ServicesSection({
  selectedService,
  onSelectService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("Semua");
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");

  const filtered =
    activeCategory === "Semua"
      ? PUBLIC_SERVICES
      : PUBLIC_SERVICES.filter((s) => s.category === activeCategory);

  const handleCloseModal = () => {
    onSelectService(null);
    setSubmittedCode(null);
    setApplicantName("");
    setApplicantPhone("");
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Math.floor(1000 + Math.random() * 9000);
    setSubmittedCode(`MND-SVC-${num}`);
  };

  return (
    <section id="layanan" className="py-20 sm:py-28 bg-[#f7f9fc] bg-civic-grid relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-700 mb-3">
              <span className="w-6 h-[2px] bg-teal-600 rounded-full" />
              Layanan Publik Satu Pintu
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0b2545] tracking-tight leading-[1.12]">
              Urus Keperluan Warga{" "}
              <span className="font-serif italic font-normal text-teal-700">
                Lebih Cepat & Transparan
              </span>
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Seluruh layanan utama Pemerintah Kota Manado kini dirancang ringkas, jelas biayanya,
              dan terintegrasi pembayaran nontunai QRIS.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs font-medium text-slate-500 bg-white border border-slate-200/80 rounded-2xl px-4 py-3 shadow-xs self-start lg:self-auto">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <span>
              Klik kartu layanan untuk melihat <strong className="text-[#0b2545]">syarat</strong>{" "}
              & ambil <strong className="text-[#0b2545]">antrean digital</strong>
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer border",
                activeCategory === cat
                  ? "bg-[#0b2545] text-white border-[#0b2545] shadow-md shadow-[#0b2545]/15"
                  : "bg-white text-slate-600 border-slate-200 hover:border-teal-500/50 hover:text-[#0b2545]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Service Cards Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.button
                key={service.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.24) }}
                onClick={() => onSelectService(service)}
                className="group text-left bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-teal-500/50 shadow-[0_2px_12px_rgba(11,37,69,0.03)] hover:shadow-[0_18px_40px_rgba(11,37,69,0.09)] transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0b2545] to-[#164273] text-white flex items-center justify-center shadow-sm group-hover:from-teal-600 group-hover:to-teal-500 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={cn(
                        "text-[11px] font-bold px-2.5 py-1 rounded-full border",
                        service.status === "Terintegrasi QRIS"
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-teal-50 text-teal-700 border-teal-200"
                      )}
                    >
                      {service.status}
                    </span>
                  </div>

                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    {service.agency}
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0b2545] group-hover:text-teal-700 transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3 text-slate-500">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-teal-600" />
                      {service.sla}
                    </span>
                    <span className="font-semibold text-[#0b2545]">{service.fee}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-bold text-teal-700 group-hover:translate-x-0.5 transition-transform">
                    Detail
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Service Detail & Online Registration Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[#051426]/70 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedService.title}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#0b2545] text-white p-6 sm:p-7 relative">
              <button
                type="button"
                onClick={handleCloseModal}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Tutup detail layanan"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-1.5">
                {selectedService.agency} · {selectedService.category}
              </div>
              <h3 className="text-2xl font-extrabold pr-10">{selectedService.title}</h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {selectedService.shortDesc}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 font-semibold">
                  Estimasi: {selectedService.sla}
                </span>
                <span className="px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200 font-semibold">
                  Biaya: {selectedService.fee}
                </span>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Persyaratan Utama
                  </h4>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {selectedService.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Alur Proses Digital
                  </h4>
                  <ol className="space-y-2.5 text-sm text-slate-700">
                    {selectedService.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#0b2545] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Quick Online Registration Demo */}
              <div className="pt-5 border-t border-slate-200">
                {submittedCode ? (
                  <div className="bg-teal-50 border border-teal-200 rounded-2xl p-5 text-center">
                    <CheckCircle2 className="w-10 h-10 text-teal-600 mx-auto mb-2" />
                    <div className="text-sm font-bold text-[#0b2545]">
                      Permohonan / Antrean Digital Berhasil Dibuat!
                    </div>
                    <div className="mt-2 inline-block px-4 py-1.5 rounded-xl bg-white border border-teal-200 font-mono text-base font-extrabold text-teal-700">
                      {submittedCode}
                    </div>
                    <p className="mt-2 text-xs text-slate-600">
                      Simpan kode ini untuk melacak status layanan Anda melalui WhatsApp resmi{" "}
                      {selectedService.agency}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleApplySubmit} className="space-y-3">
                    <div className="text-sm font-bold text-[#0b2545]">
                      Ambil Nomor Antrean / Ajukan Online Sekarang
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="Nama Lengkap sesuai KTP"
                        className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-teal-600"
                      />
                      <input
                        type="tel"
                        required
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        placeholder="No. WhatsApp (08xx...)"
                        className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-teal-600"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm transition-colors cursor-pointer"
                    >
                      Terbitkan Kode Layanan Digital
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
