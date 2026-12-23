import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  Camera,
  Check,
  ChevronRight,
  Clock,
  Eye,
  Glasses,
  Home,
  Layers,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { readDb } from '@/lib/cms/db';
import { getHeroFallbackImage, resolvePageSections } from '@/lib/cms/pageDefaults';
import { renderHeadScripts } from '@/lib/cms/headScripts';
import type { PageSectionKey } from '@/lib/cms/types';
import SiteShell from '@/components/SiteShell';
import QuickAppointmentCard from '@/components/QuickAppointmentCard';
import FaqAccordion from '@/components/FaqAccordion';
import BrandLogo, { getBrandHref } from '@/components/BrandLogo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fullSlug = slug.join('/');
  const db = readDb();
  const page = db.pages.find((p) => p.slug === fullSlug && p.status === 'published');
  if (!page) return { title: 'Page Not Found | Smart Opticals' };
  const title = page.metaTitle || `${page.title} | Smart Opticals`;
  const description = page.metaDescription || page.subtitle;
  const seo = page.seo || {};
  const robotsVal = seo.robots || 'index, follow';

  return {
    title,
    description,
    ...(seo.metaKeywords ? { keywords: seo.metaKeywords } : {}),
    ...(seo.canonicalUrl ? { alternates: { canonical: seo.canonicalUrl } } : {}),
    robots: {
      index: !robotsVal.includes('noindex'),
      follow: !robotsVal.includes('nofollow'),
    },
    openGraph: {
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      ...(seo.ogImage || page.heroImage
        ? { images: [{ url: seo.ogImage || page.heroImage }] }
        : {}),
    },
  };
}

const FEATURE_CARD_ICONS = [Glasses, Target, Search, Eye, Layers, ShieldCheck];

function getSummaryIcon(slug: string, category: string) {
  if (slug.includes('practice')) return Home;
  if (slug.includes('optometrists')) return Users;
  if (slug.includes('technology')) return Camera;
  if (category === 'eyewear') return Glasses;
  return Sparkles;
}

