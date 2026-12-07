import React, { useEffect, useState } from 'react';
import { Check, Download, Layers, ShoppingBag, Sparkles, X } from 'lucide-react';
import type { MockupItem } from '../data/mockups';
import { MockupPreviewVisual } from './MockupPreviewVisual';
import type { PreviewSurfaceKey } from './InteractivePreviewStudio';

interface ProductDetailModalProps {
  item: MockupItem | null;
  onClose: () => void;
  onTryInStudio: (surface: PreviewSurfaceKey) => void;
  onOrderItem: (item: MockupItem) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  item,
  onClose,
  onTryInStudio,
  onOrderItem,
}) => {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    setDownloaded(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const handleDownloadPackage = () => {
    const readmeText = [
      `PENTASTUDIO — MOCKUP STUDIO ASSET`,
      `====================================`,
      `Produk         : ${item.title}`,
      `Kategori       : ${item.category}`,
      `Harga Satuan   : ${item.price === 0 ? 'Gratis (Rp 0)' : item.priceFormatted}`,
      `Paket          : ${item.plan}`,
      `Format File    : ${item.formats} (Smart Object Ready)`,
      `Dimensi Piksel : ${item.dimensions} (${item.dpi})`,
      `Smart Object   : ${item.smartObjectSize}`,
      `Jumlah Layer   : ${item.layersCount} Layer Terstruktur`,
      `Ukuran Arsip   : ${item.fileSize}`,
      ``,
      `Petunjuk Penggunaan:`,
      `1. Buka file .PSD di Adobe Photoshop CC 2020 atau lebih baru.`,
      `2. Klik dua kali layer bertanda "[EDIT DESAIN ANDA]" (Smart Object).`,
      `3. Tempel logo/grafis Anda, lalu simpan (Ctrl+S / Cmd+S).`,
      `4. Lisensi: Bebas digunakan untuk proyek komersial klien.`,
    ].join('\n');

    const blob = new Blob([readmeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${item.id}-pentastudio-spec.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-mockup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white/95 text-gray-600 transition-colors hover:text-[#111827] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Visual Showcase */}
          <div className="bg-gray-100 p-6 lg:col-span-7 flex items-center justify-center">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
              <MockupPreviewVisual item={item} />
            </div>
          </div>

          {/* Right Specifications & Download Action */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>{item.category}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={`font-semibold ${
                    item.plan === 'Pro' ? 'text-[#1D4ED8]' : 'text-[#EA580C]'
                  }`}
                >
                  Akses {item.plan}
                </span>
              </div>

              <h3
                id="modal-mockup-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-[#111827]"
              >
                {item.title}
              </h3>

              {/* Individual Item Price */}
              <div className="mt-2.5 flex items-baseline gap-2.5">
                <span className="font-mono text-2xl font-bold text-[#111827] tabular-nums">
                  {item.price === 0 ? 'Gratis (Rp 0)' : item.priceFormatted}
                </span>
                {item.price > 0 && (
                  <span className="text-xs text-gray-500">atau termasuk di Paket Pro</span>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.description}</p>

              {/* Technical Spec Grid */}
              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-b border-gray-200 py-4 text-xs">
                <div>
                  <dt className="text-gray-500">Format File</dt>
                  <dd className="mt-0.5 font-mono font-medium text-[#111827]">
                    PSD Smart Object + PNG
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500">Dimensi Piksel</dt>
                  <dd className="mt-0.5 font-mono font-medium text-[#111827] tabular-nums">
                    {item.dimensions}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500">Ukuran File</dt>
                  <dd className="mt-0.5 font-mono font-medium text-[#111827] tabular-nums">
                    {item.fileSize} · {item.dpi}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500">Area Smart Object</dt>
                  <dd className="mt-0.5 font-mono font-medium text-[#111827] tabular-nums">
                    {item.smartObjectSize}
                  </dd>
                </div>
              </dl>

              {/* Highlights */}
              <ul className="mt-5 space-y-2">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs text-gray-700">
                    <Layers
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  onOrderItem(item);
                  onClose();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#111827] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800 cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Pesan Produk Ini · {item.priceFormatted}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPackage}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 cursor-pointer"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Paket Mockup Diunduh</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Mockup ({item.fileSize})</span>
                  </>
                )}
              </button>

              {item.previewSurface && (
                <button
                  type="button"
                  onClick={() => {
                    onTryInStudio(item.previewSurface!);
                    onClose();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#111827] transition-colors hover:border-gray-400 hover:bg-gray-50 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                  <span>Uji Logo Anda di Studio Pratinjau</span>
                </button>
              )}

              <p className="pt-1 text-center text-[11px] text-gray-500">
                Termasuk Lisensi Komersial Penuh · {item.layersCount} Layer Photoshop Terstruktur
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
