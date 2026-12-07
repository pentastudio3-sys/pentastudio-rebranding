import React, { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

interface DocumentationItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl: string;
  fit: 'cover' | 'contain';
  frameBgClass: string;
  spanClass: string;
}

const DOCUMENTATION_ITEMS: DocumentationItem[] = [
  {
    id: 'doc-booth-penjualan',
    title: 'Dokumentasi Penjualan Booth SMKN 4 PPU',
    category: 'Kegiatan Lapangan',
    caption:
      'Aktivitas pemasaran langsung produk kuliner dengan kemasan berlabel dan media promosi hasil karya tim Penta Studio.',
    imageUrl: assetUrl('/assets/aistudio/WhatsApp_Image_2026-12-02_at_2.18.10_PM_dae6ddf6.jpeg'),
    fit: 'cover',
    frameBgClass: 'bg-gray-100',
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'doc-produksi-risol',
    title: 'Dokumentasi Kemasan & Produk Siap Jual',
    category: 'Produksi Produk',
    caption:
      'Hasil pengemasan higienis puluhan porsi Risol Mayo dan Risol Ayam Suir sebelum dipasarkan di area sekolah.',
    imageUrl: assetUrl('/assets/aistudio/WhatsApp_Image_2026-12-02_at_2.18.36_PM_d3d9e686.jpeg'),
    fit: 'cover',
    frameBgClass: 'bg-gray-100',
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'doc-stiker-cemillicios',
    title: 'Desain Stiker Label Cemillicios',
    category: 'Stiker & Kemasan',
    caption:
      'Stiker kemasan bulat custom Cemillicios lengkap dengan identitas Instagram @pentaastudioo dan kontak pemesanan.',
    imageUrl: assetUrl('/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.16.57_PM_ae78de31.jpeg'),
    fit: 'contain',
    frameBgClass: 'bg-black',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'doc-poster-risol-ayam',
    title: 'Poster Promosi Risol Ayam Suir',
    category: 'Desain Promosi',
    caption:
      'Desain poster promosi Risol Ayam Suir untuk pemesanan di depan Lab DKV SMKN 4 Penajam Paser Utara.',
    imageUrl: assetUrl('/assets/aistudio/WhatsApp_Image_2026-12-02_at_3.41.39_PM__2__64768101.jpeg'),
    fit: 'contain',
    frameBgClass: 'bg-[#4B0808]',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'doc-poster-risol-mayo',
    title: 'Poster Promosi Risol Mayo',
    category: 'Desain Promosi',
    caption:
      'Desain poster promosi Risol Mayo dengan informasi harga paket dan lokasi pengambilan depan Lab DKV.',
    imageUrl: assetUrl('/assets/aistudio/WhatsApp_Image_2026-12-02_at_3.41.39_PM__3__94c024c8.jpeg'),
    fit: 'contain',
    frameBgClass: 'bg-[#4B0808]',
    spanClass: 'lg:col-span-4',
  },
];

export const DocumentationSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<DocumentationItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section id="dokumentasi" className="border-t border-gray-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8]">Dokumentasi Studio</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Dokumentasi Proyek &amp; Karya Nyata
            </h2>
          </div>
          <p className="font-mono text-xs text-gray-500 tabular-nums">
            05 Dokumentasi Terkurasi · SMKN 4 PPU
          </p>
        </div>

        {/* Balanced 12-Column Bento Gallery */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {DOCUMENTATION_ITEMS.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`group flex cursor-pointer flex-col justify-between rounded-xl border border-gray-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-sm ${item.spanClass}`}
            >
              <div>
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden rounded-lg ${item.frameBgClass}`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                      item.fit === 'contain' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedItem(item);
                    }}
                    aria-label={`Perbesar ${item.title}`}
                    className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#111827]/80 text-white opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-3.5 text-xs font-medium text-gray-500">{item.category}</p>
                <h3 className="mt-1 font-display text-base font-semibold text-[#111827] transition-colors group-hover:text-[#1D4ED8]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-600">{item.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Tutup pratinjau dokumentasi"
              className="absolute top-4 right-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 hover:text-[#111827] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl ${selectedItem.frameBgClass}`}
            >
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                className="h-full w-full object-contain"
              />
            </div>

            <p className="mt-4 text-xs font-medium text-[#1D4ED8]">{selectedItem.category}</p>
            <h3
              id="doc-lightbox-title"
              className="mt-1 font-display text-xl font-bold text-[#111827]"
            >
              {selectedItem.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{selectedItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};
