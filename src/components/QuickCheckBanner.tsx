'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import type { HomeQuickCheckOption } from '@/lib/cms/types';

type CheckKey = 'within-year' | '1-2-years' | 'over-2-years' | 'not-sure';

const DEFAULT_OPTIONS: HomeQuickCheckOption[] = [
  {
    key: 'within-year',
    label: 'Within a year',
    heading: 'Great — you’re right on track',
    body: 'If your vision feels sharp and comfortable, you’re likely set until your next annual or biennial check. Notice any dry eyes, headaches, or frame tweaks? Pop in anytime.',
    cta: 'Explore eyewear',
    href: '/eyewear/frames-lenses',
  },
  {
    key: '1-2-years',
    label: '1–2 years ago',
    heading: 'Time for a check-in',
    body: 'Many adults are advised to have an exam every one to two years. A quick visit keeps your prescription and eye health up to date.',
    cta: 'Book my exam',
    href: '/book-appointment',
  },
  {
    key: 'over-2-years',
    label: 'Over 2 years',
    heading: 'Let’s get you back in focus',
    body: 'Eye health changes often happen quietly without obvious symptoms. Booking a comprehensive exam now checks both your prescription and retinal health.',
    cta: 'Book my exam',
    href: '/book-appointment',
  },
  {
    key: 'not-sure',
    label: 'Not sure',
    heading: 'A quick baseline exam helps',
    body: 'Not remembering your last visit is a great sign it’s time for a fresh check. We’ll review your vision, screen for early changes, and explain everything clearly.',
    cta: 'Request an exam',
    href: '/book-appointment',
  },
];

interface QuickCheckBannerProps {
  eyebrow?: string;
  heading?: string;
  options?: HomeQuickCheckOption[];
}

export default function QuickCheckBanner({
  eyebrow = 'Quick Check',
  heading = 'When was your last eye exam?',
  options,
}: QuickCheckBannerProps) {
  const list = options && options.length > 0 ? options : DEFAULT_OPTIONS;
  const [selected, setSelected] = useState<CheckKey>('1-2-years');
  const active = list.find((o) => o.key === selected) || list[0];

  return (
    <section className="py-14 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#13315C] px-5 py-8 sm:px-12 sm:py-12 shadow-[0_24px_60px_-20px_rgba(19,49,92,0.45)]">
          {/* Decorative Ambient Rings (Matching Approved Artifact) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -left-10 w-36 h-36 rounded-full bg-[#CE278F]/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-12 w-56 h-56 rounded-full border-[24px] border-[#CE278F]/25"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Question + 4 Selectable Pills */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#F59CD2]">
                <Clock className="w-3.5 h-3.5" />
                <span>{eyebrow}</span>
              </div>

              <h2 className="text-2xl sm:text-[32px] font-extrabold text-white leading-tight">
                {heading}
              </h2>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {list.map((opt) => {
                  const isSelected = opt.key === selected;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setSelected(opt.key)}
                      className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                        isSelected
                          ? 'bg-[#B5DCF7] text-[#13315C] shadow-sm'
                          : 'bg-white/5 text-white/90 border border-white/25 hover:bg-white/15'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Dynamic Recommendation Card */}
            <div className="lg:col-span-6">
              <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 sm:p-8 space-y-4">
                <h3 className="text-xl font-bold text-white">{active.heading}</h3>
                <p className="text-sm sm:text-[15px] text-[#DCEEFB]/90 leading-relaxed">
                  {active.body}
                </p>
                <div className="pt-1">
                  <Link
                    href={active.href}
                    className="inline-flex items-center justify-center bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition"
                  >
                    {active.cta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
