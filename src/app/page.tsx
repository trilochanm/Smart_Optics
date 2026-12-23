import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ShieldCheck,
  Glasses,
  Users,
  CalendarCheck,
  Eye,
  Smile,
  Droplet,
  Droplets,
  CircleDot,
  Search,
  Zap,
  Target,
  ArrowRight,
  Star,
} from 'lucide-react';
import { readDb } from '@/lib/cms/db';
import { resolveHomeContent } from '@/lib/cms/homeDefaults';
import { renderHeadScripts } from '@/lib/cms/headScripts';
import SiteShell from '@/components/SiteShell';
import HomeHero from '@/components/HomeHero';
import QuickCheckBanner from '@/components/QuickCheckBanner';
import EyewearInteractiveTools from '@/components/EyewearInteractiveTools';
import HomeContactSection from '@/components/HomeContactSection';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const db = readDb();
  const s = db.settings;
  const seo = s.homeSeo || {};
  const title = s.homeMetaTitle || `${s.siteName} | Eye Exams & Designer Eyewear in Mississauga`;
  const description =
    s.homeMetaDescription ||
    s.tagline ||
    'Comprehensive eye exams, myopia control, dry eye therapy, and designer eyewear in Mississauga with direct insurance billing.';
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
      type: 'website',
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      ...(seo.ogImage ? { images: [{ url: seo.ogImage }] } : {}),
    },
  };
}

const WHY_ICONS = [ShieldCheck, Glasses, Users, CalendarCheck];
const EXAM_ICONS = [Eye, Smile, Droplet, Droplets, CircleDot, Search, Zap, Target];

