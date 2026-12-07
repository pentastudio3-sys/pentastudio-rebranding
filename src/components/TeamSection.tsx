import React from 'react';
import { assetUrl } from '../utils/assetUrl';

interface TeamMember {
  id: string;
  index: string;
  name: string;
  imageUrl: string;
  scale: number;
  origin: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'marisya-adzany',
    index: '01',
    name: 'Marisya Adzany',
    imageUrl: assetUrl('/assets/aistudio/WhatsApp_Image_2026-09-16_at_13.30.49_e5baf374.jpeg'),
    scale: 1.3,
    origin: '47% 100%',
  },
  {
    id: 'iswadin',
    index: '02',
    name: 'Iswadin',
    imageUrl: assetUrl('/assets/aistudio/WhatsApp_Image_2026-09-16_at_13.30.52_8da11867.jpeg'),
    scale: 1.18,
    origin: '51% 100%',
  },
  {
    id: 'okta-adi-pratama',
    index: '03',
    name: 'Okta Adi Pratama',
    imageUrl: assetUrl('/assets/aistudio/WhatsApp_Image_2026-09-16_at_13.30.51__1__5826e214.jpeg'),
    scale: 1.38,
    origin: '50% 100%',
  },
  {
    id: 'eva-siti-nur-hazizah',
    index: '04',
    name: 'Eva Siti Nur Hazizah',
    imageUrl: assetUrl('/assets/aistudio/WhatsApp_Image_2026-09-16_at_13.30.51_121e59c4.jpeg'),
    scale: 1.28,
    origin: '49% 100%',
  },
  {
    id: 'ahnap-rafi-al-muzaki',
    index: '05',
    name: 'Ahnap Rafi Al Muzaki',
    imageUrl: assetUrl('/assets/aistudio/WhatsApp_Image_2026-09-16_at_13.30.50_5f7be909.jpeg'),
    scale: 1.44,
    origin: '54% 100%',
  },
];

export const TeamSection: React.FC = () => {
  return (
    <section id="tim" className="border-t border-gray-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#125272]">Tim Penta Studio</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Kreator di Balik Penta Studio
            </h2>
          </div>
          <p className="font-mono text-xs text-gray-500 tabular-nums">
            05 Anggota · SMKN 4 PPU
          </p>
        </div>

        {/* 5-Column Portrait Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-sm"
            >
              <div className="relative aspect-square w-full overflow-hidden border-b border-gray-200 bg-[#73767B]">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  style={{
                    transform: `scale(${member.scale})`,
                    transformOrigin: member.origin,
                  }}
                  className="h-full w-full object-cover object-bottom transition-transform duration-300"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between bg-white p-4">
                <div>
                  <span className="font-mono text-[11px] font-medium text-[#125272] tabular-nums">
                    {member.index}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold leading-snug text-[#111827]">
                    {member.name}
                  </h3>
                </div>
                <p className="mt-2 text-xs text-gray-500">Tim Penta Studio</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
