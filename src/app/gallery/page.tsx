import React from 'react';
import { readDb } from '@/lib/cms/db';
import SiteShell from '@/components/SiteShell';
import GalleryGrid from '@/components/GalleryGrid';

export const dynamic = 'force-dynamic';

export default function GalleryPage() {
  const db = readDb();

  return (
    <SiteShell>
      <section className="bg-[#062842] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#36B5E5]">
            Smart Opticals Mississauga
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Our Optical Gallery</h1>
          <p className="text-slate-300 mt-3 max-w-2xl mx-auto">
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
