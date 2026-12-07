import { assetUrl } from '../utils/assetUrl';

export type MockupCategory = 'Semua' | 'Kaos' | 'Gelas Mug' | 'Topi' | 'ID Card' | 'Logo';

export type VectorMockupVariant =
  | 'kaos-boxy-back'
  | 'mug-enamel-duo'
  | 'topi-trucker-mesh'
  | 'idcard-acrylic'
  | 'logo-brass-seal';

export interface LogoPlacementConfig {
  leftPct: number;
  topPct: number;
  widthPct: number;
  rotateDeg: number;
  skewYDeg?: number;
  variant: 'teal' | 'white' | 'deboss';
  opacity?: number;
}

export interface MockupItem {
  id: string;
  title: string;
  category: Exclude<MockupCategory, 'Semua'>;
  plan: 'Gratis' | 'Pro';
  price: number;
  priceFormatted: string;
  formats: string;
  dimensions: string;
  dpi: string;
  fileSize: string;
  layersCount: number;
  smartObjectSize: string;
  imageUrl?: string;
  logoPlacement?: LogoPlacementConfig;
  vectorVariant?: VectorMockupVariant;
  previewSurface?: 'kaos' | 'mug' | 'topi' | 'idcard';
  description: string;
  highlights: string[];
}

export const HERO_COLLAGE_IMAGE = assetUrl(
  '/assets/aistudio/WhatsApp_Image_2026-10-19_at_10.47.18_AM__1__d9f77c45.jpeg'
);

export const PENTASTUDIO_LOGO_URL = assetUrl('/assets/pentastudio-logo.png');
export const PENTASTUDIO_LOGO_WHITE_URL = assetUrl('/assets/pentastudio-logo-white.png');
export const PENTASTUDIO_LOGO_GOLD_URL = assetUrl('/assets/pentastudio-logo-gold.png');

export const CATEGORIES: MockupCategory[] = [
  'Semua',
  'Kaos',
  'Gelas Mug',
  'Topi',
  'ID Card',
  'Logo',
];

