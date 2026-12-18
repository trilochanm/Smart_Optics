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
    <section className="relative bg-[#F4F9FD] py-16 sm:py-20 border-t border-[#DCEEFB] overflow-hidden">
      {/* Subtle Decorative Circle */}
      <div className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#DCEEFB]/60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-14 relative z-10">
        {/* Left / Right Slider Arrows */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous location"
          className={`hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md border border-slate-200 hover:bg-[#163A63] hover:text-white text-[#163A63] transition absolute left-2 top-1/2 -translate-y-1/2 z-10 ${
            !hasMultiple ? 'opacity-50 cursor-default' : 'cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next location"
          className={`hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md border border-slate-200 hover:bg-[#163A63] hover:text-white text-[#163A63] transition absolute right-2 top-1/2 -translate-y-1/2 z-10 ${
            !hasMultiple ? 'opacity-50 cursor-default' : 'cursor-pointer'
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(22,58,99,0.1)] border border-[#DCEEFB] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Embedded Interactive Google Map with Floating Info Card */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100 h-[350px] sm:h-[390px]">
              <iframe
                title={loc.name}
                src={loc.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Floating Map Info Overlay Card */}
              <div className="absolute top-3 left-3 bg-white rounded-2xl shadow-lg p-3.5 max-w-[260px] border border-slate-100">
                <p className="font-bold text-[#163A63] text-sm leading-tight">{loc.name}</p>
                <p className="text-xs text-[#516378] mt-1 leading-snug">{loc.address}</p>
                <div className="flex items-center gap-1.5 mt-2 text-xs">
                  <span className="font-semibold text-[#163A63]">{loc.rating || '5.0'}</span>
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-[#007DB8] underline">({loc.reviewCount || '320+'})</span>
                </div>
                <a
                  href={loc.mapLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 bg-[#163A63] hover:bg-[#0E2847] text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition shadow-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open in Maps</span>
                </a>
              </div>
            </div>

            {/* Right: Store Details & Berry Magenta Pill CTA Button */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
                  Visit Our Clinic
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#163A63] leading-tight mt-1">
                  {loc.name}
                </h2>
                <div className="w-24 h-[3px] rounded-full bg-[#CE278F] mt-4" />
              </div>

              <ul className="space-y-3 text-[15px] sm:text-base text-[#163A63]">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#CE278F] shrink-0 mt-0.5" />
                  <a
                    href={`tel:${loc.phone.replace(/[^0-9]/g, '')}`}
                    className="underline underline-offset-4 decoration-slate-300 hover:text-[#CE278F] transition"
                  >
                    Phone: {loc.phone}
                  </a>
                </li>

                {loc.fax && (
                  <li className="flex items-start gap-3">
                    <Printer className="w-5 h-5 text-[#CE278F] shrink-0 mt-0.5" />
                    <span className="text-[#516378]">Fax: {loc.fax}</span>
                  </li>
                )}

                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#CE278F] shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${loc.email}`}
                    className="underline underline-offset-4 decoration-slate-300 hover:text-[#CE278F] transition"
                  >
                    {loc.email}
                  </a>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#CE278F] shrink-0 mt-0.5" />
                  <a
                    href={loc.mapLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-slate-300 hover:text-[#CE278F] transition"
                  >
                    {loc.address}
                  </a>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#CE278F] shrink-0 mt-0.5" />
                  <span className="text-[#516378]">{loc.weekdayHours}</span>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#CE278F] shrink-0 mt-0.5" />
                  <span className="text-[#516378]">{loc.weekendHours}</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={loc.ctaHref || '/book-appointment'}
                  className="inline-flex items-center justify-center bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold text-base px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all"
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
                          idx === activeIndex ? 'w-7 bg-[#CE278F]' : 'w-2.5 bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
