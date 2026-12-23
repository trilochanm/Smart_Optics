'use client';

import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import type { GalleryItem } from '@/lib/cms/types';

const CATEGORIES = ['All', 'Store Interior', 'Designer Frames', 'Sunglasses', 'Eye Exam Suite'] as const;

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [activeCat, setActiveCat] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = activeCat === 'All' ? items : items.filter((g) => g.category === activeCat);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);

  const activeItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setActiveCat(cat);
              setLightboxIdx(null);
            }}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
              activeCat === cat
                ? 'bg-[#CE278F] text-white shadow-md'
                : 'bg-[#F4F9FD] text-[#163A63] border border-[#DCEEFB] hover:border-[#CE278F]/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry / Responsive Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openLightbox(idx)}
            className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-sm hover:shadow-xl transition text-left"
          >
            {item.mediaType === 'video' || /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(item.imageUrl) ? (
              <video
                src={item.imageUrl}
                className="w-full h-full object-cover"
                muted
                playsInline
              />
            ) : (
              <img
                src={item.imageUrl}
                alt={item.altText || item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition flex flex-col justify-between p-4">
              <div className="self-end bg-white/20 backdrop-blur-sm text-white p-2 rounded-full">
                <ZoomIn className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#36B5E5]">
                  {item.category}
                </span>
                <p className="text-white font-bold text-sm leading-tight mt-0.5">{item.title}</p>
                {item.caption && (
                  <p className="text-slate-200 text-xs mt-0.5 line-clamp-1">{item.caption}</p>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-white bg-white/10 hover:bg-white/25 p-2.5 rounded-full transition"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
            }}
            className="absolute left-4 sm:left-8 text-white bg-white/10 hover:bg-white/25 p-3 rounded-full transition"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.mediaType === 'video' || /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(activeItem.imageUrl) ? (
              <video
                src={activeItem.imageUrl}
                controls
                autoPlay
                className="max-h-[78vh] w-auto rounded-xl shadow-2xl object-contain"
              />
            ) : (
              <img
                src={activeItem.imageUrl}
                alt={activeItem.altText || activeItem.title}
                className="max-h-[78vh] w-auto rounded-xl shadow-2xl object-contain"
              />
            )}
            <div className="mt-4 text-center text-white">
              <p className="font-bold text-lg">{activeItem.title}</p>
              {activeItem.caption && (
                <p className="text-sm text-slate-300 mt-1">{activeItem.caption}</p>
              )}
              <p className="text-xs text-slate-400 mt-1">
                {lightboxIdx + 1} / {filtered.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % filtered.length);
            }}
            className="absolute right-4 sm:right-8 text-white bg-white/10 hover:bg-white/25 p-3 rounded-full transition"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