export const MOCKUP_ITEMS: MockupItem[] = [
  {
    id: 'kaos-oversize-280gsm',
    title: 'Kaos Oversize Heavyweight 280gsm',
    category: 'Kaos',
    plan: 'Gratis',
    price: 45000,
    priceFormatted: 'Rp 45.000',
    formats: 'PSD · PNG',
    dimensions: '4000 × 3000 px',
    dpi: '300 DPI',
    fileSize: '184 MB',
    layersCount: 14,
    smartObjectSize: '2800 × 3400 px',
    imageUrl: assetUrl('/src/assets/images/mockup_kaos_oversize_1796192977885.jpg'),
    logoPlacement: {
      leftPct: 50,
      topPct: 43,
      widthPct: 24,
      rotateDeg: -3,
      variant: 'teal',
      opacity: 0.9,
    },
    previewSurface: 'kaos',
    description:
      'Mockup kaos katun combed 280gsm potongan drop-shoulder dengan lipatan kain alami di atas permukaan siklorama abu-abu terang. Dilengkapi displacement map otomatis agar grafis mengikuti kontur lipatan kain secara realistis.',
    highlights: [
      'Smart Object 1-klik dengan displacement kain otomatis',
      'Kontrol warna kain penuh (hex bebas via Color Fill)',
      'Bayangan jendela studio terpisah pada layer tersendiri',
    ],
  },
  {
    id: 'mug-keramik-matte',
    title: 'Gelas Mug Keramik Matte Minimalis',
    category: 'Gelas Mug',
    plan: 'Gratis',
    price: 35000,
    priceFormatted: 'Rp 35.000',
    formats: 'PSD · PNG',
    dimensions: '4000 × 3000 px',
    dpi: '300 DPI',
    fileSize: '142 MB',
    layersCount: 11,
    smartObjectSize: '2400 × 1200 px',
    imageUrl: assetUrl('/src/assets/images/mockup_mug_keramik_1796192978067.jpg'),
    logoPlacement: {
      leftPct: 48.5,
      topPct: 54,
      widthPct: 16.5,
      rotateDeg: 0,
      skewYDeg: -1,
      variant: 'teal',
      opacity: 0.9,
    },
    previewSurface: 'mug',
    description:
      'Presentasi gelas mug keramik glasir matte 320ml di atas alas batu travertine alami. Ideal untuk menampilkan identitas kedai kopi, merchandise studio, dan kemasan produk minuman artisan.',
    highlights: [
      'Smart Object melengkung (cylindrical warp preset)',
      'Specular highlight realistis yang menjaga kilau keramik',
      'Opsi warna interior dan pegangan mug terpisah',
    ],
  },
  {
    id: 'idcard-lanyard-studio',
    title: 'ID Card PVC & Lanyard Woven Studio',
    category: 'ID Card',
    plan: 'Gratis',
    price: 35000,
    priceFormatted: 'Rp 35.000',
    formats: 'PSD · PNG',
    dimensions: '4000 × 3000 px',
    dpi: '300 DPI',
    fileSize: '158 MB',
    layersCount: 12,
    smartObjectSize: '1280 × 2040 px',
    imageUrl: assetUrl('/src/assets/images/mockup_idcard_lanyard_1796192980355.jpg'),
    logoPlacement: {
      leftPct: 57,
      topPct: 62,
      widthPct: 16,
      rotateDeg: -26,
      skewYDeg: 10,
      variant: 'teal',
      opacity: 0.92,
    },
    previewSurface: 'idcard',
    description:
      'Kartu identitas PVC vertikal bertekstur matte dengan tali lanyard tenun dan pengait baja tahan karat di atas meja batu teraso. Siap untuk sistem identitas korporat, konferensi desain, dan akses studio.',
    highlights: [
      'Smart Object kartu CR80 vertikal dan pola tali lanyard',
      'Pilihan finishing matte, glossy, atau spot UV',
      'Pengait logam realistis dengan pantulan cahaya terarah',
    ],
  },
  {
    id: 'topi-trucker-mesh',
    title: 'Topi Trucker Mesh Heritage 5-Panel',
    category: 'Topi',
    plan: 'Gratis',
    price: 35000,
    priceFormatted: 'Rp 35.000',
    formats: 'PSD · PNG',
    dimensions: '4000 × 3000 px',
    dpi: '300 DPI',
    fileSize: '148 MB',
    layersCount: 10,
    smartObjectSize: '1900 × 1300 px',
    imageUrl: assetUrl('/src/assets/images/mockup_topi_trucker_mesh_1796195211899.jpg'),
    logoPlacement: {
      leftPct: 43,
      topPct: 40,
      widthPct: 20,
      rotateDeg: -4,
      skewYDeg: 3,
      variant: 'teal',
      opacity: 0.92,
    },
    vectorVariant: 'topi-trucker-mesh',
    previewSurface: 'topi',
    description:
      'Topi trucker 5-panel dengan bagian depan foam terstruktur tinggi dan jaring belakang bernapas. Memberi ruang cetak lebar untuk emblem grafis, ilustrasi retro, atau logo tim.',
    highlights: [
      'Panel depan bebas jahitan tengah untuk grafis penuh',
      'Warna foam depan, jaring belakang, dan lidah topi terpisah',
      'File ringan dan cepat dibuka di Photoshop CC ke atas',
    ],
  },
  {
    id: 'logo-brass-foil-seal',
    title: 'Logo 3D Brass Die & Stempel Foil',
    category: 'Logo',
    plan: 'Pro',
    price: 115000,
    priceFormatted: 'Rp 115.000',
    formats: 'PSD · PNG',
    dimensions: '4500 × 3375 px',
    dpi: '300 DPI',
    fileSize: '240 MB',
    layersCount: 17,
    smartObjectSize: '2400 × 2400 px',
    vectorVariant: 'logo-brass-seal',
    description:
      'Stempel kuningan ukir presisi dan hasil cetak foil metalik di atas kertas gelap tekstur arang. Sempurna untuk presentasi monogram mewah, identitas firma hukum, dan kemasan butik.',
    highlights: [
      'Simulasi ukiran 3D kuningan otomatis dari vektor hitam-putih',
      'Opsi foil Emas Kuningan, Perak Krom, dan Tembaga',
      'Kontrol kedalaman bevel dan pencahayaan sudut 45°',
    ],
  },
];

