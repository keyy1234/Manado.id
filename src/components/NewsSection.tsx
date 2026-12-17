"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Calendar, Clock, ArrowUpRight, X, Newspaper } from "lucide-react";
import { NEWS_ARTICLES, type NewsArticle } from "@/data/manado";
import { cn } from "@/lib/utils";

const NEWS_CATS = ["Semua", "Pemerintahan", "Pembangunan", "Pariwisata", "Pengumuman"] as const;

interface NewsSectionProps {
  selectedArticle: NewsArticle | null;
  onSelectArticle: (article: NewsArticle | null) => void;
}

export function NewsSection({ selectedArticle, onSelectArticle }: NewsSectionProps) {
  const [activeCat, setActiveCat] = useState<(typeof NEWS_CATS)[number]>("Semua");

  const articles =
    activeCat === "Semua"
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === activeCat);

  return (
    <section id="berita" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-700 mb-3">
              <Newspaper className="w-3.5 h-3.5" />
              Kabar Resmi & Pengumuman
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0b2545] tracking-tight leading-[1.12]">
              Berita Terbaru{" "}
              <span className="font-serif italic font-normal text-teal-700">
                Pemerintah Kota Manado
              </span>
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {NEWS_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={cn(
                  "px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition-all cursor-pointer",
                  activeCat === cat
                    ? "bg-[#0b2545] text-white border-[#0b2545]"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:border-teal-500/50"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Layout: Featured Story + Symmetrical 3-Column Row */}
        {activeCat === "Semua" && articles.length >= 4 ? (
          <div className="space-y-6">
            {/* Featured Top Article */}
            <article
              onClick={() => onSelectArticle(articles[0])}
              className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-slate-200/80 hover:border-teal-500/50 shadow-xs hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="relative lg:col-span-6 min-h-[260px] sm:min-h-[320px] overflow-hidden bg-slate-100">
                <Image
                  src={articles[0].image}
                  alt={articles[0].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-teal-500 text-[#051426] text-[11px] font-extrabold">
                    Berita Utama
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#051426]/80 backdrop-blur-md text-white text-[11px] font-bold">
                    {articles[0].category}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-slate-400 font-medium mb-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {articles[0].date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {articles[0].readTime}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#0b2545] group-hover:text-teal-700 transition-colors leading-snug">
                    {articles[0].title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {articles[0].excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-500 font-semibold">{articles[0].author}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-teal-700">
                    Baca Selengkapnya <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </article>

            {/* 3 Symmetrical Secondary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {articles.slice(1).map((article) => (
                <article
                  key={article.id}
                  onClick={() => onSelectArticle(article)}
                  className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-slate-200/80 hover:border-teal-500/50 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative w-full h-48 overflow-hidden bg-slate-100">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-[#051426]/80 backdrop-blur-md text-white text-[11px] font-bold">
                        {article.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium mb-2.5">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" /> {article.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {article.readTime}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0b2545] group-hover:text-teal-700 transition-colors leading-snug line-clamp-3">
                        {article.title}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">{article.author}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-teal-700">
                        Baca <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <article
                key={article.id}
                onClick={() => onSelectArticle(article)}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-slate-200/80 hover:border-teal-500/50 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative w-full h-48 overflow-hidden bg-slate-100">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#051426]/80 backdrop-blur-md text-white text-[11px] font-bold">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium mb-2.5">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {article.readTime}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0b2545] group-hover:text-teal-700 transition-colors leading-snug line-clamp-3">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">{article.author}</span>
                    <span className="inline-flex items-center gap-1 font-bold text-teal-700">
                      Baca <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[#051426]/75 backdrop-blur-sm"
          onClick={() => onSelectArticle(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedArticle.title}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 w-full">
              <Image
                src={selectedArticle.image}
                alt={selectedArticle.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#051426]/90 via-[#051426]/30 to-transparent" />
              <button
                type="button"
                onClick={() => onSelectArticle(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#051426]/60 hover:bg-[#051426] text-white transition-colors cursor-pointer"
                aria-label="Tutup berita"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6">
                <span className="px-3 py-1 rounded-full bg-teal-500 text-[#051426] text-xs font-extrabold">
                  {selectedArticle.category}
                </span>
                <h3 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-white leading-snug">
                  {selectedArticle.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pb-5 mb-5 border-b border-slate-100">
                <span className="font-bold text-[#0b2545]">{selectedArticle.author}</span>
                <span>{selectedArticle.date}</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                {selectedArticle.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
