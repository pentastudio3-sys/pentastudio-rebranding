import React, { useEffect, useRef, useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { SAMPLE_LOGOS } from '../data/mockups';
import { assetUrl } from '../utils/assetUrl';

export type PreviewSurfaceKey = 'kaos' | 'mug' | 'topi' | 'idcard';

interface InteractivePreviewStudioProps {
  externalSurface?: PreviewSurfaceKey | null;
}

interface SurfaceConfig {
  key: PreviewSurfaceKey;
  label: string;
  imageUrl: string;
  basePlacement: {
    leftPct: number;
    topPct: number;
    widthPct: number;
    rotateDeg: number;
    skewYDeg: number;
  };
}

const SURFACE_CONFIGS: SurfaceConfig[] = [
  {
    key: 'kaos',
    label: 'Kaos Oversize',
    imageUrl: assetUrl('/src/assets/images/mockup_kaos_oversize_1796192977885.jpg'),
    basePlacement: {
      leftPct: 50,
      topPct: 45,
      widthPct: 24,
      rotateDeg: -3,
      skewYDeg: 0,
    },
  },
  {
    key: 'mug',
    label: 'Gelas Mug',
    imageUrl: assetUrl('/src/assets/images/mockup_mug_keramik_1796192978067.jpg'),
    basePlacement: {
      leftPct: 49,
      topPct: 54,
      widthPct: 16,
      rotateDeg: 0,
      skewYDeg: -1,
    },
  },
  {
    key: 'topi',
    label: 'Topi Trucker Mesh',
    imageUrl: assetUrl('/src/assets/images/mockup_topi_trucker_mesh_1796195211899.jpg'),
    basePlacement: {
      leftPct: 43,
      topPct: 40,
      widthPct: 20,
      rotateDeg: -4,
      skewYDeg: 3,
    },
  },
  {
    key: 'idcard',
    label: 'ID Card',
    imageUrl: assetUrl('/src/assets/images/mockup_idcard_lanyard_1796192980355.jpg'),
    basePlacement: {
      leftPct: 58,
      topPct: 62,
      widthPct: 15,
      rotateDeg: -26,
      skewYDeg: 10,
    },
  },
];

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const InteractivePreviewStudio: React.FC<InteractivePreviewStudioProps> = ({
  externalSurface,
}) => {
  const [selectedSurface, setSelectedSurface] = useState<PreviewSurfaceKey>('kaos');
  const [selectedSampleId, setSelectedSampleId] = useState<string>(SAMPLE_LOGOS[0].id);
  const [uploadedLogoUrl, setUploadedLogoUrl] = useState<string | null>(null);
  const [uploadedLogoName, setUploadedLogoName] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [logoScale, setLogoScale] = useState<number>(100);
  const [offsetY, setOffsetY] = useState<number>(0);
  const [blendMode, setBlendMode] = useState<'multiply' | 'normal'>('multiply');
  const [isDragging, setIsDragging] = useState(false);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (externalSurface) {
      setSelectedSurface(externalSurface);
      setOffsetY(0);
    }
  }, [externalSurface]);

  const currentSurface =
    SURFACE_CONFIGS.find((s) => s.key === selectedSurface) ?? SURFACE_CONFIGS[0];

  const activeSample =
    SAMPLE_LOGOS.find((logo) => logo.id === selectedSampleId) ?? SAMPLE_LOGOS[0];

  const activeLogoSrc =
    uploadedLogoUrl ??
    activeSample.imageUrl ??
    svgToDataUrl(activeSample.svgMarkup ?? '');

  const handleFile = (file: File) => {
    setUploadError(null);
    const validTypes = ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setUploadError('Gunakan format PNG, SVG, JPG, atau WebP.');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setUploadError('Ukuran file maksimal 8 MB untuk pratinjau browser.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedLogoUrl(reader.result);
        setUploadedLogoName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleReset = () => {
    setUploadedLogoUrl(null);
    setUploadedLogoName(null);
    setUploadError(null);
    setLogoScale(100);
    setOffsetY(0);
    setBlendMode('multiply');
  };

  const handleExportPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1200;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bgImg = new Image();
    bgImg.crossOrigin = 'anonymous';
    bgImg.onload = () => {
      ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

      const logoImg = new Image();
      logoImg.crossOrigin = 'anonymous';
      logoImg.onload = () => {
        const placement = currentSurface.basePlacement;
        const targetWidth = ((placement.widthPct * (logoScale / 100)) / 100) * canvas.width;
        const aspect = logoImg.height / (logoImg.width || 1);
        const targetHeight = targetWidth * aspect;
        const cx = (placement.leftPct / 100) * canvas.width;
        const cy = ((placement.topPct + offsetY * 0.4) / 100) * canvas.height;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((placement.rotateDeg * Math.PI) / 180);
        if (blendMode === 'multiply') {
          ctx.globalCompositeOperation = 'multiply';
          ctx.globalAlpha = 0.88;
        } else {
          ctx.globalAlpha = 0.96;
        }
        ctx.drawImage(logoImg, -targetWidth / 2, -targetHeight / 2, targetWidth, targetHeight);
        ctx.restore();

        const link = document.createElement('a');
        link.download = `pentastudio-preview-${currentSurface.key}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        setExportStatus('Pratinjau PNG berhasil diunduh.');
        window.setTimeout(() => setExportStatus(null), 3500);
      };
      logoImg.src = activeLogoSrc;
    };
    bgImg.src = currentSurface.imageUrl;
  };

  const placement = currentSurface.basePlacement;
  const computedWidthPct = placement.widthPct * (logoScale / 100);
  const computedTopPct = placement.topPct + offsetY * 0.4;

  return (
    <section id="pratinjau" className="border-t border-gray-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8]">Studio Pratinjau Interaktif</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl text-balance">
              Uji logo Anda langsung di atas produk studio
            </h2>
          </div>
          <p className="max-w-md text-sm text-gray-600">
            Unggah file PNG/SVG transparan Anda atau pilih contoh logo untuk melihat simulasi
            penempelan secara langsung di browser.
          </p>
        </div>

        {/* Interactive Split Workspace */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Canvas Preview */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
              <img
                src={currentSurface.imageUrl}
                alt={`Pratinjau interaktif ${currentSurface.label}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover select-none"
              />

              {/* Live Logo Overlay Layer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  left: `${placement.leftPct}%`,
                  top: `${computedTopPct}%`,
                  width: `${computedWidthPct}%`,
                  transform: `translate(-50%, -50%) rotate(${placement.rotateDeg}deg) skewY(${placement.skewYDeg}deg)`,
                  mixBlendMode: blendMode,
                  opacity: blendMode === 'multiply' ? 0.88 : 0.96,
                }}
              >
                <img
                  src={activeLogoSrc}
                  alt="Logo pratinjau"
                  className="h-auto w-full object-contain drop-shadow-[0_1px_1px_rgba(0,0,0,0.08)]"
                />
              </div>

              {/* Surface Switcher Strip inside Canvas Bottom */}
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gray-200/80 bg-white/90 p-1.5 backdrop-blur-md">
                <div className="flex flex-wrap items-center gap-1">
                  {SURFACE_CONFIGS.map((surface) => {
                    const active = surface.key === selectedSurface;
                    return (
                      <button
                        key={surface.key}
                        type="button"
                        onClick={() => setSelectedSurface(surface.key)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#111827] text-white'
                            : 'text-gray-700 hover:bg-gray-100 hover:text-[#111827]'
                        }`}
                      >
                        {surface.label}
                      </button>
                    );
                  })}
                </div>
                <span className="hidden px-2 font-mono text-[11px] text-gray-500 sm:inline">
                  Live Composite
                </span>
              </div>
            </div>
          </div>

          {/* Right Controls Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50/70 p-6 lg:col-span-5">
            <div className="space-y-6">
              {/* Upload Zone */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#111827]">
                    1. Unggah Logo Brand Anda
                  </label>
                  {uploadedLogoName && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-[#111827] cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </button>
                  )}
                </div>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`mt-2.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 py-5 text-center transition-colors ${
                    isDragging
                      ? 'border-[#1D4ED8] bg-blue-50'
                      : 'border-gray-300 bg-white hover:border-gray-400'
                  }`}
                >
                  <Upload className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  <p className="mt-2 text-xs font-semibold text-[#111827]">
                    {uploadedLogoName
                      ? `Terpasang: ${uploadedLogoName}`
                      : 'Klik atau seret file PNG / SVG ke sini'}
                  </p>
                  <p className="mt-1 text-[11px] text-gray-500">
                    Disarankan PNG/SVG latar transparan · Maks. 8 MB
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/svg+xml,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFile(file);
                    }}
                  />
                </div>
                {uploadError && (
                  <p role="alert" className="mt-2 text-xs font-medium text-red-600">
                    {uploadError}
                  </p>
                )}
              </div>

              {/* Sample Logos */}
              <div>
                <p className="text-xs font-semibold text-[#111827]">
                  Atau uji cepat dengan contoh logo:
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {SAMPLE_LOGOS.map((sample) => {
                    const isSelected = !uploadedLogoUrl && selectedSampleId === sample.id;
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => {
                          setUploadedLogoUrl(null);
                          setUploadedLogoName(null);
                          setSelectedSampleId(sample.id);
                        }}
                        className={`rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#1D4ED8] bg-blue-50/70 text-[#111827]'
                            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-[#111827]'
                        }`}
                      >
                        <p className="truncate text-xs font-semibold">{sample.name}</p>
                        <p className="truncate text-[11px] text-gray-500">{sample.subtitle}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sliders & Blend Mode */}
              <div className="space-y-4 border-t border-gray-200 pt-5">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="logo-scale-range" className="font-medium text-gray-700">
                      Ukuran Logo
                    </label>
                    <span className="font-mono text-gray-500 tabular-nums">{logoScale}%</span>
                  </div>
                  <input
                    id="logo-scale-range"
                    type="range"
                    min={50}
                    max={140}
                    value={logoScale}
                    onChange={(e) => setLogoScale(Number(e.target.value))}
                    className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#1D4ED8]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="logo-offset-range" className="font-medium text-gray-700">
                      Posisi Vertikal
                    </label>
                    <span className="font-mono text-gray-500 tabular-nums">
                      {offsetY > 0 ? `+${offsetY}` : offsetY}
                    </span>
                  </div>
                  <input
                    id="logo-offset-range"
                    type="range"
                    min={-15}
                    max={15}
                    value={offsetY}
                    onChange={(e) => setOffsetY(Number(e.target.value))}
                    className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#1D4ED8]"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-700">Mode Pencahayaan</span>
                  <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-100 p-0.5">
                    <button
                      type="button"
                      onClick={() => setBlendMode('multiply')}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                        blendMode === 'multiply'
                          ? 'bg-white text-[#111827] shadow-xs'
                          : 'text-gray-600 hover:text-[#111827]'
                      }`}
                    >
                      Multiply (Realistis)
                    </button>
                    <button
                      type="button"
                      onClick={() => setBlendMode('normal')}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                        blendMode === 'normal'
                          ? 'bg-white text-[#111827] shadow-xs'
                          : 'text-gray-600 hover:text-[#111827]'
                      }`}
                    >
                      Normal
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Export Action */}
            <div className="mt-6 border-t border-gray-200 pt-5">
              <button
                type="button"
                onClick={handleExportPng}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#111827] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Unduh Pratinjau PNG</span>
              </button>
              {exportStatus && (
                <p className="mt-2 text-center text-xs font-medium text-[#1D4ED8]">
                  {exportStatus}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
