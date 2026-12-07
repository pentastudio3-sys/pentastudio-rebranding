import React, { useState } from 'react';
import { Check, ShieldCheck } from 'lucide-react';

interface PricingSectionProps {
  onFilterFreebies: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onFilterFreebies }) => {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [selectedPlanMessage, setSelectedPlanMessage] = useState<string | null>(null);
  const [proEmail, setProEmail] = useState('');
  const [showProModal, setShowProModal] = useState(false);

  const proPrice = billing === 'annual' ? 'Rp 119.000' : 'Rp 149.000';

  const handleProSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proEmail.trim() || !proEmail.includes('@')) return;
    setShowProModal(false);
    setSelectedPlanMessage(
      `Tautan akses Pro (${billing === 'annual' ? 'Tahunan' : 'Bulanan'}) telah dikirim ke ${proEmail}.`
    );
    setProEmail('');
  };

  return (
    <section id="harga" className="border-t border-gray-200 bg-[#F9FAFB] py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header + Billing Toggle */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-gray-500">Paket Akses</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Mulai gratis atau buka seluruh katalog Pro
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 self-start rounded-xl bg-gray-200/75 p-1">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                billing === 'monthly'
                  ? 'bg-white text-[#111827] shadow-xs'
                  : 'text-gray-600 hover:text-[#111827]'
              }`}
            >
              Bulanan
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                billing === 'annual'
                  ? 'bg-white text-[#111827] shadow-xs'
                  : 'text-gray-600 hover:text-[#111827]'
              }`}
            >
              Tahunan (Hemat 20%)
            </button>
          </div>
        </div>

        {/* Two Pricing Tiers */}
        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {/* Freebies Tier */}
          <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-7 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-[#111827]">
                  Unduh Gratis (Freebies)
                </h3>
                <span className="text-xs font-semibold text-[#EA580C]">Tanpa Kartu Kredit</span>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                Untuk desainer lepas dan mahasiswa yang ingin menguji kualitas file PSD Smart Object
                Pentastudio secara langsung.
              </p>

              <div className="mt-6 flex items-baseline gap-2 border-b border-gray-100 pb-6">
                <span className="font-mono text-3xl font-bold tracking-tight text-[#111827] tabular-nums">
                  Rp 0
                </span>
                <span className="text-xs text-gray-500">/ selamanya</span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#111827]" aria-hidden="true" />
                  <span>Akses 24+ mockup Freebies pilihan (Kaos, Mug, ID Card, Topi)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#111827]" aria-hidden="true" />
                  <span>Format PSD Smart Object &amp; PNG resolusi 4000 × 3000 px</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#111827]" aria-hidden="true" />
                  <span>Bebas digunakan untuk portofolio pribadi &amp; presentasi pitch</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={onFilterFreebies}
              className="mt-8 w-full rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#111827] hover:bg-gray-50 cursor-pointer"
            >
              Lihat Koleksi Gratis
            </button>
          </div>

          {/* Pro Unlimited Tier */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#111827] bg-[#111827] p-7 text-white sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-white">
                  Akses Pro Tanpa Batas
                </h3>
                <span className="text-xs font-semibold text-[#60A5FA]">Untuk Studio &amp; Agensi</span>
              </div>
              <p className="mt-2 text-sm text-gray-300">
                Akses penuh seluruh 120+ mockup 4K, rilis mingguan terbaru, dan lisensi komersial
                tanpa batas untuk proyek klien.
              </p>

              <div className="mt-6 flex items-baseline gap-2 border-b border-white/15 pb-6">
                <span className="font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                  {proPrice}
                </span>
                <span className="text-xs text-gray-400">
                  / bulan {billing === 'annual' ? '(dibayar per tahun)' : ''}
                </span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-gray-200">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <span>Unduh tanpa batas seluruh 120+ mockup PSD 4K di 5 kategori</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <span>Efek tambahan: Foil 3D, Blind Deboss, dan Embroidery Action</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <span>Lisensi Komersial Penuh untuk proyek klien tanpa batas &amp; tanpa atribusi</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => setShowProModal(true)}
              className="mt-8 w-full rounded-xl bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] cursor-pointer"
            >
              Aktifkan Akses Pro
            </button>
          </div>
        </div>

        {selectedPlanMessage && (
          <div
            role="status"
            className="mt-6 rounded-xl border border-blue-200 bg-blue-50 px-5 py-3.5 text-sm font-medium text-[#1E40AF]"
          >
            {selectedPlanMessage}
          </div>
        )}

        {/* Commercial License Info Section */}
        <div
          id="lisensi"
          className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
                <ShieldCheck className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>Lisensi Penggunaan Komersial</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-[#111827]">
                Hak pakai jelas untuk desainer dan studio
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 text-xs leading-relaxed text-gray-600 sm:grid-cols-2 lg:col-span-7">
              <div>
                <p className="font-semibold text-[#111827]">Diizinkan</p>
                <p className="mt-1">
                  Proyek komersial klien, presentasi brand guidelines, kampanye media sosial, toko
                  online, dan portofolio agensi tanpa perlu mencantumkan atribusi.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#111827]">Tidak Diizinkan</p>
                <p className="mt-1">
                  Menjual kembali, mendistribusikan ulang, atau membagikan file PSD Smart Object
                  mentah Pentastudio di marketplace aset digital lain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pro Activation Dialog */}
      {showProModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pro-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setShowProModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="pro-modal-title" className="font-display text-xl font-bold text-[#111827]">
              Aktifkan Akses Pro Pentastudio
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Paket {billing === 'annual' ? 'Tahunan' : 'Bulanan'} ({proPrice}/bulan). Masukkan
              email studio atau pribadi Anda untuk menerima tautan unduhan seluruh katalog.
            </p>
            <form onSubmit={handleProSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="pro-email" className="block text-xs font-semibold text-gray-700">
                  Alamat Email
                </label>
                <input
                  id="pro-email"
                  type="email"
                  required
                  value={proEmail}
                  onChange={(e) => setProEmail(e.target.value)}
                  placeholder="nama@studioanda.com"
                  className="mt-1.5 h-11 w-full rounded-xl border border-gray-300 px-3.5 text-sm text-[#111827] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowProModal(false)}
                  className="rounded-lg px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
                >
                  Lanjutkan Aktivasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
