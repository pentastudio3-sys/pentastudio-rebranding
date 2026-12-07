import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { PENTASTUDIO_LOGO_URL, type MockupCategory } from '../data/mockups';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onExploreCatalog: (category?: MockupCategory) => void;
  onJumpToStudio: () => void;
}

const QUICK_CATEGORIES: Exclude<MockupCategory, 'Semua'>[] = [
  'Kaos',
  'Gelas Mug',
  'Topi',
  'ID Card',
  'Logo',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchQuery,
  onSearchChange,
  onExploreCatalog,
  onJumpToStudio,
}) => {
  const [imgError, setImgError] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onExploreCatalog('Semua');
  };

  return (
    <section id="top" className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 pt-10 pb-10 sm:px-6 lg:px-8 lg:pt-14 lg:pb-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline, Copywriting, Search & Primary CTA */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-gray-500">
                Studio Aset Digital · PSD Smart Object &amp; PNG 4K
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-[#111827] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', lineHeight: 1.08 }}
              >
                Penta Studio adalah tempat custom terbaik dan tercepat
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600">
                Koleksi mockup fotografi studio untuk kaos, gelas mug keramik, topi, ID card, dan
                logo emboss. Siap pakai dengan Smart Object 1-klik agar setiap pitch klien tampil
                meyakinkan.
              </p>
            </div>

            <div className="space-y-4">
              {/* Quick Search Bar */}
              <form onSubmit={handleSearchSubmit} className="relative max-w-xl">
                <label htmlFor="hero-mockup-search" className="sr-only">
                  Cari mockup desain
                </label>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-gray-400"
                />
                <input
                  id="hero-mockup-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Cari mockup mug, kaos oversize, topi, atau ID card..."
                  className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50/80 pr-28 pl-11 text-sm text-[#111827] placeholder:text-gray-400 transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute top-1.5 right-1.5 inline-flex h-9 items-center rounded-lg bg-[#111827] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
                >
                  Cari
                </button>
              </form>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-5 pt-1">
                <button
                  type="button"
                  onClick={() => onExploreCatalog('Semua')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
                >
                  <span>Jelajahi Mockup</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onJumpToStudio}
                  className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#111827] whitespace-nowrap shrink-0 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:decoration-[#1D4ED8] cursor-pointer"
                >
                  Coba Upload Logo Langsung
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Studio Brand Showcase & Filosofi Logo */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white">
              {!imgError ? (
                <img
                  src={PENTASTUDIO_LOGO_URL}
                  alt="Logo resmi Penta Studio"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="studio-grid-bg h-44 w-full object-contain object-center px-8 py-6 sm:h-48"
                />
              ) : (
                <div className="flex h-44 w-full items-center justify-center bg-gray-50 p-8 text-center sm:h-48">
                  <p className="font-display text-lg font-semibold text-gray-800">
                    Koleksi Studio Pentastudio · Mug, Kaos, Topi, ID Card &amp; Logo
                  </p>
                </div>
              )}

              {/* Filosofi Logo */}
              <div className="border-t border-gray-200 bg-white px-5 py-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-sm font-bold text-[#111827]">
                    Filosofi Logo Penta Studio
                  </h2>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-gray-500">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2.5 w-2.5 rounded-xs bg-[#125272]"
                    />
                    #125272
                  </span>
                </div>

                <dl className="mt-2.5 space-y-2 text-xs leading-relaxed text-gray-600">
                  <div>
                    <dt className="inline font-semibold text-[#111827]">Monogram P &amp; S: </dt>
                    <dd className="inline">
                      Paduan huruf P dan S membentuk siluet ekspresif yang melambangkan
                      kreativitas, keterpaduan ide, dan ketelitian desain.
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#111827]">Lengkung Dinamis: </dt>
                    <dd className="inline">
                      Garis lengkung mencerminkan kecepatan produksi serta fleksibilitas custom
                      pada beragam media cetak.
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#111827]">
                      Warna Biru Petrol &amp; Tipografi Tegas:{' '}
                    </dt>
                    <dd className="inline">
                      Menghadirkan kesan profesional, tepercaya, dan kualitas hasil cetak yang
                      tajam serta presisi.
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Bottom quick category filter triggers */}
              <div className="border-t border-gray-200 bg-gray-50 px-5 py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-gray-600">
                    Koleksi Terkurasi · Pilih Kategori
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {QUICK_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => onExploreCatalog(cat)}
                        className="rounded-md border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-[#111827] transition-colors hover:border-[#111827] hover:bg-[#111827] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Studio Proof Strip below Hero Split */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-gray-200 pt-8 md:grid-cols-4">
          <div>
            <p className="font-mono text-2xl font-medium tracking-tight text-[#111827] tabular-nums">
              120+
            </p>
            <p className="mt-1 text-xs text-gray-500">Template Mockup PSD &amp; PNG</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium tracking-tight text-[#111827] tabular-nums">
              4000 px
            </p>
            <p className="mt-1 text-xs text-gray-500">Resolusi Studio 300 DPI</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium tracking-tight text-[#111827] tabular-nums">
              5 Kategori
            </p>
            <p className="mt-1 text-xs text-gray-500">Kaos, Mug, Topi, ID Card, Logo</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium tracking-tight text-[#111827] tabular-nums">
              100%
            </p>
            <p className="mt-1 text-xs text-gray-500">Lisensi Penggunaan Komersial</p>
          </div>
        </div>
      </div>
    </section>
  );
};
