'use client';

import React from 'react';
import { Check, ChevronRight, Eye, Glasses, Search, Target } from 'lucide-react';
import { getHeroFallbackImage, resolvePageSections } from '@/lib/cms/pageDefaults';
import BrandLogo from '@/components/BrandLogo';
import type { CmsPage, FaqItem, PageSectionKey } from '@/lib/cms/types';

interface PageLivePreviewProps {
  page: Partial<CmsPage>;
  defaultFaqs: FaqItem[];
  clinicAddress: string;
  activeBlock: string;
  onSelectBlock: (key: string) => void;
}

const ICONS = [Glasses, Target, Search, Eye];

export default function PageLivePreview({
  page,
  defaultFaqs,
  clinicAddress,
  activeBlock,
  onSelectBlock,
}: PageLivePreviewProps) {
  const sec = resolvePageSections(page, defaultFaqs, clinicAddress);
  const heroImage = page.heroImage || getHeroFallbackImage(page.slug || '', page.category || 'custom');
  const isEyeExam = page.category === 'eye-exams';

  const wrapBlock = (key: string, node: React.ReactNode) => (
    <div
      key={key}
      onClick={() => onSelectBlock(key)}
      className={`cursor-pointer transition relative group ${
        activeBlock === key ? 'ring-2 ring-[#CE278F] ring-inset' : 'hover:ring-1 hover:ring-[#005A8D]/40'
      }`}
      title="Click to edit this section"
    >
      {node}
    </div>
  );

  const renderSection = (key: PageSectionKey) => {
    switch (key) {
      case 'team':
        if (!sec.showTeamGrid || sec.teamMembers.length === 0) return null;
        return wrapBlock(
          'team',
          <section className="py-8 px-6 bg-white border-b border-slate-100">
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#CE278F]">
              {sec.teamEyebrow}
            </div>
            <h2 className="text-xl font-extrabold text-[#163A63] mt-1 mb-4">{sec.teamHeading}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {sec.teamMembers.map((m, i) => (
                <div key={i} className="rounded-2xl border border-[#E5EEF7] overflow-hidden bg-white">
                  {m.image && <img src={m.image} alt={m.name} className="w-full h-28 object-cover" />}
                  <div className="p-3">
                    <div className="font-bold text-sm text-[#163A63]">{m.name}</div>
                    <div className="text-[11px] font-bold text-[#CE278F]">{m.role}</div>
                    <p className="text-xs text-[#516378] mt-1 line-clamp-2">{m.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );

      case 'features':
        if (!sec.showFeatureGrid || sec.featureCards.length === 0) return null;
        return wrapBlock(
          'features',
          <section className="py-8 px-6 bg-white border-b border-slate-100">
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#CE278F]">
              {sec.featureEyebrow}
            </div>
            <h2 className="text-xl font-extrabold text-[#163A63] mt-1 mb-4">
              {sec.featureHeading}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {sec.featureCards.map((c, i) => {
                const Icon = ICONS[i % ICONS.length];
                return (
                  <div key={i} className="rounded-xl border border-[#E5EEF7] p-3.5 space-y-1.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="font-bold text-xs text-[#163A63]">{c.title}</div>
                    <p className="text-[11px] text-[#516378] leading-snug">{c.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>
        );

      case 'brands':
        if (!sec.showBrandsGrid || sec.brandItems.length === 0) return null;
        return wrapBlock(
          'brands',
          <section className="py-8 px-6 bg-[#FDF2F8] border-y border-[#FADCF0]">
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#CE278F]">
              {sec.brandsEyebrow}
            </div>
            <h2 className="text-xl font-extrabold text-[#163A63] mt-1 mb-4">{sec.brandsHeading}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {sec.brandItems.map((b, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-3 flex flex-col items-center justify-center gap-1.5"
                >
                  <BrandLogo name={b} className="h-8 w-auto" />
                  <span className="text-[11px] font-bold text-[#163A63]">{b}</span>
                </div>
              ))}
            </div>
          </section>
        );

      case 'practice':
        if (!sec.showPracticeGallery || sec.practicePhotos.length === 0) return null;
        return wrapBlock(
          'practice',
          <section className="py-8 px-6 bg-[#F8FAFC] border-y border-[#E5EEF7]">
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#CE278F]">
              {sec.practiceEyebrow}
            </div>
            <h2 className="text-xl font-extrabold text-[#163A63] mt-1 mb-4">
              {sec.practiceHeading}
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {sec.practicePhotos.map((p, i) => (
                <img
                  key={i}
                  src={p.src}
                  alt={p.alt}
                  className="w-full h-24 object-cover rounded-xl border border-white shadow-2xs"
                />
              ))}
            </div>
          </section>
        );

      case 'editorial':
        if (!sec.showEditorial) return null;
        return wrapBlock(
          'editorial',
          <section className="py-8 px-6 bg-white border-b border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className={sec.showVisitCard ? 'sm:col-span-8' : 'sm:col-span-12'}>
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#CE278F] mb-2">
                  {sec.editorialEyebrow}
                </div>
                <div
                  className="cms-prose text-sm"
                  dangerouslySetInnerHTML={{ __html: page.htmlContent || '' }}
                />
              </div>
              {sec.showVisitCard && (
                <div className="sm:col-span-4 bg-[#F1F6FB] rounded-2xl p-4 border border-[#E2ECF5] text-xs space-y-2">
                  <div className="font-extrabold text-[#163A63]">Visit Smart Opticals</div>
                  <div className="text-[#516378]">{clinicAddress}</div>
                  <span className="inline-block bg-[#CE278F] text-white font-semibold px-4 py-1.5 rounded-full text-[11px]">
                    Book Appointment
                  </span>
                </div>
              )}
            </div>
          </section>
        );

      case 'checklist':
        if (!sec.showChecklist) return null;
        return wrapBlock(
          'checklist',
          <section className="py-7 px-6 bg-white border-b border-slate-100">
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#CE278F] mb-3">
              {sec.checklistEyebrow}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#E5EEF7] p-4 space-y-1.5">
                {sec.checklistLeft.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#334155]">
                    <Check className="w-3.5 h-3.5 text-[#CE278F] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-[#F4F8FC] border border-[#E5EEF7] p-4 space-y-1.5">
                {sec.checklistRight.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#334155]">
                    <Check className="w-3.5 h-3.5 text-[#CE278F] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'expect':
        if (!sec.showExpectSteps || sec.expectSteps.length === 0) return null;
        return wrapBlock(
          'expect',
          <section className="py-6 px-6 bg-white">
            <div className="rounded-2xl bg-[#13315C] p-6">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#F59CD2]">
                {sec.expectEyebrow}
              </div>
              <h2 className="text-lg font-extrabold text-white mt-1 mb-4">{sec.expectHeading}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {sec.expectSteps.map((st, i) => (
                  <div key={i} className="bg-white/10 rounded-xl p-3 space-y-1">
                    <div className="text-[10px] font-extrabold text-[#F59CD2]">{st.step}</div>
                    <div className="text-xs font-bold text-white">{st.title}</div>
                    <p className="text-[11px] text-[#DCEEFB]/90">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'faqs':
        if (!sec.showFaqs || sec.faqs.length === 0) return null;
        return wrapBlock(
          'faqs',
          <section className="py-8 px-6 bg-[#F8FAFC] border-t border-[#E5EEF7]">
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#CE278F]">
              {sec.faqsEyebrow}
            </div>
            <h2 className="text-lg font-extrabold text-[#163A63] mt-1 mb-3">{sec.faqsHeading}</h2>
            <div className="space-y-2">
              {sec.faqs.map((f, i) => (
                <div key={i} className="bg-white rounded-xl border border-[#E5EEF7] p-3">
                  <div className="text-xs font-bold text-[#163A63]">{f.question}</div>
                  <div className="text-[11px] text-[#516378] mt-1">{f.answer}</div>
                </div>
              ))}
            </div>
          </section>
        );

      case 'serving':
        if (!sec.showServingBand) return null;
        return wrapBlock(
          'serving',
          <section className="py-7 px-6 bg-[#EAF3FB] border-t border-[#DCEAF7] flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-lg">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#CE278F]">
                {sec.servingEyebrow}
              </div>
              <h2 className="text-lg font-extrabold text-[#163A63] mt-0.5">
                {sec.servingHeading}
              </h2>
              <p className="text-xs text-[#516378] mt-1">{sec.servingDescription}</p>
            </div>
            <span className="bg-[#CE278F] text-white text-xs font-semibold px-5 py-2.5 rounded-full">
              {sec.servingCtaLabel}
            </span>
          </section>
        );

      default:
        if (key.startsWith('custom:')) {
          const blockId = key.slice(7);
          const block = sec.customBlocks.find((b) => b.id === blockId);
          if (!block || !block.visible) return null;
          return wrapBlock(
            key,
            <section className="py-8 px-6 bg-white border-t border-slate-100">
              {block.eyebrow && (
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#CE278F] mb-1">
                  {block.eyebrow}
                </div>
              )}
              {block.title && (
                <h2 className="text-xl font-extrabold text-[#163A63] mb-3">{block.title}</h2>
              )}
              <div className="cms-prose text-sm" dangerouslySetInnerHTML={{ __html: block.html }} />
            </section>
          );
        }
        return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="bg-slate-800 text-white px-4 py-2 text-[11px] font-semibold flex items-center justify-between">
        <span>Live Visual Preview — Click any section to edit</span>
        <span className="font-mono text-slate-300">/{page.slug || 'page'}</span>
      </div>

      {/* Hero Preview */}
      {wrapBlock(
        'hero',
        <section className="bg-[#F4F9FD] p-6 border-b border-[#DCEEFB]">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
            <div className="sm:col-span-7 space-y-2.5">
              <div className="flex items-center gap-1 text-[11px] text-[#516378]">
                <span>Home</span>
                <ChevronRight className="w-3 h-3" />
                <span className="font-semibold text-[#163A63]">{page.title}</span>
              </div>
              {sec.heroBadge && (
                <span className="inline-block bg-white border border-[#F3C8E2] text-[#CE278F] text-[10px] font-semibold px-3 py-1 rounded-full">
                  {sec.heroBadge}
                </span>
              )}
              <h1 className="text-2xl font-extrabold text-[#163A63] leading-tight">
                {sec.heroHeading}
              </h1>
              <p className="text-xs text-[#516378] leading-relaxed">{page.subtitle}</p>
              {heroImage && (
                <img
                  src={heroImage}
                  alt={page.title || ''}
                  className="w-full h-36 object-cover rounded-xl border-4 border-white shadow-sm"
                />
              )}
            </div>
            <div className="sm:col-span-5 bg-white rounded-2xl p-4 border border-[#E5EEF7] space-y-2">
              {isEyeExam ? (
                <>
                  <div className="text-[10px] font-extrabold uppercase text-[#CE278F]">
                    Book Online
                  </div>
                  <div className="text-sm font-extrabold text-[#163A63]">
                    Request your appointment
                  </div>
                  <div className="h-7 rounded-lg bg-slate-100" />
                  <div className="h-7 rounded-lg bg-slate-100" />
                  <div className="h-8 rounded-full bg-[#CE278F]/90" />
                </>
              ) : (
                <>
                  <div className="text-sm font-extrabold text-[#163A63]">{page.title}</div>
                  {sec.summaryBullets.map((b, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-1.5 bg-[#F4F8FC] rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#163A63]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#CE278F]" />
                      <span>{b}</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {sec.sectionOrder.map((key) => renderSection(key))}
    </div>
  );
}