export default async function DynamicCmsPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const fullSlug = slug.join('/');
  const db = readDb();
  const page = db.pages.find((p) => p.slug === fullSlug && p.status === 'published');

  if (!page) notFound();

  const isEyeExam = page.category === 'eye-exams';
  const categoryLabel =
    page.category === 'eye-exams'
      ? 'Eye Exams'
      : page.category === 'eyewear'
      ? 'Eyewear'
      : page.category === 'about'
      ? 'About Us'
      : page.category === 'locations'
      ? 'Locations'
      : 'Services';

  const primaryLocation = db.locations[0];
  const clinicAddress = primaryLocation?.address || db.settings.address;
  const clinicPhone = primaryLocation?.phone || db.settings.phone;
  const heroImage = page.heroImage || getHeroFallbackImage(page.slug, page.category);
  const SummaryIcon = getSummaryIcon(page.slug, page.category);

  const sec = resolvePageSections(page, db.settings.faqs, clinicAddress);

  const renderSection = (key: PageSectionKey) => {
    switch (key) {
      case 'team':
        if (!sec.showTeamGrid || sec.teamMembers.length === 0) return null;
        return (
          <section key="team" className="py-14 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
                {sec.teamEyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mt-1 mb-8">
                {sec.teamHeading}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {sec.teamMembers.map((doc, idx) => (
                  <div
                    key={`${doc.name}-${idx}`}
                    className="bg-white rounded-[24px] overflow-hidden border border-[#E5EEF7] shadow-2xs flex flex-col"
                  >
                    <div
                      className={`aspect-[4/3] overflow-hidden ${
                        idx % 2 === 1 ? 'bg-[#FCE7F5]' : 'bg-[#E5EFF9]'
                      }`}
                    >
                      {doc.image && (
                        <img
                          src={doc.image}
                          alt={doc.imageAlt || doc.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="p-6 space-y-2">
                      <h3 className="text-lg font-extrabold text-[#163A63]">{doc.name}</h3>
                      <div className="text-xs font-bold text-[#CE278F]">{doc.role}</div>
                      <p className="text-sm text-[#516378] leading-relaxed pt-1">{doc.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'features':
        if (!sec.showFeatureGrid || sec.featureCards.length === 0) return null;
        return (
          <section key="features" className="py-14 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
                {sec.featureEyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mt-1 mb-8">
                {sec.featureHeading}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {sec.featureCards.map((card, idx) => {
                  const Icon = FEATURE_CARD_ICONS[idx % FEATURE_CARD_ICONS.length];
                  return (
                    <div
                      key={`${card.title}-${idx}`}
                      className="bg-white rounded-2xl p-6 border border-[#E5EEF7] shadow-2xs space-y-3"
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-[#163A63] text-[16px]">{card.title}</h3>
                      <p className="text-sm text-[#516378] leading-relaxed">{card.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 'brands':
        if (!sec.showBrandsGrid || sec.brandItems.length === 0) return null;
        return (
          <section key="brands" className="py-14 bg-[#FDF2F8] border-y border-[#FADCF0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
                {sec.brandsEyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mt-1 mb-8">
                {sec.brandsHeading}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                {sec.brandItems.map((brand, idx) => {
                  const href = getBrandHref(brand);
                  const cardClass =
                    'bg-white rounded-2xl p-5 border border-[#FADCF0]/70 shadow-[0_8px_24px_-12px_rgba(22,58,99,0.1)] h-28 flex items-center justify-center hover:border-[#CE278F]/50 hover:shadow-[0_12px_28px_-10px_rgba(22,58,99,0.16)] transition-all';
                  return href ? (
                    <Link key={`${brand}-${idx}`} href={href} className={cardClass} aria-label={`${brand} Eyewear Mississauga`}>
                      <BrandLogo name={brand} className="max-h-16" />
                    </Link>
                  ) : (
                    <div key={`${brand}-${idx}`} className={cardClass}>
                      <BrandLogo name={brand} className="max-h-16" />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 'practice':
        if (!sec.showPracticeGallery || sec.practicePhotos.length === 0) return null;
        return (
          <section key="practice" className="py-14 bg-[#F8FAFC] border-y border-[#E5EEF7]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
                {sec.practiceEyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mt-1 mb-8">
                {sec.practiceHeading}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {sec.practicePhotos.map((img, idx) => (
                  <div
                    key={`${img.src}-${idx}`}
                    className="rounded-2xl overflow-hidden bg-white p-1.5 border border-[#E5EEF7] shadow-2xs"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full aspect-[4/3] object-cover rounded-xl"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'editorial':
        if (!sec.showEditorial) return null;
        return (
          <section key="editorial" className="py-12 sm:py-14 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className={sec.showVisitCard ? 'lg:col-span-8' : 'lg:col-span-12'}>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F] block mb-2">
                    {sec.editorialEyebrow}
                  </span>
                  {page.slug.startsWith('designer-eyeglasses-mississauga/') && (
                    <div className="inline-flex items-center bg-white border border-[#E5EEF7] rounded-2xl px-6 py-4 shadow-2xs mb-6">
                      <BrandLogo
                        name={page.title.replace(/\s*(Eyewear|Glasses)\s*Mississauga.*$/i, '').trim()}
                        className="max-h-14"
                      />
                    </div>
                  )}
                  <div
                    className="cms-prose"
                    dangerouslySetInnerHTML={{ __html: page.htmlContent }}
                  />
                </div>

                {sec.showVisitCard && (
                  <aside className="lg:col-span-4">
                    <div className="bg-[#F1F6FB] rounded-3xl p-7 border border-[#E2ECF5] space-y-4">
                      <h3 className="text-lg font-extrabold text-[#163A63]">
                        Visit {db.settings.siteName}
                      </h3>
                      <div className="space-y-3 text-sm text-[#516378]">
                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#CE278F] shrink-0 mt-1" />
                          <span>{clinicAddress}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <Phone className="w-4 h-4 text-[#CE278F] shrink-0" />
                          <a
                            href={`tel:${clinicPhone.replace(/[^0-9]/g, '')}`}
                            className="font-semibold text-[#163A63] hover:text-[#CE278F] transition"
                          >
                            {clinicPhone}
                          </a>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <Clock className="w-4 h-4 text-[#CE278F] shrink-0 mt-1" />
                          <div>
                            <div>{primaryLocation?.weekdayHours || 'Mon–Fri 12:00–7:00'}</div>
                            <div>{primaryLocation?.weekendHours || 'Sat–Sun 10:00–5:00'}</div>
                          </div>
                        </div>
                      </div>
                      <div className="pt-2">
                        <Link
                          href="/book-appointment"
                          className="inline-flex items-center justify-center bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-xs transition"
                        >
                          Book Appointment
                        </Link>
                      </div>
                      {page.category === 'locations' && (
                        <div className="pt-4 border-t border-[#DCE7F2] space-y-2.5">
                          <div className="text-xs font-extrabold uppercase tracking-wider text-[#163A63]">
                            Direct Insurance Billing
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { name: 'Manulife', src: '/images/insurance/manulife.png' },
                              { name: 'GreenShield', src: '/images/insurance/greenshield.jpg' },
                              { name: 'Desjardins', src: '/images/insurance/desjardins.png' },
                              { name: 'Canada Life', src: '/images/insurance/canada-life.png' },
                              { name: 'Blue Cross', src: '/images/insurance/bluecross.png' },
                              { name: 'Sun Life', src: '/images/insurance/sunlife.png' },
                            ].map((ins) => (
                              <div
                                key={ins.name}
                                className="bg-white rounded-xl p-2 h-11 flex items-center justify-center border border-[#E5EEF7]"
                              >
                                <img
                                  src={ins.src}
                                  alt={ins.name}
                                  className="max-h-7 w-auto object-contain"
                                  loading="lazy"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </aside>
                )}
              </div>
            </div>
          </section>
        );

      case 'checklist':
        if (
          !sec.showChecklist ||
          (sec.checklistLeft.length === 0 && sec.checklistRight.length === 0)
        ) {
          return null;
        }
        return (
          <section key="checklist" className="py-10 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
                {sec.checklistEyebrow}
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                {sec.checklistLeft.length > 0 && (
                  <div className="bg-white rounded-3xl p-7 border border-[#E5EEF7] shadow-2xs space-y-3">
                    {sec.checklistLeft.map((item, idx) => (
                      <div
                        key={`${item}-${idx}`}
                        className="flex items-start gap-3 text-sm text-[#334155]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}

                {sec.checklistRight.length > 0 && (
                  <div className="bg-[#F4F8FC] rounded-3xl p-7 border border-[#E5EEF7] space-y-3">
                    {sec.checklistRight.map((item, idx) => (
                      <div
                        key={`${item}-${idx}`}
                        className="flex items-start gap-3 text-sm text-[#334155]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        );

      case 'expect':
        if (!sec.showExpectSteps || sec.expectSteps.length === 0) return null;
        return (
          <section key="expect" className="py-10 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative overflow-hidden rounded-[28px] bg-[#13315C] p-8 sm:p-12">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 right-16 w-48 h-48 rounded-full border-[22px] border-[#CE278F]/25"
                />
                <div className="relative z-10">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#F59CD2]">
                    {sec.expectEyebrow}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 mb-8">
                    {sec.expectHeading}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {sec.expectSteps.map((st, idx) => (
                      <div
                        key={`${st.step}-${idx}`}
                        className="bg-white/10 border border-white/10 rounded-2xl p-5 space-y-2"
                      >
                        <span className="text-xs font-extrabold text-[#F59CD2]">{st.step}</span>
                        <h3 className="font-bold text-white text-[15px]">{st.title}</h3>
                        <p className="text-sm text-[#DCEEFB]/90 leading-relaxed">{st.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'faqs':
        if (!sec.showFaqs || sec.faqs.length === 0) return null;
        return (
          <section key="faqs" className="py-14 sm:py-16 bg-[#F8FAFC] border-t border-[#E5EEF7]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-4">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
                    {sec.faqsEyebrow}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mt-1 leading-tight">
                    {sec.faqsHeading}
                  </h2>
                </div>
                <div className="lg:col-span-8">
                  <FaqAccordion
                    faqs={sec.faqs.map((f, i) => ({
                      id: `${page.id}-faq-${i}`,
                      question: f.question,
                      answer: f.answer,
                    }))}
                  />
                </div>
              </div>
            </div>
          </section>
        );

      case 'serving':
        if (!sec.showServingBand) return null;
        return (
          <section key="serving" className="py-14 bg-[#EAF3FB] border-t border-[#DCEAF7]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
                  {sec.servingEyebrow}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mt-1">
                  {sec.servingHeading}
                </h2>
                <p className="text-sm sm:text-[15px] text-[#516378] mt-2 leading-relaxed">
                  {sec.servingDescription}
                </p>
              </div>
              <Link
                href={sec.servingCtaHref || '/book-appointment'}
                className="shrink-0 inline-flex items-center justify-center bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-md transition"
              >
                {sec.servingCtaLabel || 'Book Appointment'}
              </Link>
            </div>
          </section>
        );

      default: {
        if (key.startsWith('custom:')) {
          const blockId = key.slice(7);
          const block = sec.customBlocks.find((b) => b.id === blockId);
          if (!block || !block.visible) return null;
          return (
            <section key={key} className="py-12 sm:py-14 bg-white border-t border-[#EDF3F9]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {block.eyebrow && (
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F] block mb-2">
                    {block.eyebrow}
                  </span>
                )}
                {block.title && (
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mb-6">
                    {block.title}
                  </h2>
                )}
                <div className="cms-prose" dangerouslySetInnerHTML={{ __html: block.html }} />
              </div>
            </section>
          );
        }
        return null;
      }
    }
  };

  return (
    <SiteShell>
      {renderHeadScripts(page.seo?.customHeadScripts)}
      {/* 1. Hero Section */}
      <section className="relative bg-[#F4F9FD] py-12 sm:py-16 overflow-hidden border-b border-[#DCEEFB]">
        <div className="pointer-events-none absolute -top-20 right-10 w-80 h-80 rounded-full bg-[#DCEEFB]/70" />
        <div className="pointer-events-none absolute top-14 right-24 w-24 h-24 rounded-full border-[8px] border-[#F5C2E2]/80" />
        <div className="pointer-events-none absolute bottom-6 left-[42%] w-32 h-20 dot-grid-pink opacity-75 hidden lg:block" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-medium text-[#516378]">
                <Link href="/" className="text-[#1D6DA8] hover:underline">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span>{categoryLabel}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[#163A63] font-semibold">{page.title}</span>
              </div>

              {sec.heroBadge && (
                <div className="inline-flex items-center bg-white border border-[#F3C8E2] text-[#CE278F] text-xs font-semibold px-4 py-1.5 rounded-full">
                  {sec.heroBadge}
                </div>
              )}

              <h1 className="text-[2rem] sm:text-4xl lg:text-5xl font-extrabold text-[#163A63] tracking-tight leading-[1.08]">
                {sec.heroHeading}
              </h1>

              {page.subtitle && (
                <p className="text-[#516378] text-base sm:text-[17px] max-w-2xl leading-relaxed">
                  {page.subtitle}
                </p>
              )}

              {!isEyeExam && (
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    href="/book-appointment"
                    className="w-full sm:w-auto inline-flex items-center justify-center bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-md transition"
                  >
                    Book Appointment
                  </Link>
                  <a
                    href={`tel:${clinicPhone.replace(/[^0-9]/g, '')}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F8FBFE] text-[#163A63] border border-[#D4E2F0] font-semibold text-sm px-6 py-3.5 rounded-full transition"
                  >
                    <Phone className="w-4 h-4 text-[#1D6DA8]" />
                    <span>{clinicPhone}</span>
                  </a>
                </div>
              )}

              {heroImage && (
                <div className="pt-2 max-w-xl">
                  <div className="rounded-[24px] overflow-hidden bg-white p-2 shadow-[0_18px_45px_-15px_rgba(22,58,99,0.14)] border border-white">
                    <img
                      src={heroImage}
                      alt={page.seo?.heroImageAlt || page.title}
                      className="w-full aspect-[16/9] object-cover rounded-[18px]"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              {isEyeExam ? (
                <QuickAppointmentCard
                  defaultService={page.title}
                  locations={db.locations}
                  phone={clinicPhone}
                />
              ) : (
                <div className="bg-white rounded-[26px] p-7 shadow-[0_22px_55px_-18px_rgba(22,58,99,0.14)] border border-[#E5EEF7] space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center shrink-0">
                      <SummaryIcon className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl font-extrabold text-[#163A63] leading-snug">
                      {page.title}
                    </h2>
                  </div>

                  {sec.summaryBullets.length > 0 && (
                    <div className="space-y-2.5">
                      {sec.summaryBullets.map((b, i) => (
                        <div
                          key={`${b}-${i}`}
                          className="flex items-center gap-2.5 bg-[#F4F8FC] rounded-xl px-4 py-3 text-sm font-semibold text-[#163A63]"
                        >
                          <Check className="w-4 h-4 text-[#CE278F] shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic CMS-Ordered Sections */}
      {sec.sectionOrder.map((sectionKey) => renderSection(sectionKey))}
    </SiteShell>
  );
}
