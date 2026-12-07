import { useState } from 'react';
import { AdvantagesSection } from './components/AdvantagesSection';
import { CatalogSection } from './components/CatalogSection';
import { DocumentationSection } from './components/DocumentationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  InteractivePreviewStudio,
  type PreviewSurfaceKey,
} from './components/InteractivePreviewStudio';
import { Navbar } from './components/Navbar';
import { OrderContactSection } from './components/OrderContactSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { TeamSection } from './components/TeamSection';
import type { MockupCategory, MockupItem } from './data/mockups';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MockupCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMockup, setSelectedMockup] = useState<MockupItem | null>(null);
  const [orderItem, setOrderItem] = useState<MockupItem | null>(null);
  const [externalPreviewSurface, setExternalPreviewSurface] =
    useState<PreviewSurfaceKey | null>(null);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreCatalog = (category?: MockupCategory) => {
    if (category) {
      setActiveCategory(category);
    }
    scrollToElement('katalog');
  };

  const handleJumpToStudio = () => {
    scrollToElement('pratinjau');
  };

  const handleTryInStudio = (surface: PreviewSurfaceKey) => {
    setExternalPreviewSurface(surface);
    scrollToElement('pratinjau');
  };

  const handleOrderItem = (item: MockupItem) => {
    setOrderItem(item);
    scrollToElement('pesan-hubungi');
  };

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar onStartFree={() => scrollToElement('katalog')} />

      <main>
        <HeroSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onExploreCatalog={handleExploreCatalog}
          onJumpToStudio={handleJumpToStudio}
        />

        <CatalogSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectMockup={setSelectedMockup}
        />

        <AdvantagesSection />

        <InteractivePreviewStudio externalSurface={externalPreviewSurface} />

        <DocumentationSection />

        <TeamSection />

        <OrderContactSection preselectedItem={orderItem} />
      </main>

      <Footer />

      <ProductDetailModal
        item={selectedMockup}
        onClose={() => setSelectedMockup(null)}
        onTryInStudio={handleTryInStudio}
        onOrderItem={handleOrderItem}
      />
    </div>
  );
}