export const STUDIO_ADVANTAGES = [
  {
    number: '01',
    title: 'Smart Object Mudah Diedit',
    spec: '1-Klik Update',
    description:
      'Setiap file PSD disusun dengan hierarki layer rapi dan penamaan jelas. Cukup klik dua kali pada layer Smart Object, tempel desain Anda, simpan, dan perspektif serta lipatan akan menyesuaikan otomatis.',
  },
  {
    number: '02',
    title: 'Resolusi Tinggi 4K',
    spec: '4000 × 3000 px · 300 DPI',
    description:
      'Seluruh aset direkam dan disiapkan pada kanvas beresolusi minimal 4000 piksel. Detail serat katun, pori keramik, dan pinggiran foil tetap tajam untuk presentasi layar retina maupun portofolio cetak.',
  },
  {
    number: '03',
    title: 'Pencahayaan Realistis',
    spec: 'Studio Daylight RAW',
    description:
      'Bukan render plastik sintetis. Setiap mockup dipotret langsung di studio dengan pencahayaan terarah alami, menghasilkan bayangan kontak lembut dan pantulan material yang autentik.',
  },
];

export interface SampleLogoOption {
  id: string;
  name: string;
  subtitle: string;
  imageUrl?: string;
  svgMarkup?: string;
}

export const SAMPLE_LOGOS: SampleLogoOption[] = [
  {
    id: 'penta-studio',
    name: 'Penta Studio',
    subtitle: 'Logo Resmi',
    imageUrl: PENTASTUDIO_LOGO_URL,
  },
  {
    id: 'kopi-svar',
    name: 'Kopi Svar',
    subtitle: 'Roastery Emblem',
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 280" fill="none">
      <circle cx="140" cy="140" r="108" stroke="#111827" stroke-width="6"/>
      <circle cx="140" cy="140" r="92" stroke="#111827" stroke-width="1.5" stroke-dasharray="4 6"/>
      <path d="M140 68C118 92 118 124 140 148C162 124 162 92 140 68Z" fill="#111827"/>
      <path d="M140 78C132 98 134 118 140 138" stroke="#F9FAFB" stroke-width="3" stroke-linecap="round"/>
      <text x="140" y="186" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="28" letter-spacing="4" fill="#111827">SVAR</text>
      <text x="140" y="210" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="500" font-size="11" letter-spacing="3" fill="#4B5563">ROASTERY · 2026</text>
    </svg>`,
  },
  {
    id: 'nusa-atelier',
    name: 'Nusa Atelier',
    subtitle: 'Architectural Mark',
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 200" fill="none">
      <rect x="26" y="28" width="68" height="68" stroke="#1D4ED8" stroke-width="7"/>
      <path d="M26 96L94 28" stroke="#1D4ED8" stroke-width="7"/>
      <circle cx="94" cy="96" r="14" fill="#EA580C"/>
      <text x="118" y="64" font-family="Bricolage Grotesque, sans-serif" font-weight="700" font-size="34" letter-spacing="-1" fill="#111827">NUSA</text>
      <text x="118" y="94" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" font-size="18" letter-spacing="5" fill="#374151">ATELIER</text>
      <line x1="26" y1="132" x2="254" y2="132" stroke="#111827" stroke-width="2"/>
      <text x="26" y="156" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2" fill="#6B7280">JAKARTA · ZURICH STUDIO</text>
    </svg>`,
  },
];
