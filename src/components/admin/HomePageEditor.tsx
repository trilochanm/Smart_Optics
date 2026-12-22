'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Save,
  RotateCcw,
  ExternalLink,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import HtmlEditor from './HtmlEditor';
import { resolveHomeContent } from '@/lib/cms/homeDefaults';
import type { HomeContent, PageSeo, SiteSettings } from '@/lib/cms/types';

interface HomePageEditorProps {
  settings: Omit<SiteSettings, 'adminPasswordHash'>;
  onChange: (updated: Omit<SiteSettings, 'adminPasswordHash'>) => void;
  onSave: () => void;
}

const IMAGE_PRESETS = [
  { label: 'Clinic Exam Suite', url: '/images/site/eye-clinic.jpg' },
  { label: 'Optometrist Team', url: '/images/site/optometrist-team.jpg' },
  { label: 'OCT & Eye Tech', url: '/images/site/eye-tech-oct.jpg' },
  { label: 'Kids & Family Care', url: '/images/site/hero-1.jpg' },
  { label: 'Emergency / Clinic 2', url: '/images/site/hero-2.jpg' },
  { label: 'Prescription Frames', url: '/images/site/hero-3.jpg' },
  { label: 'Designer Frames', url: '/images/gallery/gallery-02.jpg' },
  { label: 'Sunglasses', url: '/images/site/sunglasses.png' },
  { label: 'Prescription Sunglasses', url: '/images/gallery/gallery-06.jpg' },
  { label: 'Contact Lenses', url: '/images/site/contact-lens.jpg' },
  { label: 'Dry Eye / Why Choose', url: '/images/site/why-choose-us.jpg' },
  { label: 'Myopia / Diagnostics', url: '/images/gallery/gallery-14.jpg' },
  { label: 'Eye Disease Care', url: '/images/gallery/gallery-15.jpg' },
];

