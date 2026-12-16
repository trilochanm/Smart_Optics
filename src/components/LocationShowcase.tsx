'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  Printer,
  Mail,
  MapPin,
  Clock,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Star,
} from 'lucide-react';
import type { LocationItem } from '@/lib/cms/types';

interface LocationShowcaseProps {
  locations: LocationItem[];
}

export default function LocationShowcase({ locations }: LocationShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!locations || locations.length === 0) return null;

  const loc = locations[activeIndex % locations.length];
  const hasMultiple = locations.length > 1;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + locations.length) % locations.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % locations.length);
  };

  return (
    <section className="relative bg-white py-14 sm:py-16 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-14 relative">
        {/* Left / Right Slider Arrows (Matching Attached Image 2) */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous location"
          className={`hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-slate-400/70 hover:bg-slate-600 text-white transition absolute left-2 top-1/2 -translate-y-1/2 z-10 ${
            !hasMultiple ? 'opacity-50 cursor-default' : 'cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next location"
          className={`hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-slate-400/70 hover:bg-slate-600 text-white transition absolute right-2 top-1/2 -translate-y-1/2 z-10 ${
            !hasMultiple ? 'opacity-50 cursor-default' : 'cursor-pointer'
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Embedded Interactive Google Map with Floating Info Card */}
          <div className="lg:col-span-6 relative rounded-xl overflow-hidden shadow-md border border-slate-200 bg-slate-100 h-[360px] sm:h-[400px]">
            <iframe
              title={loc.name}
              src={loc.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Floating Map Info Overlay Card */}
            <div className="absolute top-3 left-3 bg-white rounded-lg shadow-lg p-3.5 max-w-[260px] border border-slate-100">
              <p className="font-bold text-slate-900 text-sm leading-tight">{loc.name}</p>
              <p className="text-xs text-slate-500 mt-1 leading-snug">{loc.address}</p>
              <div className="flex items-center gap-1.5 mt-2 text-xs">
                <span className="font-semibold text-slate-800">{loc.rating || '5.0'}</span>
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-blue-600 underline">({loc.reviewCount || '320+'})</span>
              </div>
              <a
                href={loc.mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 bg-[#1A73E8] hover:bg-[#1557B0] text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition shadow-sm"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Maps</span>
              </a>
            </div>
          </div>

          {/* Right: Store Details & Red Pill CTA Button */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                {loc.name}
              </h2>
              <div className="w-28 h-[2px] bg-[#C42382] mt-4" />
            </div>

            <ul className="space-y-3.5 text-[15px] sm:text-base text-slate-800">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#C42382] shrink-0 mt-0.5" />
                <a
                  href={`tel:${loc.phone.replace(/[^0-9]/g, '')}`}
                  className="underline underline-offset-4 decoration-slate-400 hover:text-[#C42382] transition"
                >
                  Phone: {loc.phone}
                </a>
              </li>

              {loc.fax && (
                <li className="flex items-start gap-3">
                  <Printer className="w-5 h-5 text-[#C42382] shrink-0 mt-0.5" />
                  <span>Fax: {loc.fax}</span>
                </li>
              )}

              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#C42382] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${loc.email}`}
                  className="underline underline-offset-4 decoration-slate-400 hover:text-[#C42382] transition"
                >
                  {loc.email}
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C42382] shrink-0 mt-0.5" />
                <a
                  href={loc.mapLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-slate-400 hover:text-[#C42382] transition"
                >
                  {loc.address}
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#C42382] shrink-0 mt-0.5" />
                <span>{loc.weekdayHours}</span>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#C42382] shrink-0 mt-0.5" />
                <span>{loc.weekendHours}</span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href={loc.ctaHref || '/book-appointment'}
                className="inline-flex items-center justify-center bg-[#C42382] hover:bg-[#9E1968] text-white font-semibold text-base px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all"
              >
                {loc.ctaLabel || 'Book an Appointment'}
              </Link>

              {hasMultiple && (
                <div className="flex items-center gap-2 ml-auto">
                  {locations.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View ${item.name}`}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === activeIndex ? 'w-7 bg-[#C42382]' : 'w-2.5 bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
