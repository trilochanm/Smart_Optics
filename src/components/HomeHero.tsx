'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import type { HeroSlide, LocationItem } from '@/lib/cms/types';
import type { ResolvedHomeContent } from '@/lib/cms/homeDefaults';

interface HomeHeroProps {
  slides?: HeroSlide[];
  locations?: LocationItem[];
  phone?: string;
  content?: ResolvedHomeContent;
}

export default function HomeHero({ slides: _slides, content }: HomeHeroProps) {
  void _slides;
  const sectionRef = useRef<HTMLElement>(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.72;
    const cy = rect.top + rect.height * 0.44;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy) || 1;
    const maxShift = 18;
    const factor = Math.min(dist / 220, 1);
    setPupilOffset({
      x: (dx / dist) * maxShift * factor,
      y: (dy / dist) * (maxShift * 0.55) * factor,
    });
  };

  const handleMouseLeave = () => {
    setPupilOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Decorative Ambient Shapes from Client-Approved Design */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#E3F0FB]/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[280px] h-[280px] rounded-full bg-[#FCE7F5]/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-14 left-[46%] w-28 h-28 rounded-full border-[10px] border-[#F6C8E5]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-10 left-[48.5%] w-36 h-24 dot-grid-pink opacity-80"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline, Copy, CTAs, Popular Pills */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center bg-white border border-[#F3C8E2] text-[#CE278F] text-xs sm:text-[13px] font-semibold px-4 py-1.5 rounded-full shadow-2xs">
              {content?.heroBadge ?? 'Eye exams · Designer eyewear · Contact lenses'}
            </div>

            <h1 className="text-[2.1rem] sm:text-[3.25rem] lg:text-[3.65rem] font-extrabold text-[#163A63] leading-[1.08] tracking-[-0.03em]">
              {content?.heroTitlePrefix ?? 'See the world in '}
              <span className="relative inline-block text-[#CE278F]">
                <span className="relative z-10">{content?.heroTitleHighlight ?? 'sharper'}</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1.5 h-3.5 bg-[#FCE2F2] -z-0 rounded-sm"
                />
              </span>
              {content?.heroTitleSuffix ?? ', softer focus.'}
            </h1>

            <p className="text-[#516378] text-base sm:text-[17px] leading-[1.7] max-w-[500px]">
              {content?.heroSubtitle ??
                'Thorough eye care for every age, plus frames and lenses chosen to fit your face, your prescription and your day — all under one calm, welcoming roof.'}
            </p>

            {/* Primary & Secondary Pill CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <Link
                href={content?.heroPrimaryCtaHref || '/book-appointment'}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold text-sm sm:text-[15px] px-7 py-3.5 rounded-full shadow-[0_10px_25px_-8px_rgba(206,39,143,0.45)] hover:shadow-[0_14px_30px_-8px_rgba(206,39,143,0.55)] transition-all"
              >
                {content?.heroPrimaryCtaLabel || 'Book Appointment'}
              </Link>
              <Link
                href={content?.heroSecondaryCtaHref || '#eyewear'}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-white hover:bg-[#F4F9FD] text-[#163A63] font-semibold text-sm sm:text-[15px] px-7 py-3.5 rounded-full border border-[#D4E2F0] transition-all"
              >
                {content?.heroSecondaryCtaLabel || 'Explore Eyewear'}
              </Link>
            </div>

            {/* Popular Quick-Access Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs sm:text-[13px] font-medium text-[#64748B] mr-1">
                Popular:
              </span>
              {(
                content?.heroPopularLinks ?? [
                  { label: "Children's exams", href: '/eye-exams/childrens-eye-exams' },
                  { label: 'Dry eye therapy', href: '/eye-exams/dry-eye-therapy' },
                  { label: 'Myopia control', href: '/eye-exams/myopia-control' },
                ]
              ).map((pill) => (
                <Link
                  key={`${pill.label}-${pill.href}`}
                  href={pill.href}
                  className="bg-[#EBF4FC] hover:bg-[#DCEEFB] text-[#1D5488] text-xs font-semibold px-3.5 py-1.5 rounded-full transition"
                >
                  {pill.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Cursor-Tracking Eye + Snellen Chart Card */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px]">
              {/* Floating Badge Top-Left */}
              <div className="hidden sm:inline-flex items-center gap-2 absolute -left-6 top-8 z-20 bg-white rounded-full px-4 py-2.5 shadow-[0_12px_30px_-8px_rgba(22,58,99,0.16)] border border-[#EEF4FA]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CE278F]" />
                <span className="text-xs font-semibold text-[#163A63]">
                  {content?.heroFloatTop || 'Comprehensive exams'}
                </span>
              </div>

              {/* Floating Badge Bottom-Right */}
              <div className="hidden sm:inline-flex items-center gap-2 absolute -right-4 bottom-24 z-20 bg-white rounded-full px-4 py-2.5 shadow-[0_12px_30px_-8px_rgba(22,58,99,0.16)] border border-[#EEF4FA]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3898D8]" />
                <span className="text-xs font-semibold text-[#163A63]">
                  {content?.heroFloatBottom || 'Frames for every face'}
                </span>
              </div>

              {/* Main White Interactive Card */}
              <div className="bg-white rounded-[28px] shadow-[0_24px_65px_-20px_rgba(22,58,99,0.16)] border border-[#EDF3F9] px-6 sm:px-10 pt-10 pb-7 text-center relative z-10">
                {/* Interactive Cursor-Tracking Eye SVG */}
                <div className="flex justify-center">
                  <svg
                    viewBox="0 0 320 150"
                    className="w-full max-w-[300px] h-auto overflow-visible"
                    aria-label="Interactive tracking eye illustration"
                  >
                    <defs>
                      <clipPath id="heroEyeClip">
                        <path d="M22,75 Q160,-10 298,75 Q160,160 22,75 Z" />
                      </clipPath>
                      <radialGradient id="irisGrad" cx="45%" cy="40%" r="60%">
                        <stop offset="0%" stopColor="#5AA9E6" />
                        <stop offset="65%" stopColor="#2A7AC2" />
                        <stop offset="100%" stopColor="#1B5694" />
                      </radialGradient>
                    </defs>

                    {/* Sclera Fill */}
                    <path
                      d="M22,75 Q160,-10 298,75 Q160,160 22,75 Z"
                      fill="#FFFFFF"
                    />

                    {/* Moving Iris & Pupil clipped to eye contour */}
                    <g clipPath="url(#heroEyeClip)">
                      <g
                        style={{
                          transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`,
                          transition: 'transform 120ms ease-out',
                        }}
                      >
                        <circle cx="160" cy="75" r="46" fill="url(#irisGrad)" />
                        <circle
                          cx="160"
                          cy="75"
                          r="36"
                          fill="none"
                          stroke="#9FD2F8"
                          strokeWidth="1.5"
                          strokeDasharray="2 6"
                          opacity="0.7"
                        />
                        <circle cx="160" cy="75" r="19" fill="#122B50" />
                        {/* Specular Highlights */}
                        <circle cx="170" cy="65" r="6.5" fill="#FFFFFF" />
                        <circle cx="151" cy="84" r="2.6" fill="#FFFFFF" opacity="0.75" />
                      </g>
                    </g>

                    {/* Outer Eye Outline */}
                    <path
                      d="M22,75 Q160,-10 298,75 Q160,160 22,75 Z"
                      fill="none"
                      stroke="#163A63"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Snellen Visual Acuity Chart */}
                <div className="mt-5 space-y-1 select-none font-display text-[#163A63]">
                  <div className="text-[28px] font-extrabold leading-none tracking-[0.15em]">E</div>
                  <div className="text-[18px] font-bold leading-tight tracking-[0.38em] pl-1">
                    F P
                  </div>
                  <div className="text-[14px] font-bold leading-tight tracking-[0.42em] pl-1">
                    T O Z
                  </div>
                  <div className="text-[11px] font-semibold leading-tight tracking-[0.45em] text-[#516378] pl-1">
                    L P E D
                  </div>
                </div>

                <p className="mt-5 text-xs sm:text-[13px] text-[#64748B]">
                  {content?.heroCursorHint || "Move your cursor — we're watching out for your eyes."}
                </p>

                {/* Mobile-only badge pills (floating on sm+) */}
                <div className="sm:hidden flex flex-wrap items-center justify-center gap-2 mt-4">
                  <span className="inline-flex items-center gap-1.5 bg-[#FDF2F8] rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#163A63]">
                    <span className="w-2 h-2 rounded-full bg-[#CE278F]" />
                    {content?.heroFloatTop || 'Comprehensive exams'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-[#EBF4FC] rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#163A63]">
                    <span className="w-2 h-2 rounded-full bg-[#3898D8]" />
                    {content?.heroFloatBottom || 'Frames for every face'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
