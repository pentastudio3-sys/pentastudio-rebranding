import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

interface NavbarProps {
  onStartFree: () => void;
}

const NAV_LINKS = [
  { label: 'Katalog', href: '#katalog' },
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'Pratinjau', href: '#pratinjau' },
  { label: 'Dokumentasi', href: '#dokumentasi' },
  { label: 'Tim', href: '#tim' },
  { label: 'Pesan & Kontak', href: '#pesan-hubungi' },
];

export const Navbar: React.FC<NavbarProps> = ({ onStartFree }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark with monogram icon and spaced wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.02em] text-[#111827] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
        >
          <img
            src={assetUrl('/assets/pentastudio-icon.png')}
            alt="Logo Penta Studio"
            className="h-8 w-auto shrink-0 object-contain"
          />
          <span className="text-[#125272]">PENTA STUDIO</span>
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#111827] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#111827] after:transition-all after:duration-150 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartFree}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#111827] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
          >
            Mulai Gratis
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-[#111827] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-[#111827]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartFree();
              }}
              className="mt-2 w-full rounded-lg bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              Mulai Gratis
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
