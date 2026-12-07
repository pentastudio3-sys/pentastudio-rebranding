import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-gray-200 bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-[-0.03em] text-[#111827]"
            >
              PENTASTUDIO
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-600">
              Platform penyedia mockup studio 4K untuk desainer identitas merek, agensi kreatif,
              dan tim produk di Indonesia maupun global.
            </p>
            <p className="mt-4 font-mono text-xs text-gray-500">
              pentastudio3@gmail.com · SMKN 4 PPU
            </p>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            <div>
              <p className="text-xs font-semibold text-[#111827]">Navigasi</p>
              <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
                <li>
                  <a href="#katalog" className="hover:text-[#111827] transition-colors">
                    Katalog Mockup
                  </a>
                </li>
                <li>
                  <a href="#keunggulan" className="hover:text-[#111827] transition-colors">
                    Keunggulan
                  </a>
                </li>
                <li>
                  <a href="#pratinjau" className="hover:text-[#111827] transition-colors">
                    Studio Pratinjau
                  </a>
                </li>
                <li>
                  <a href="#dokumentasi" className="hover:text-[#111827] transition-colors">
                    Dokumentasi
                  </a>
                </li>
                <li>
                  <a href="#tim" className="hover:text-[#111827] transition-colors">
                    Tim Studio
                  </a>
                </li>
                <li>
                  <a href="#pesan-hubungi" className="hover:text-[#111827] transition-colors">
                    Pesan &amp; Hubungi
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#111827]">Layanan</p>
              <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
                <li>
                  <a href="#katalog" className="hover:text-[#111827] transition-colors">
                    Koleksi Mockup 4K
                  </a>
                </li>
                <li>
                  <a href="#pesan-hubungi" className="hover:text-[#111827] transition-colors">
                    Mockup Kustom
                  </a>
                </li>
                <li>
                  <a href="#pesan-hubungi" className="hover:text-[#111827] transition-colors">
                    Konsultasi Agensi
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#111827]">Sosial</p>
              <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#111827] transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://behance.net"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#111827] transition-colors"
                  >
                    <span>Behance</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://dribbble.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#111827] transition-colors"
                  >
                    <span>Dribbble</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Form */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold text-[#111827]">Newsletter Studio</p>
            <p className="mt-2 text-sm text-gray-600">
              Dapatkan rilis mockup gratis bulanan dan kabar aset baru langsung ke kotak masuk Anda.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Alamat email newsletter
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="email@studioanda.com"
                className="h-11 flex-1 rounded-xl border border-gray-200 bg-white px-3.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#1D4ED8] focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 rounded-xl bg-[#111827] px-5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] cursor-pointer"
              >
                Berlangganan
              </button>
            </form>
            {error && (
              <p role="alert" className="mt-2 text-xs font-medium text-red-600">
                {error}
              </p>
            )}
            {subscribed && (
              <p
                role="status"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8]"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Terima kasih! Anda terdaftar untuk rilis Freebies berikutnya.</span>
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-gray-200 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Pentastudio. Seluruh hak cipta dilindungi.</p>
          <p>Dirancang dengan presisi grid studio · PSD Smart Object &amp; PNG 4K</p>
        </div>
      </div>
    </footer>
  );
};