export default function HomePageEditor({ settings, onChange, onSave }: HomePageEditorProps) {
  const hc = resolveHomeContent(settings);
  const [openSection, setOpenSection] = useState<string>('hero');

  const updateHc = (patch: Partial<HomeContent>) => {
    onChange({
      ...settings,
      homeContent: {
        ...hc,
        ...patch,
      },
    });
  };

  const updateHomeSeo = (patch: Partial<PageSeo>) => {
    onChange({
      ...settings,
      homeSeo: {
        ...(settings.homeSeo || {}),
        ...patch,
      },
    });
  };

  const resetHomeDefaults = () => {
    onChange({
      ...settings,
      homeContent: undefined,
    });
  };

  const renderSectionHeader = (
    key: string,
    title: string,
    subtitle: string,
    visible?: boolean,
    onToggle?: () => void,
  ) => {
    const isOpen = openSection === key;
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 bg-slate-50 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setOpenSection(isOpen ? '' : key)}
          className="text-left flex-1 min-w-0"
        >
          <div className="text-sm font-extrabold text-[#005A8D]">{title}</div>
          <div className="text-xs text-slate-500 truncate">{subtitle}</div>
        </button>
        <div className="flex items-center gap-2">
          {typeof visible === 'boolean' && onToggle && (
            <button
              type="button"
              onClick={onToggle}
              className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full transition ${
                visible
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{visible ? 'Visible' : 'Hidden'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpenSection(isOpen ? '' : key)}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200"
          >
            {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Top Sticky Save Bar */}
      <div className="sticky top-3 z-30 bg-white rounded-2xl border border-slate-200 px-5 py-3.5 shadow-md flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-extrabold text-slate-900">Home Page Content Editor</h1>
          <p className="text-xs text-slate-500">
            Edit, add, hide, or delete content for every section of the Home Page (/).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:text-[#005A8D] hover:bg-slate-50"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live Home</span>
          </Link>
          <button
            type="button"
            onClick={resetHomeDefaults}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="button"
            onClick={onSave}
            className="inline-flex items-center gap-1.5 bg-[#005A8D] hover:bg-[#062842] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm transition"
          >
            <Save className="w-4 h-4" />
            <span>Save Home Page</span>
          </button>
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        {renderSectionHeader('hero', '1. Hero Section', `${hc.heroTitlePrefix}${hc.heroTitleHighlight}${hc.heroTitleSuffix}`)}
        {openSection === 'hero' && (
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Top Pink Badge Pill
              </label>
              <input
                value={hc.heroBadge}
                onChange={(e) => updateHc({ heroBadge: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Headline Prefix
              </label>
              <input
                value={hc.heroTitlePrefix}
                onChange={(e) => updateHc({ heroTitlePrefix: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Highlighted Pink Word
              </label>
              <input
                value={hc.heroTitleHighlight}
                onChange={(e) => updateHc({ heroTitleHighlight: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold text-[#CE278F]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Headline Suffix
              </label>
              <input
                value={hc.heroTitleSuffix}
                onChange={(e) => updateHc({ heroTitleSuffix: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Hero Subtitle
              </label>
              <textarea
                rows={2}
                value={hc.heroSubtitle}
                onChange={(e) => updateHc({ heroSubtitle: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Primary Button Label
              </label>
              <input
                value={hc.heroPrimaryCtaLabel}
                onChange={(e) => updateHc({ heroPrimaryCtaLabel: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Primary Button Link
              </label>
              <input
                value={hc.heroPrimaryCtaHref}
                onChange={(e) => updateHc({ heroPrimaryCtaHref: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Secondary Button Label
              </label>
              <input
                value={hc.heroSecondaryCtaLabel}
                onChange={(e) => updateHc({ heroSecondaryCtaLabel: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Secondary Button Link
              </label>
              <input
                value={hc.heroSecondaryCtaHref}
                onChange={(e) => updateHc({ heroSecondaryCtaHref: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Floating Top-Left Badge
              </label>
              <input
                value={hc.heroFloatTop}
                onChange={(e) => updateHc({ heroFloatTop: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Floating Bottom-Right Badge
              </label>
              <input
                value={hc.heroFloatBottom}
                onChange={(e) => updateHc({ heroFloatBottom: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Interactive Eye Card Caption
              </label>
              <input
                value={hc.heroCursorHint}
                onChange={(e) => updateHc({ heroCursorHint: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2 space-y-2 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase text-slate-600">
                  Popular Quick-Access Pills
                </label>
                <button
                  type="button"
                  onClick={() =>
                    updateHc({
                      heroPopularLinks: [
                        ...hc.heroPopularLinks,
                        { label: 'New link', href: '/eye-exams/adult-senior-eye-exams' },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#005A8D]"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Pill
                </button>
              </div>
              {hc.heroPopularLinks.map((pill, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                  <input
                    value={pill.label}
                    onChange={(e) => {
                      const next = [...hc.heroPopularLinks];
                      next[idx] = { ...next[idx], label: e.target.value };
                      updateHc({ heroPopularLinks: next });
                    }}
                    className="sm:col-span-5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                  <input
                    value={pill.href}
                    onChange={(e) => {
                      const next = [...hc.heroPopularLinks];
                      next[idx] = { ...next[idx], href: e.target.value };
                      updateHc({ heroPopularLinks: next });
                    }}
                    className="sm:col-span-6 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-mono"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateHc({
                        heroPopularLinks: hc.heroPopularLinks.filter((_, i) => i !== idx),
                      })
                    }
                    className="sm:col-span-1 justify-self-end p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2. WHY CHOOSE US */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          'why',
          '2. Why Choose Us Strip (4 Cards)',
          `${hc.whyChooseItems.length} cards`,
          hc.showWhyChoose,
          () => updateHc({ showWhyChoose: !hc.showWhyChoose }),
        )}
        {openSection === 'why' && (
          <div className="p-5 space-y-3">
            {hc.whyChooseItems.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 items-center"
              >
                <input
                  value={item.title}
                  onChange={(e) => {
                    const next = [...hc.whyChooseItems];
                    next[idx] = { ...next[idx], title: e.target.value };
                    updateHc({ whyChooseItems: next });
                  }}
                  className="md:col-span-4 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
                />
                <input
                  value={item.desc}
                  onChange={(e) => {
                    const next = [...hc.whyChooseItems];
                    next[idx] = { ...next[idx], desc: e.target.value };
                    updateHc({ whyChooseItems: next });
                  }}
                  className="md:col-span-7 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateHc({ whyChooseItems: hc.whyChooseItems.filter((_, i) => i !== idx) })
                  }
                  className="md:col-span-1 justify-self-end p-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                updateHc({
                  whyChooseItems: [
                    ...hc.whyChooseItems,
                    { title: 'New Benefit', desc: 'Benefit description' },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005A8D]"
            >
              <Plus className="w-4 h-4" /> Add Card
            </button>
          </div>
        )}
      </div>

      {/* 3. EYE EXAMS GRID */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          'exams',
          '3. Eye Exams Section (8 Cards)',
          `${hc.examsHeading} • ${hc.examCards.length} cards`,
          hc.showExams,
          () => updateHc({ showExams: !hc.showExams }),
        )}
        {openSection === 'exams' && (
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                value={hc.examsEyebrow}
                placeholder="Eyebrow"
                onChange={(e) => updateHc({ examsEyebrow: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                value={hc.examsHeading}
                placeholder="Heading"
                onChange={(e) => updateHc({ examsHeading: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
              />
              <textarea
                rows={2}
                value={hc.examsSubtitle}
                placeholder="Subtitle"
                onChange={(e) => updateHc({ examsSubtitle: e.target.value })}
                className="md:col-span-2 rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            {hc.examCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2.5"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <input
                    value={card.title}
                    placeholder="Title"
                    onChange={(e) => {
                      const next = [...hc.examCards];
                      next[idx] = { ...next[idx], title: e.target.value };
                      updateHc({ examCards: next });
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                  />
                  <input
                    value={card.slug}
                    placeholder="Slug (e.g. eye-exams/myopia-control)"
                    onChange={(e) => {
                      const next = [...hc.examCards];
                      next[idx] = { ...next[idx], slug: e.target.value };
                      updateHc({ examCards: next });
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono"
                  />
                  <select
                    value={card.image}
                    onChange={(e) => {
                      const next = [...hc.examCards];
                      next[idx] = { ...next[idx], image: e.target.value };
                      updateHc({ examCards: next });
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    {IMAGE_PRESETS.map((img) => (
                      <option key={img.url} value={img.url}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    value={card.desc}
                    placeholder="Description"
                    onChange={(e) => {
                      const next = [...hc.examCards];
                      next[idx] = { ...next[idx], desc: e.target.value };
                      updateHc({ examCards: next });
                    }}
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateHc({ examCards: hc.examCards.filter((_, i) => i !== idx) })
                    }
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                updateHc({
                  examCards: [
                    ...hc.examCards,
                    {
                      slug: 'eye-exams/adult-senior-eye-exams',
                      title: 'New Exam Service',
                      desc: 'Short description...',
                      image: '/images/site/eye-clinic.jpg',
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005A8D]"
            >
              <Plus className="w-4 h-4" /> Add Exam Card
            </button>
          </div>
        )}
      </div>

      {/* 4. QUICK CHECK BANNER */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          'quickcheck',
          '4. Quick Check Dark Navy Banner',
          hc.quickCheckHeading,
          hc.showQuickCheck,
          () => updateHc({ showQuickCheck: !hc.showQuickCheck }),
        )}
        {openSection === 'quickcheck' && (
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                value={hc.quickCheckEyebrow}
                onChange={(e) => updateHc({ quickCheckEyebrow: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                value={hc.quickCheckHeading}
                onChange={(e) => updateHc({ quickCheckHeading: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
              />
            </div>
            {hc.quickCheckOptions.map((opt, idx) => (
              <div
                key={opt.key}
                className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <input
                    value={opt.label}
                    placeholder="Button Label"
                    onChange={(e) => {
                      const next = [...hc.quickCheckOptions];
                      next[idx] = { ...next[idx], label: e.target.value };
                      updateHc({ quickCheckOptions: next });
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-bold"
                  />
                  <input
                    value={opt.heading}
                    placeholder="Card Heading"
                    onChange={(e) => {
                      const next = [...hc.quickCheckOptions];
                      next[idx] = { ...next[idx], heading: e.target.value };
                      updateHc({ quickCheckOptions: next });
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                  />
                  <input
                    value={opt.cta}
                    placeholder="CTA Label"
                    onChange={(e) => {
                      const next = [...hc.quickCheckOptions];
                      next[idx] = { ...next[idx], cta: e.target.value };
                      updateHc({ quickCheckOptions: next });
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  value={opt.body}
                  onChange={(e) => {
                    const next = [...hc.quickCheckOptions];
                    next[idx] = { ...next[idx], body: e.target.value };
                    updateHc({ quickCheckOptions: next });
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5. PATIENT REVIEWS */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          'reviews',
          '5. Patient Reviews Section',
          `${hc.reviewsHeading} • ${settings.testimonials.length} reviews`,
          hc.showReviews,
          () => updateHc({ showReviews: !hc.showReviews }),
        )}
        {openSection === 'reviews' && (
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <input
                value={hc.reviewsEyebrow}
                placeholder="Eyebrow"
                onChange={(e) => updateHc({ reviewsEyebrow: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                value={hc.reviewsHeading}
                placeholder="Heading"
                onChange={(e) => updateHc({ reviewsHeading: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
              />
              <input
                value={hc.reviewsScore}
                placeholder="Rating (e.g. 4.9)"
                onChange={(e) => updateHc({ reviewsScore: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold"
              />
              <input
                value={hc.reviewsCountLabel}
                placeholder="Count label"
                onChange={(e) => updateHc({ reviewsCountLabel: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            {settings.testimonials.map((rev, idx) => (
              <div
                key={rev.id}
                className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                  <input
                    value={rev.author}
                    placeholder="Patient Name"
                    onChange={(e) => {
                      const next = [...settings.testimonials];
                      next[idx] = { ...next[idx], author: e.target.value };
                      onChange({ ...settings, testimonials: next });
                    }}
                    className="sm:col-span-5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                  />
                  <input
                    value={rev.date}
                    placeholder="Date (e.g. 2 weeks ago)"
                    onChange={(e) => {
                      const next = [...settings.testimonials];
                      next[idx] = { ...next[idx], date: e.target.value };
                      onChange({ ...settings, testimonials: next });
                    }}
                    className="sm:col-span-4 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                  />
                  <select
                    value={rev.rating}
                    onChange={(e) => {
                      const next = [...settings.testimonials];
                      next[idx] = { ...next[idx], rating: Number(e.target.value) };
                      onChange({ ...settings, testimonials: next });
                    }}
                    className="sm:col-span-2 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                  >
                    {[5, 4, 3].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...settings,
                        testimonials: settings.testimonials.filter((_, i) => i !== idx),
                      })
                    }
                    className="sm:col-span-1 justify-self-end p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={rev.text}
                  onChange={(e) => {
                    const next = [...settings.testimonials];
                    next[idx] = { ...next[idx], text: e.target.value };
                    onChange({ ...settings, testimonials: next });
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...settings,
                  testimonials: [
                    ...settings.testimonials,
                    {
                      id: `t_${Date.now()}`,
                      author: 'New Patient',
                      rating: 5,
                      date: 'Just now',
                      text: 'Patient review quote...',
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005A8D]"
            >
              <Plus className="w-4 h-4" /> Add Review
            </button>
          </div>
        )}
      </div>

      {/* 6. EYEWEAR SECTION */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          'eyewear',
          '6. Eyewear Section (5 Cards & Interactive Tools)',
          `${hc.eyewearHeading} • ${hc.eyewearCards.length} cards`,
          hc.showEyewear,
          () => updateHc({ showEyewear: !hc.showEyewear }),
        )}
        {openSection === 'eyewear' && (
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                value={hc.eyewearEyebrow}
                onChange={(e) => updateHc({ eyewearEyebrow: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                value={hc.eyewearHeading}
                onChange={(e) => updateHc({ eyewearHeading: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
              />
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
              <input
                type="checkbox"
                checked={hc.showEyewearTools}
                onChange={(e) => updateHc({ showEyewearTools: e.target.checked })}
              />
              <span>Show Interactive Sunglass Tint Tester &amp; Face Shape Frame Finder</span>
            </label>

            {hc.eyewearCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <input
                    value={card.title}
                    onChange={(e) => {
                      const next = [...hc.eyewearCards];
                      next[idx] = { ...next[idx], title: e.target.value };
                      updateHc({ eyewearCards: next });
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                  />
                  <input
                    value={card.href}
                    onChange={(e) => {
                      const next = [...hc.eyewearCards];
                      next[idx] = { ...next[idx], href: e.target.value };
                      updateHc({ eyewearCards: next });
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono"
                  />
                  <select
                    value={card.image}
                    onChange={(e) => {
                      const next = [...hc.eyewearCards];
                      next[idx] = { ...next[idx], image: e.target.value };
                      updateHc({ eyewearCards: next });
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    {IMAGE_PRESETS.map((img) => (
                      <option key={img.url} value={img.url}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    value={card.desc}
                    onChange={(e) => {
                      const next = [...hc.eyewearCards];
                      next[idx] = { ...next[idx], desc: e.target.value };
                      updateHc({ eyewearCards: next });
                    }}
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateHc({ eyewearCards: hc.eyewearCards.filter((_, i) => i !== idx) })
                    }
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 7. ABOUT US SECTION */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          'about',
          '7. About Us Section',
          hc.aboutHeading,
          hc.showAbout,
          () => updateHc({ showAbout: !hc.showAbout }),
        )}
        {openSection === 'about' && (
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              value={hc.aboutEyebrow}
              placeholder="Eyebrow"
              onChange={(e) => updateHc({ aboutEyebrow: e.target.value })}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              value={hc.aboutHeading}
              placeholder="Heading"
              onChange={(e) => updateHc({ aboutHeading: e.target.value })}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
            />
            <textarea
              rows={3}
              value={hc.aboutBody}
              onChange={(e) => updateHc({ aboutBody: e.target.value })}
              className="md:col-span-2 rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              value={hc.aboutImage}
              placeholder="Photo URL"
              onChange={(e) => updateHc({ aboutImage: e.target.value })}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              value={hc.aboutBadgeTitle}
              placeholder="Photo Overlay Title"
              onChange={(e) => updateHc({ aboutBadgeTitle: e.target.value })}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              value={hc.aboutBadgeEyebrow}
              placeholder="Photo Overlay Eyebrow"
              onChange={(e) => updateHc({ aboutBadgeEyebrow: e.target.value })}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              value={hc.aboutBadgePill}
              placeholder="Photo Overlay Pill"
              onChange={(e) => updateHc({ aboutBadgePill: e.target.value })}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        )}
      </div>

      {/* 8. BLOG & CONTACT HEADINGS */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          'blogcontact',
          '8. Blog & Contact Section Headings',
          `${hc.blogHeading} / ${hc.contactHeading}`,
        )}
        {openSection === 'blogcontact' && (
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-600">Blog Section</span>
              <label className="inline-flex items-center gap-2 text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={hc.showBlog}
                  onChange={(e) => updateHc({ showBlog: e.target.checked })}
                />
                <span>Show Blog Section</span>
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                value={hc.blogEyebrow}
                onChange={(e) => updateHc({ blogEyebrow: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                value={hc.blogHeading}
                onChange={(e) => updateHc({ blogHeading: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
              />
              <input
                value={hc.blogCtaLabel}
                onChange={(e) => updateHc({ blogCtaLabel: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <span className="text-xs font-bold uppercase text-slate-600">Contact Section</span>
              <label className="inline-flex items-center gap-2 text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={hc.showContact}
                  onChange={(e) => updateHc({ showContact: e.target.checked })}
                />
                <span>Show Contact &amp; Map Section</span>
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                value={hc.contactEyebrow}
                onChange={(e) => updateHc({ contactEyebrow: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                value={hc.contactHeading}
                onChange={(e) => updateHc({ contactHeading: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
              />
              <input
                value={hc.contactFormHeading}
                onChange={(e) => updateHc({ contactFormHeading: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
              />
              <input
                value={hc.contactFormSubtitle}
                onChange={(e) => updateHc({ contactFormSubtitle: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                value={hc.contactEmergencyTitle}
                onChange={(e) => updateHc({ contactEmergencyTitle: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold text-[#CE278F]"
              />
              <input
                value={hc.contactEmergencyBody}
                onChange={(e) => updateHc({ contactEmergencyBody: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
        )}
      </div>

      {/* 9. OPTIONAL CUSTOM HTML BLOCK */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          'customhtml',
          '9. Extra Custom HTML Section (Optional)',
          settings.homeCustomHtml?.trim() ? 'Custom HTML active' : 'Empty',
        )}
        {openSection === 'customhtml' && (
          <div className="p-5">
            <HtmlEditor
              value={settings.homeCustomHtml || ''}
              onChange={(html) => onChange({ ...settings, homeCustomHtml: html })}
              minHeight="180px"
            />
          </div>
        )}
      </div>

      {/* 10. HOME PAGE ON-PAGE SEO, ALT TAGS & CUSTOM SCRIPTS */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          'homeseo',
          '10. Home Page On-Page SEO, Alt Tags & Custom Scripts',
          settings.homeMetaTitle || `${settings.siteName} | Eye Exams & Designer Eyewear in Mississauga`,
        )}
        {openSection === 'homeseo' && (
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold uppercase text-slate-600">Meta Title</label>
                  <span className="text-[10px] font-mono text-slate-400">
                    {(settings.homeMetaTitle || '').length}/60
                  </span>
                </div>
                <input
                  value={settings.homeMetaTitle || ''}
                  onChange={(e) => onChange({ ...settings, homeMetaTitle: e.target.value })}
                  placeholder={`${settings.siteName} | Eye Exams & Designer Eyewear in Mississauga`}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Focus / Meta Keywords
                </label>
                <input
                  value={settings.homeSeo?.metaKeywords || ''}
                  onChange={(e) => updateHomeSeo({ metaKeywords: e.target.value })}
                  placeholder="optometrist mississauga, eye exam, designer eyewear"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold uppercase text-slate-600">
                    Meta Description
                  </label>
                  <span className="text-[10px] font-mono text-slate-400">
                    {(settings.homeMetaDescription || '').length}/160
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={settings.homeMetaDescription || ''}
                  onChange={(e) => onChange({ ...settings, homeMetaDescription: e.target.value })}
                  placeholder="Comprehensive eye exams, myopia control, dry eye therapy, and designer eyewear in Mississauga..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Canonical URL
                </label>
                <input
                  value={settings.homeSeo?.canonicalUrl || ''}
                  onChange={(e) => updateHomeSeo({ canonicalUrl: e.target.value })}
                  placeholder="https://www.smartopticals.ca/"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Robots Indexing
                </label>
                <select
                  value={settings.homeSeo?.robots || 'index, follow'}
                  onChange={(e) =>
                    updateHomeSeo({ robots: e.target.value as PageSeo['robots'] })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm bg-white"
                >
                  <option value="index, follow">index, follow</option>
                  <option value="noindex, follow">noindex, follow</option>
                  <option value="index, nofollow">index, nofollow</option>
                  <option value="noindex, nofollow">noindex, nofollow</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  About Section Photo Alt Tag
                </label>
                <input
                  value={settings.homeSeo?.heroImageAlt || ''}
                  onChange={(e) => updateHomeSeo({ heroImageAlt: e.target.value })}
                  placeholder="Smart Opticals Optometrists and Optical Team in Mississauga"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                value={settings.homeSeo?.ogTitle || ''}
                onChange={(e) => updateHomeSeo({ ogTitle: e.target.value })}
                placeholder="Open Graph Title"
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                value={settings.homeSeo?.ogDescription || ''}
                onChange={(e) => updateHomeSeo({ ogDescription: e.target.value })}
                placeholder="Open Graph Description"
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                value={settings.homeSeo?.ogImage || ''}
                onChange={(e) => updateHomeSeo({ ogImage: e.target.value })}
                placeholder="Open Graph Image URL"
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase text-slate-600">
                  Home Page Custom Scripts / JSON-LD
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const schema = `<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Optician",\n  "name": "${settings.siteName}",\n  "url": "https://www.smartopticals.ca/",\n  "telephone": "${settings.phone}"\n}\n</script>`;
                    updateHomeSeo({
                      customHeadScripts: settings.homeSeo?.customHeadScripts?.trim()
                        ? `${settings.homeSeo.customHeadScripts.trim()}\n\n${schema}`
                        : schema,
                    });
                  }}
                  className="text-xs font-bold text-[#005A8D] hover:underline"
                >
                  + Insert Optician JSON-LD
                </button>
              </div>
              <textarea
                rows={4}
                spellCheck={false}
                value={settings.homeSeo?.customHeadScripts || ''}
                onChange={(e) => updateHomeSeo({ customHeadScripts: e.target.value })}
                placeholder='<script type="application/ld+json">...</script>'
                className="w-full rounded-xl border border-slate-300 bg-slate-950 text-emerald-300 font-mono text-xs p-3"
              />
            </div>

            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 space-y-1">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Google Snippet Preview
              </div>
              <div className="text-xs text-emerald-700 truncate">https://www.smartopticals.ca/</div>
              <div className="text-sm font-bold text-blue-700 truncate">
                {settings.homeMetaTitle ||
                  `${settings.siteName} | Eye Exams & Designer Eyewear in Mississauga`}
              </div>
              <div className="text-xs text-slate-600 line-clamp-2">
                {settings.homeMetaDescription ||
                  settings.tagline ||
                  'Comprehensive eye exams, myopia control, dry eye therapy, and designer eyewear in Mississauga.'}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
