'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import type { BrandItem } from '@/lib/cms/types';

const CATEGORIES = ['All', 'Luxury & Designer', 'Performance & Lifestyle', 'Kids & Youth'] as const;

export default function BrandsShowcase({ brands }: { brands: BrandItem[] }) {
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    activeCat === 'All' ? brands : brands.filter((b) => b.category === activeCat);

  return (
    <section className="py-16 sm:py-20 bg-[#F4F9FD] border-y border-[#DCEEFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#CE278F] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Curated Designer Collections
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#163A63]">
              Brands We Carry
            </h2>
            <p className="text-[#516378] mt-2 max-w-2xl">
              Explore authentic luxury fashion houses, precision sport optics, and durable kids
              eyewear—all backed by manufacturer warranties and expert optician fittings.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
                  activeCat === cat
                    ? 'bg-[#CE278F] text-white shadow-sm'
                    : 'bg-white text-[#163A63] border border-[#DCEEFB] hover:border-[#CE278F]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {filtered.map((brand) => (
            <div
              key={brand.id}
              className="group bg-white rounded-2xl border border-[#DCEEFB] hover:border-[#CE278F]/50 hover:shadow-[0_12px_30px_-10px_rgba(22,58,99,0.12)] p-4 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#CE278F] bg-[#FCE7F5] px-2.5 py-0.5 rounded-full">
                    {brand.category === 'Luxury & Designer'
                      ? 'Luxury'
                      : brand.category === 'Kids & Youth'
                      ? 'Kids'
                      : 'Lifestyle'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#163A63] group-hover:text-[#CE278F] transition tracking-tight">
                  {brand.name}
                </h3>
                <p className="text-xs text-[#516378] mt-1 line-clamp-2">{brand.tagline}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/eyewear/frames-lenses"
            className="inline-flex items-center gap-2 bg-[#163A63] hover:bg-[#0E2847] text-white font-semibold px-7 py-3 rounded-full shadow-sm transition"
          >
            <span>Explore Frames &amp; Lenses</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
