import React from 'react';
import Link from 'next/link';
import {
  Eye,
  Glasses,
  ShieldCheck,
  Award,
  Sparkles,
  ArrowRight,
  Star,
  CheckCircle2,
  Camera,
} from 'lucide-react';
import { readDb } from '@/lib/cms/db';
import SiteShell from '@/components/SiteShell';
import HomeHero from '@/components/HomeHero';
import BrandsShowcase from '@/components/BrandsShowcase';
import FaqAccordion from '@/components/FaqAccordion';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const db = readDb();
  const { settings, brands, gallery, pages, blogPosts } = db;

  const eyeExamPages = pages.filter((p) => p.category === 'eye-exams' && p.status === 'published');
  const featuredGallery = gallery.slice(0, 8);
  const recentPosts = blogPosts.filter((p) => p.status === 'published').slice(0, 3);

  const productCards = [
    {
      title: 'Prescription Eyewear',
      desc: 'Handpicked designer & classic frames tailored to your exact prescription.',
      image: '/images/site/icon-eyeglasses.png',
      href: '/eyewear/prescription-eyewear',
    },
    {
      title: 'Designer Sunglasses',
      desc: '100% UV400 & polarized sun protection from iconic luxury houses.',
      image: '/images/site/icon-sunglasses.png',
      href: '/eyewear/sunglasses',
    },
    {
      title: 'Advanced Lenses',
      desc: 'Ultra-thin high-index, anti-glare, blue-light & digital progressive lenses.',
      image: '/images/site/icon-lenses.png',
      href: '/eyewear/frames-lenses',
    },
    {
      title: 'Contact Lenses',
      desc: 'Breathable daily, monthly, astigmatism & multifocal contact lenses.',
      image: '/images/site/icon-contacts.png',
      href: '/eyewear/contact-lenses',
    },
  ];

  return (
    <SiteShell>
      {/* Hero Carousel + Right-Side Appointment Form */}
      <HomeHero slides={settings.heroSlides} locations={db.locations} />

      {/* Our Products Quick Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C42382]">
              Complete Optical Boutique
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#005A8D] mt-2">
              Our Eyewear &amp; Vision Products
            </h2>
            <p className="text-slate-600 mt-2">
              Everything your family needs for sharper vision, lasting comfort, and effortless style.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productCards.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-[#C42382]/40 hover:shadow-xl transition-all flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 rounded-2xl bg-white shadow-sm flex items-center justify-center p-3 mb-5 group-hover:scale-105 transition-transform">
                  <img src={card.image} alt={card.title} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-lg font-bold text-[#005A8D] group-hover:text-[#C42382] transition">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{card.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#C42382]">
                  Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Comprehensive Eye Exams Grid */}
      <section className="py-16 sm:py-20 bg-[#062842] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#36B5E5] mb-2">
                <Eye className="w-4 h-4" />
                Licensed Optometry Clinic
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold">
                Comprehensive Eye Exams &amp; Clinical Care
              </h2>
              <p className="text-slate-300 mt-2 max-w-2xl">
                From annual pediatric and senior OHIP-covered exams to dry eye therapy, myopia
                control, and same-day emergency eye care.
              </p>
            </div>
            <Link
              href="/book-appointment"
              className="shrink-0 inline-flex items-center gap-2 bg-[#C42382] hover:bg-[#9E1968] text-white font-bold px-6 py-3 rounded-full shadow-md transition"
            >
              <span>Book an Eye Exam</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {eyeExamPages.map((pg) => (
              <Link
                key={pg.id}
                href={`/${pg.slug}`}
                className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#36B5E5]/60 rounded-2xl p-5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#36B5E5]/15 text-[#36B5E5] flex items-center justify-center mb-4">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-white group-hover:text-[#36B5E5] transition">
                    {pg.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-2 line-clamp-3 leading-relaxed">
                    {pg.subtitle}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#36B5E5]">
                  Learn More <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Smart Opticals + Promo Highlights */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <img
                  src="/images/site/why-choose-us.jpg"
                  alt="Why Choose Smart Opticals Mississauga"
                  className="w-full h-[420px] object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-4 sm:right-6 bg-[#005A8D] text-white rounded-2xl p-5 shadow-xl max-w-[240px]">
                <div className="text-3xl font-extrabold text-[#36B5E5]">100%</div>
                <div className="text-sm font-semibold mt-1">
                  Direct Billing with Major Insurance Providers
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#C42382]">
                Leading Optical Store in Mississauga
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#005A8D] leading-tight">
                Trusted by Mississauga Families for Vision &amp; Style
              </h2>
              <p className="text-slate-600 leading-relaxed">
                At Smart Opticals, we blend state-of-the-art optometric diagnostics with a boutique
                eyewear experience. Whether you are visiting for your child’s annual exam, dry eye
                relief, or custom designer progressives, our certified team guides you every step.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    icon: Award,
                    title: 'Certified Professionals',
                    desc: 'Licensed optometrists & opticians dedicated to accurate prescriptions.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Direct Insurance Billing',
                    desc: 'Instant claim submission to Manulife, Sun Life, Canada Life & more.',
                  },
                  {
                    icon: Glasses,
                    title: 'Wide Eyewear Selection',
                    desc: 'Over 35 luxury, lifestyle, and durable kids frame brands in-store.',
                  },
                  {
                    icon: CheckCircle2,
                    title: 'Lifetime Adjustments',
                    desc: 'Complimentary frame tune-ups, nose pads, and ultrasonic cleaning.',
                  },
                ].map((feat) => (
                  <div
                    key={feat.title}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200/70"
                  >
                    <feat.icon className="w-5 h-5 text-[#C42382] mb-2" />
                    <h3 className="font-bold text-slate-900 text-sm">{feat.title}</h3>
                    <p className="text-xs text-slate-600 mt-1">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands We Carry (From Westpoint Optical Mississauga Rodeo Drive + Smart Opticals) */}
      <BrandsShowcase brands={brands} />

      {/* Insurance Partners Strip */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C42382]">
              Hassle-Free Coverage
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#005A8D] mt-1">
              Our Direct Billing Insurance Partners
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 items-center">
            {settings.insurancePartners.map((partner) => (
              <div
                key={partner.name}
                className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 h-20 flex items-center justify-center hover:shadow-md transition"
              >
                <img
                  src={partner.logoUrl}
                  alt={partner.name}
                  className="max-h-12 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Boutique Gallery Preview (Real images from smartopticals.ca/gallery/) */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#C42382] mb-1.5">
                <Camera className="w-3.5 h-3.5" />
                Inside Our Mississauga Boutique
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#005A8D]">
                Store &amp; Eyewear Gallery
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#C42382] hover:underline"
            >
              <span>View Full Gallery ({gallery.length} Photos)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featuredGallery.map((item) => (
              <Link
                key={item.id}
                href="/gallery"
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-200 shadow-sm hover:shadow-lg transition"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-3.5">
                  <span className="text-white text-xs font-semibold">{item.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C42382]">
              5.0★ Google Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#005A8D] mt-1.5">
              What Customers Are Saying
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {settings.testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-200/70">
                  <div className="font-bold text-sm text-slate-900">{t.author}</div>
                  <div className="text-xs text-slate-500">{t.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog Articles + FAQs */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* FAQs */}
            <div className="lg:col-span-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#C42382]">
                Quick Answers
              </span>
              <h2 className="text-3xl font-extrabold text-[#005A8D] mt-1.5 mb-6">
                Frequently Asked Questions
              </h2>
              <FaqAccordion faqs={settings.faqs} />
            </div>

            {/* Latest Blog Posts */}
            <div className="lg:col-span-6">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#C42382]">
                    Eye Care Insights
                  </span>
                  <h2 className="text-3xl font-extrabold text-[#005A8D] mt-1.5">
                    From Our Blog
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="text-sm font-bold text-[#C42382] hover:underline inline-flex items-center gap-1"
                >
                  All Posts <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {recentPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col sm:flex-row gap-4 bg-white rounded-2xl p-4 border border-slate-200 hover:border-[#C42382]/40 hover:shadow-md transition"
                  >
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full sm:w-32 h-28 object-cover rounded-xl shrink-0"
                    />
                    <div className="flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#C42382]">
                          {post.category} • {post.publishedAt}
                        </span>
                        <h3 className="font-bold text-slate-900 group-hover:text-[#C42382] transition mt-1 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">{post.excerpt}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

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