export default function HomePage() {
  const db = readDb();
  const { settings, locations, blogPosts } = db;
  const hc = resolveHomeContent(settings);
  const primaryLocation = locations[0];
  const reviews = settings.testimonials.slice(0, 3);
  const recentPosts = blogPosts.filter((p) => p.status === 'published').slice(0, 3);

  const fallbackBlogImages = [
    '/images/site/hero-1.jpg',
    '/images/site/why-choose-us.jpg',
    '/images/site/sunglasses.png',
  ];

  return (
    <SiteShell>
      {renderHeadScripts(settings.homeSeo?.customHeadScripts)}
      {/* 1. Hero Section */}
      <HomeHero
        slides={settings.heroSlides}
        locations={locations}
        phone={settings.phone}
        content={hc}
      />

      {/* 2. Why Choose Us 4-Card Strip */}
      {hc.showWhyChoose && hc.whyChooseItems.length > 0 && (
        <section className="relative py-12 sm:py-14 bg-[#FDF2F8] border-y border-[#FADCF0] overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#F9D7EC]/60"
          />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {hc.whyChooseItems.map((item, idx) => {
                const Icon = WHY_ICONS[idx % WHY_ICONS.length];
                return (
                  <div
                    key={`${item.title}-${idx}`}
                    className="bg-white rounded-2xl p-6 shadow-[0_10px_30px_-14px_rgba(22,58,99,0.12)] border border-white flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#163A63] text-[15px] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#516378] mt-1.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. Eye Exams Section */}
      {hc.showExams && (
        <section id="exams" className="py-16 sm:py-20 bg-[#F4F9FD] border-b border-[#E3EFFA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#1D6DA8]">
                  {hc.examsEyebrow}
                </span>
                <h2 className="text-3xl sm:text-[40px] font-extrabold text-[#163A63] mt-1.5 tracking-tight">
                  {hc.examsHeading}
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-[#516378] max-w-md leading-relaxed">
                {hc.examsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {hc.examCards.map((exam, idx) => {
                const Icon = EXAM_ICONS[idx % EXAM_ICONS.length];
                return (
                  <Link
                    key={`${exam.slug}-${idx}`}
                    href={`/${exam.slug.replace(/^\/+/, '')}`}
                    className="group bg-white rounded-[22px] overflow-hidden border border-[#E5EEF7] hover:border-[#F3B8DC] shadow-[0_10px_28px_-16px_rgba(22,58,99,0.12)] hover:shadow-[0_20px_42px_-16px_rgba(22,58,99,0.16)] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/9] overflow-hidden bg-[#EBF4FC]">
                        <img
                          src={exam.image || '/images/site/eye-clinic.jpg'}
                          alt={exam.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div
                          className={`absolute bottom-3 left-4 w-10 h-10 rounded-xl shadow-sm flex items-center justify-center ${
                            exam.urgent
                              ? 'bg-[#FCE7F5] text-[#CE278F]'
                              : 'bg-[#EBF4FC] text-[#163A63]'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      <div className="p-5 pb-3">
                        <h3 className="font-bold text-[17px] text-[#163A63] group-hover:text-[#CE278F] transition leading-snug">
                          {exam.title}
                        </h3>
                        <p className="text-sm text-[#516378] mt-2 leading-relaxed">{exam.desc}</p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D6DA8] group-hover:text-[#CE278F] transition">
                        <span>Learn more</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 4. Interactive "Quick Check" Dark Navy Banner */}
      {hc.showQuickCheck && (
        <QuickCheckBanner
          eyebrow={hc.quickCheckEyebrow}
          heading={hc.quickCheckHeading}
          options={hc.quickCheckOptions}
        />
      )}

      {/* 5. Patient Reviews Section */}
      {hc.showReviews && (
        <section id="reviews" className="relative py-16 sm:py-20 bg-[#F8FAFC] overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#FCE7F5]/75"
          />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#1D6DA8]">
                  {hc.reviewsEyebrow}
                </span>
                <h2 className="text-3xl sm:text-[40px] font-extrabold text-[#163A63] mt-1.5 tracking-tight">
                  {hc.reviewsHeading}
                </h2>
              </div>

              <div className="inline-flex items-center gap-4 bg-white border border-[#E2ECF5] rounded-2xl px-5 py-3.5 shadow-2xs self-start md:self-auto">
                <span className="text-2xl font-extrabold text-[#CE278F]">{hc.reviewsScore}</span>
                <div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">{hc.reviewsCountLabel}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((t) => (
                <div
                  key={t.id}
                  className="bg-white rounded-[22px] p-6 sm:p-7 border border-[#E5EEF7] shadow-[0_10px_28px_-16px_rgba(22,58,99,0.1)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-[11px] font-semibold bg-[#F1F5F9] text-[#516378] px-2.5 py-0.5 rounded-full">
                        Verified patient
                      </span>
                    </div>
                    <div className="text-3xl font-serif leading-none text-[#CE278F] mb-2">&ldquo;</div>
                    <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">{t.text}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#EBF4FC] text-[#163A63] font-bold text-sm flex items-center justify-center shrink-0">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-[#163A63]">{t.author}</div>
                      <div className="text-xs text-[#64748B]">Google review &middot; {t.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-8">
              <a
                href={settings.socialLinks.google}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#1D6DA8] hover:bg-[#165585] text-white text-sm font-semibold px-6 py-3 rounded-full shadow-xs transition"
              >
                Read all reviews on Google
              </a>
              <a
                href={settings.socialLinks.google}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-white hover:bg-[#F4F9FD] text-[#163A63] border border-[#D4E2F0] text-sm font-semibold px-6 py-3 rounded-full transition"
              >
                Leave us a review
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 6. Eyewear Section */}
      {hc.showEyewear && (
        <section id="eyewear" className="py-16 sm:py-20 bg-[#EAF3FB] border-y border-[#DCEAF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#1D6DA8]">
                {hc.eyewearEyebrow}
              </span>
              <h2 className="text-3xl sm:text-[40px] font-extrabold text-[#163A63] mt-1.5 leading-tight tracking-tight">
                {hc.eyewearHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {hc.eyewearCards.map((card, idx) => (
                <Link
                  key={`${card.title}-${idx}`}
                  href={card.href}
                  className="group bg-white rounded-[22px] overflow-hidden border border-[#DCE8F4] hover:border-[#F3B8DC] shadow-2xs hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F4F9FD]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-[16px] text-[#163A63] group-hover:text-[#CE278F] transition leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#516378] mt-1.5 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1D6DA8] group-hover:text-[#CE278F] transition">
                      Explore{' '}
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {hc.showEyewearTools && <EyewearInteractiveTools />}
          </div>
        </section>
      )}

      {/* 7. About Us Section */}
      {hc.showAbout && (
        <section id="about" className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="relative rounded-[28px] overflow-hidden bg-[#E3EFF8] shadow-[0_20px_50px_-18px_rgba(22,58,99,0.18)] border border-[#E5EEF7] aspect-[4/3] lg:aspect-[5/4]">
                  <img
                    src={hc.aboutImage}
                    alt={settings.homeSeo?.heroImageAlt || `${settings.siteName} Practice Team`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-md border border-white flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#CE278F]">
                        {hc.aboutBadgeEyebrow}
                      </div>
                      <div className="text-sm font-bold text-[#163A63]">{hc.aboutBadgeTitle}</div>
                    </div>
                    <span className="text-xs font-bold bg-[#EBF4FC] text-[#1D6DA8] px-3 py-1 rounded-full shrink-0">
                      {hc.aboutBadgePill}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#1D6DA8]">
                    {hc.aboutEyebrow}
                  </span>
                  <h2 className="text-3xl sm:text-[40px] font-extrabold text-[#163A63] mt-1.5 leading-tight tracking-tight">
                    {hc.aboutHeading}
                  </h2>
                </div>

                <p className="text-[#516378] text-base leading-relaxed">{hc.aboutBody}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                  {hc.aboutLinks.map((item, idx) => (
                    <Link
                      key={`${item.href}-${idx}`}
                      href={item.href}
                      className="group flex items-center justify-between gap-3 bg-white hover:bg-[#F4F9FD] border border-[#DCE5EE] hover:border-[#1D6DA8] rounded-2xl px-5 py-4 transition-all"
                    >
                      <span className="font-bold text-sm sm:text-[15px] text-[#163A63] group-hover:text-[#CE278F] transition">
                        {item.label}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#1D6DA8] group-hover:translate-x-1 transition-transform shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 8. Blog Section */}
      {hc.showBlog && (
        <section id="blog" className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-[#E8F0F8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#1D6DA8]">
                  {hc.blogEyebrow}
                </span>
                <h2 className="text-3xl sm:text-[40px] font-extrabold text-[#163A63] mt-1.5 tracking-tight">
                  {hc.blogHeading}
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D6DA8] hover:text-[#CE278F] transition"
              >
                <span>{hc.blogCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentPosts.map((post, idx) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-[22px] overflow-hidden border border-[#E5EEF7] hover:border-[#F3B8DC] shadow-2xs hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#E5EFF9]">
                    <img
                      src={post.coverImage || fallbackBlogImages[idx % fallbackBlogImages.length]}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#CE278F]">
                        <span className="w-2 h-2 rounded-full bg-[#CE278F]" />
                        <span>{post.category}</span>
                      </div>
                      <h3 className="font-bold text-lg text-[#163A63] group-hover:text-[#CE278F] transition mt-2 leading-snug line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-[#516378] mt-2 leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8.5 Our Insurance Partners */}
      {hc.showInsurance && (
        <section id="insurance-partners" className="py-16 sm:py-20 bg-white border-b border-[#E8F0F8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-[40px] font-extrabold text-[#163A63] tracking-tight">
              {hc.insuranceHeading}
            </h2>
            <p className="text-[#516378] mt-3 max-w-2xl mx-auto text-[15px] sm:text-base leading-relaxed">
              {hc.insuranceSubtitle}
            </p>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 items-center">
              {[
                { name: 'Manulife Financial', src: '/images/insurance/manulife.png' },
                { name: 'GreenShield', src: '/images/insurance/greenshield.jpg' },
                { name: 'Desjardins Insurance', src: '/images/insurance/desjardins.png' },
                { name: 'Canada Life', src: '/images/insurance/canada-life.png' },
                { name: 'Blue Cross', src: '/images/insurance/bluecross.png' },
                { name: 'Sun Life', src: '/images/insurance/sunlife.png' },
                { name: 'RBC Insurance', src: '/images/insurance/rbc.png' },
              ].map((partner) => (
                <div
                  key={partner.name}
                  className="bg-white rounded-2xl border border-[#E5EEF7] p-4 h-24 flex items-center justify-center shadow-[0_6px_20px_-10px_rgba(22,58,99,0.08)] hover:border-[#F3B8DC] hover:shadow-[0_10px_24px_-10px_rgba(22,58,99,0.14)] transition-all"
                >
                  <img
                    src={partner.src}
                    alt={partner.name}
                    className="max-h-14 w-auto object-contain select-none"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            <p className="mt-8 text-base sm:text-lg font-bold text-[#163A63]">
              {hc.insuranceMoreLabel}
            </p>
          </div>
        </section>
      )}

      {/* 9. Contact Us + Book Appointment + Location Map */}
      {hc.showContact && (
        <HomeContactSection settings={settings} primaryLocation={primaryLocation} content={hc} />
      )}

      {/* Optional Owner Custom HTML Block managed from Admin CMS */}
      {settings.homeCustomHtml && settings.homeCustomHtml.trim().length > 0 && (
        <section className="py-12 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="cms-prose"
              dangerouslySetInnerHTML={{ __html: settings.homeCustomHtml }}
            />
          </div>
        </section>
      )}
    </SiteShell>
  );
}
