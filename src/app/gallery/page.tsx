import React from 'react';
import { readDb } from '@/lib/cms/db';
import SiteShell from '@/components/SiteShell';
import GalleryGrid from '@/components/GalleryGrid';

export const dynamic = 'force-dynamic';

export default function GalleryPage() {
  const db = readDb();

  return (
    <SiteShell>
      <section className="relative bg-[#F4F9FD] py-16 border-b border-[#DCEEFB] overflow-hidden">
        <div className="pointer-events-none absolute -top-20 right-16 w-72 h-72 rounded-full bg-[#DCEEFB]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-white border border-[#F5C2E2] text-[#CE278F] text-xs font-semibold px-4 py-1.5 rounded-full">
            Smart Opticals Mississauga
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#163A63] mt-3">
            Our Optical Gallery
          </h1>
          <p className="text-[#516378] mt-3 max-w-2xl mx-auto">
            Step inside our Mississauga clinic and eyewear boutique—browse our luxury frame walls,
            sunglass collections, and modern optometry suites.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryGrid items={db.gallery} />
        </div>
      </section>
    </SiteShell>
  );
}
