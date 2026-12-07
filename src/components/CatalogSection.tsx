import React, { useMemo, useState } from 'react';
import { Eye, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  MOCKUP_ITEMS,
  type MockupCategory,
  type MockupItem,
} from '../data/mockups';
import { MockupPreviewVisual } from './MockupPreviewVisual';

interface CatalogSectionProps {
  activeCategory: MockupCategory;
  onCategoryChange: (category: MockupCategory) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectMockup: (item: MockupItem) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onSelectMockup,
}) => {
  const [planFilter, setPlanFilter] = useState<'Semua' | 'Gratis' | 'Pro'>('Semua');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MOCKUP_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'Semua' || item.category === activeCategory;
      const matchesPlan = planFilter === 'Semua' || item.plan === planFilter;
      const matchesQuery =
        q.length === 0 ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.formats.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesPlan && matchesQuery;
    });
  }, [activeCategory, planFilter, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<MockupCategory, number> = {
      Semua: MOCKUP_ITEMS.length,
      Kaos: 0,
      'Gelas Mug': 0,
      Topi: 0,
      'ID Card': 0,
      Logo: 0,
    };
    for (const item of MOCKUP_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const handleResetFilters = () => {
    onCategoryChange('Semua');
    setPlanFilter('Semua');
    onSearchChange('');
  };

  return (
    <section id="katalog" className="border-t border-gray-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-gray-500">Katalog Produk</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Eksplorasi Koleksi Mockup Studio
            </h2>
          </div>
          <p className="font-mono text-xs text-gray-500 tabular-nums">
            Menampilkan {filteredItems.length} dari {MOCKUP_ITEMS.length} aset terkurasi
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori mockup"
            className="flex items-center gap-1 overflow-x-auto rounded-xl border border-gray-200 bg-gray-100 p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8] ${
                    isActive
                      ? 'bg-white text-[#111827] shadow-xs'
                      : 'text-gray-600 hover:text-[#111827]'
                  }`}
                >
                  {category}{' '}
                  <span
                    className={`ml-1 font-mono text-[11px] font-normal tabular-nums ${
                      isActive ? 'text-gray-500' : 'text-gray-400'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right controls: Plan Segmented Filter + Compact Search */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-xl border border-gray-200 bg-gray-100 p-1">
              {(['Semua', 'Gratis', 'Pro'] as const).map((plan) => (
                <button
                  key={plan}
                  type="button"
                  onClick={() => setPlanFilter(plan)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    planFilter === plan
                      ? 'bg-white text-[#111827] shadow-xs'
                      : 'text-gray-600 hover:text-[#111827]'
                  }`}
                >
                  {plan === 'Semua' ? 'Semua Akses' : plan}
                </button>
              ))}
            </div>

            <div className="relative flex-1 sm:w-56 sm:flex-none">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-gray-400"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Filter kata kunci katalog"
                placeholder="Filter nama aset..."
                className="h-9 w-full rounded-lg border border-gray-200 bg-white pr-8 pl-8 text-xs text-[#111827] placeholder:text-gray-400 focus:border-[#1D4ED8] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Hapus pencarian"
                  className="absolute top-1/2 right-2 -translate-y-1/2 text-gray-400 hover:text-[#111827] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 3-Column Bento Product Grid */}
        {filteredItems.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              return (
                <article
                  key={item.id}
                  onClick={() => onSelectMockup(item)}
                  className="group flex cursor-pointer flex-col justify-between rounded-xl border border-gray-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-sm"
                >
                  <div>
                    {/* 4:3 Media Frame */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-gray-100">
                      <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                        <MockupPreviewVisual item={item} />
                      </div>

                      {/* Quick Preview Overlay Button */}
                      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-end opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectMockup(item);
                          }}
                          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-lg bg-[#111827]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-[#1D4ED8] cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Pratinjau Cepat</span>
                        </button>
                      </div>
                    </div>

                    {/* Clean Zero-Pill Metadata Row */}
                    <div className="mt-4 flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5 text-gray-500">
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.formats}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="mt-1.5 font-display text-base font-semibold text-[#111827] transition-colors group-hover:text-[#1D4ED8]">
                      {item.title}
                    </h3>
                  </div>

                  {/* Individual Price + Tabular Resolution Footer */}
                  <div className="mt-4 flex items-baseline justify-between border-t border-gray-100 pt-3">
                    <span className="font-mono text-sm font-semibold text-[#111827] tabular-nums">
                      {item.price === 0 ? 'Gratis · Rp 0' : item.priceFormatted}
                    </span>
                    <span className="font-mono text-xs text-gray-500 tabular-nums">
                      {item.dimensions} · {item.fileSize}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-gray-200 bg-gray-50 px-6 py-14 text-center">
            <p className="font-display text-lg font-semibold text-[#111827]">
              Tidak ada mockup yang sesuai dengan filter Anda
            </p>
            <p className="mt-1.5 text-sm text-gray-600">
              Coba ubah kata kunci pencarian atau tampilkan semua kategori produk.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex items-center rounded-lg bg-[#111827] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              Reset Filter Katalog
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
