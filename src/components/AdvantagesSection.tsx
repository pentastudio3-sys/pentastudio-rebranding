import React from 'react';
import { STUDIO_ADVANTAGES } from '../data/mockups';

export const AdvantagesSection: React.FC = () => {
  return (
    <section id="keunggulan" className="border-t border-gray-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-gray-500">Keunggulan Pentastudio</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111827] text-balance">
              Standar produksi agensi Eropa dalam setiap file PSD.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600">
              Kami menghapus kerumitan penyesuaian perspektif manual. Setiap aset dibangun oleh
              fotografer produk dan desainer identitas merek agar Anda bisa fokus pada kualitas
              konsep visual.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-gray-200 pt-6">
              <div>
                <p className="font-mono text-xl font-medium text-[#111827] tabular-nums">
                  &lt; 30 dtk
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Waktu rata-rata memasang desain via Smart Object
                </p>
              </div>
              <div>
                <p className="font-mono text-xl font-medium text-[#111827] tabular-nums">
                  16-bit
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Kedalaman warna untuk gradasi bayangan halus
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Numbered Specifications (no card-clutter triad) */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
              {STUDIO_ADVANTAGES.map((adv) => (
                <div
                  key={adv.number}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-2">
                    <span className="font-mono text-sm font-medium text-[#1D4ED8] tabular-nums">
                      {adv.number}.
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#111827]">
                        {adv.title}
                      </h3>
                      <span className="font-mono text-xs text-gray-500 tabular-nums">
                        {adv.spec}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {adv.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
