import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { MOCKUP_ITEMS, type MockupItem } from '../data/mockups';

interface OrderContactSectionProps {
  preselectedItem: MockupItem | null;
}

interface SubmittedOrder {
  orderCode: string;
  customerName: string;
  contactInfo: string;
  orderType: string;
  productTitle: string;
  quantity: number;
  totalFormatted: string;
}

const STUDIO_WHATSAPP_NUMBER = '625746983982';
const STUDIO_WHATSAPP_DISPLAY = '+62 5746983982';
const STUDIO_EMAIL = 'pentastudio3@gmail.com';

function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export const OrderContactSection: React.FC<OrderContactSectionProps> = ({
  preselectedItem,
}) => {
  const [orderType, setOrderType] = useState<'produk' | 'kustom' | 'lisensi'>('produk');
  const [selectedProductId, setSelectedProductId] = useState<string>(MOCKUP_ITEMS[0].id);
  const [quantity, setQuantity] = useState<number>(1);
  const [customerName, setCustomerName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);
  const [copiedField, setCopiedField] = useState<'wa' | 'email' | null>(null);

  useEffect(() => {
    if (preselectedItem) {
      setOrderType('produk');
      setSelectedProductId(preselectedItem.id);
      setSubmittedOrder(null);
    }
  }, [preselectedItem]);

  const selectedProduct = useMemo(
    () => MOCKUP_ITEMS.find((item) => item.id === selectedProductId) ?? MOCKUP_ITEMS[0],
    [selectedProductId]
  );

  const unitPrice = selectedProduct.price;
  const totalAmount = orderType === 'produk' ? unitPrice * quantity : 0;

  const handleCopy = (value: string, field: 'wa' | 'email') => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  const buildWhatsAppLink = () => {
    const productLine =
      orderType === 'produk'
        ? `Produk: ${selectedProduct.title} (${quantity}x · ${formatRupiah(totalAmount)})`
        : orderType === 'kustom'
          ? 'Layanan: Pembuatan Mockup & Branding Kustom'
          : 'Layanan: Paket Akses Pro & Lisensi Agensi';

    const lines = [
      'Halo Pentastudio, saya ingin memesan / menghubungi tim:',
      productLine,
      customerName ? `Nama: ${customerName}` : '',
      contactInfo ? `Kontak: ${contactInfo}` : '',
      notes ? `Catatan: ${notes}` : '',
    ].filter(Boolean);

    return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!customerName.trim()) {
      setFormError('Masukkan nama lengkap atau nama studio Anda.');
      return;
    }
    if (!contactInfo.trim() || contactInfo.trim().length < 6) {
      setFormError('Masukkan nomor WhatsApp atau alamat email yang dapat dihubungi.');
      return;
    }

    const orderCode = `PS-${Math.floor(1000 + Math.random() * 9000)}`;
    const productTitle =
      orderType === 'produk'
        ? selectedProduct.title
        : orderType === 'kustom'
          ? 'Jasa Mockup & Identitas Kustom'
          : 'Paket Akses Pro & Lisensi Tim';

    setSubmittedOrder({
      orderCode,
      customerName: customerName.trim(),
      contactInfo: contactInfo.trim(),
      orderType,
      productTitle,
      quantity: orderType === 'produk' ? quantity : 1,
      totalFormatted: orderType === 'produk' ? formatRupiah(totalAmount) : 'Menunggu Penawaran',
    });
    setNotes('');
  };

  return (
    <section id="pesan-hubungi" className="border-t border-gray-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Channels */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#1D4ED8]">Pemesanan &amp; Kontak</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111827] text-balance">
                Pesan mockup atau hubungi tim Pentastudio
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-600">
                Siap memesan aset produk, cetak merchandise dengan logo Anda, atau butuh konsultasi
                kebutuhan agensi? Hubungi kami langsung atau kirim formulir pemesanan di samping.
              </p>
            </div>

            <div className="space-y-4 border-t border-gray-200 pt-6">
              {/* WhatsApp */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-gray-50/80 p-4">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#111827]">
                      WhatsApp Pemesanan &amp; CS
                    </p>
                    <a
                      href={`https://wa.me/${STUDIO_WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-0.5 inline-block font-mono text-sm font-medium text-gray-700 hover:text-[#1D4ED8]"
                    >
                      {STUDIO_WHATSAPP_DISPLAY}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(STUDIO_WHATSAPP_DISPLAY, 'wa')}
                  aria-label="Salin nomor WhatsApp"
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 hover:text-[#111827] cursor-pointer"
                >
                  {copiedField === 'wa' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1D4ED8]" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              {/* Email */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-gray-50/80 p-4">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#111827]">Email Resmi Studio</p>
                    <a
                      href={`mailto:${STUDIO_EMAIL}`}
                      className="mt-0.5 inline-block font-mono text-sm font-medium text-gray-700 hover:text-[#1D4ED8]"
                    >
                      {STUDIO_EMAIL}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(STUDIO_EMAIL, 'email')}
                  aria-label="Salin alamat email"
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 hover:text-[#111827] cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1D4ED8]" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              {/* Studio Address */}
              <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50/80 p-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#111827]">
                    Workshop &amp; Studio Pentastudio
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-gray-600">
                    SMKN 4 PPU · Senin–Jumat, buka pukul 08.30–01.00
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Order & Inquiry Form */}
          <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-6 sm:p-8 lg:col-span-7">
            {submittedOrder ? (
              <div className="space-y-5 rounded-xl border border-blue-200 bg-white p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Pesanan #{submittedOrder.orderCode} Diterima</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#111827]">
                  Terima kasih, {submittedOrder.customerName}
                </h3>
                <p className="text-sm text-gray-600">
                  Ringkasan pesanan Anda telah tercatat. Tim Pentastudio akan segera menghubungi{' '}
                  <span className="font-mono font-medium text-[#111827]">
                    {submittedOrder.contactInfo}
                  </span>{' '}
                  untuk konfirmasi pembayaran dan pengiriman file.
                </p>

                <dl className="grid grid-cols-1 gap-3 border-t border-b border-gray-200 py-4 text-xs sm:grid-cols-3">
                  <div>
                    <dt className="text-gray-500">Item Dipilih</dt>
                    <dd className="mt-0.5 font-semibold text-[#111827]">
                      {submittedOrder.productTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-gray-500">Jumlah</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#111827] tabular-nums">
                      {submittedOrder.quantity} pcs
                    </dd>
                  </div>
                  <div>
                    <dt className="text-gray-500">Estimasi Total</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#1D4ED8] tabular-nums">
                      {submittedOrder.totalFormatted}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#111827] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Konfirmasi Cepat via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedOrder(null)}
                    className="rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:bg-gray-50 cursor-pointer"
                  >
                    Buat Pesanan Baru
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
                  <h3 className="font-display text-lg font-bold text-[#111827]">
                    Formulir Pemesanan &amp; Konsultasi
                  </h3>
                  <div className="flex items-center gap-1 rounded-xl border border-gray-200 bg-gray-100 p-1">
                    {(
                      [
                        { id: 'produk', label: 'Pesan Produk' },
                        { id: 'kustom', label: 'Mockup Kustom' },
                        { id: 'lisensi', label: 'Paket Agensi' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setOrderType(tab.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          orderType === tab.id
                            ? 'bg-white text-[#111827] shadow-xs'
                            : 'text-gray-600 hover:text-[#111827]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {orderType === 'produk' && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-9">
                      <label
                        htmlFor="order-product"
                        className="block text-xs font-semibold text-gray-700"
                      >
                        Pilih Produk Katalog
                      </label>
                      <select
                        id="order-product"
                        value={selectedProductId}
                        onChange={(e) => setSelectedProductId(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm text-[#111827] focus:border-[#1D4ED8] focus:outline-none"
                      >
                        {MOCKUP_ITEMS.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.title} — {item.priceFormatted}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-3">
                      <label
                        htmlFor="order-qty"
                        className="block text-xs font-semibold text-gray-700"
                      >
                        Jumlah
                      </label>
                      <input
                        id="order-qty"
                        type="number"
                        min={1}
                        max={500}
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                        className="mt-1.5 h-11 w-full rounded-xl border border-gray-200 bg-white px-3 font-mono text-sm text-[#111827] tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="block text-xs font-semibold text-gray-700"
                    >
                      Nama Lengkap / Studio
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Contoh: Raka Pratama"
                      className="mt-1.5 h-11 w-full rounded-xl border border-gray-200 bg-white px-3.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-contact"
                      className="block text-xs font-semibold text-gray-700"
                    >
                      Nomor WhatsApp atau Email
                    </label>
                    <input
                      id="order-contact"
                      type="text"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="0812xxxx atau nama@email.com"
                      className="mt-1.5 h-11 w-full rounded-xl border border-gray-200 bg-white px-3.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-xs font-semibold text-gray-700"
                  >
                    Catatan Desain, Ukuran, atau Pertanyaan
                  </label>
                  <textarea
                    id="order-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tuliskan kebutuhan warna, penempatan logo, atau pertanyaan Anda..."
                    className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white p-3.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {formError}
                  </p>
                )}

                <div className="flex flex-col justify-between gap-4 border-t border-gray-200 pt-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs text-gray-500">
                      {orderType === 'produk' ? 'Estimasi Subtotal' : 'Status Penawaran'}
                    </p>
                    <p className="font-mono text-lg font-bold text-[#111827] tabular-nums">
                      {orderType === 'produk' ? formatRupiah(totalAmount) : 'Konsultasi Gratis'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-3 text-xs font-semibold text-[#111827] transition-colors hover:border-gray-400 hover:bg-gray-50 whitespace-nowrap shrink-0"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                      <span>Chat WhatsApp</span>
                    </a>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Kirim Pesanan</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
