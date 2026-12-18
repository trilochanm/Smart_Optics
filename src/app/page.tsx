import React from 'react';
import Link from 'next/link';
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
import SiteShell from '@/components/SiteShell';
import HomeHero from '@/components/HomeHero';
import QuickCheckBanner from '@/components/QuickCheckBanner';
import EyewearInteractiveTools from '@/components/EyewearInteractiveTools';
import HomeContactSection from '@/components/HomeContactSection';

export const dynamic = 'force-dynamic';

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Thorough, unhurried exams',
    desc: 'Time to ask questions and understand your results.',
  },
  {
    icon: Glasses,
    title: 'Frames for every face',
    desc: 'A wide range of styles, fitted by our opticians.',
  },
  {
    icon: Users,
    title: 'Care for the whole family',
    desc: 'Gentle exams for kids, adults and seniors.',
  },
  {
    icon: CalendarCheck,
    title: 'Easy online booking',
    desc: 'Request a time that suits you in under a minute.',
  },
];

const EYE_EXAM_CARDS = [
  {
    slug: 'eye-exams/adult-senior-eye-exams',
    title: 'Adult & Senior Eye Exams',
    desc: 'Complete vision and eye-health checks that adapt as your eyes change.',
    icon: Eye,
    image: '/images/site/eye-clinic.jpg',
    urgent: false,
  },
  {
    slug: 'eye-exams/childrens-eye-exams',
    title: "Children's Eye Exams",
    desc: 'Friendly, playful exams that help kids see clearly at school and play.',
    icon: Smile,
    image: '/images/site/hero-1.jpg',
    urgent: false,
  },
  {
    slug: 'eye-exams/diabetic-eye-exams',
    title: 'Diabetic Eye Exams',
    desc: 'Regular retinal checks to catch diabetes-related changes early.',
    icon: Droplet,
    image: '/images/site/eye-tech-oct.jpg',
    urgent: false,
  },
  {
    slug: 'eye-exams/dry-eye-therapy',
    title: 'Dry Eye Therapy',
    desc: 'Relief for gritty, tired or watery eyes, tailored to the cause.',
    icon: Droplets,
    image: '/images/site/why-choose-us.jpg',
    urgent: false,
  },
  {
    slug: 'eye-exams/contact-lens-exams-fittings',
    title: 'Contact Lens Exams & Fittings',
    desc: 'Measurements and trial lenses for comfortable, clear wear.',
    icon: CircleDot,
    image: '/images/site/contact-lens.jpg',
    urgent: false,
  },
  {
    slug: 'eye-exams/eye-disease-diagnosis-management',
    title: 'Eye Disease Diagnosis & Management',
    desc: 'Ongoing care for glaucoma, cataracts, macular changes and more.',
    icon: Search,
    image: '/images/gallery/gallery-15.jpg',
    urgent: false,
  },
  {
    slug: 'eye-exams/emergency-eye-care',
    title: 'Emergency Eye Care',
    desc: 'Prompt help for red eyes, injuries, infections or sudden changes.',
    icon: Zap,
    image: '/images/site/hero-2.jpg',
    urgent: true,
  },
  {
    slug: 'eye-exams/myopia-control',
    title: 'Myopia Control',
    desc: 'Options to help slow worsening nearsightedness in children.',
    icon: Target,
    image: '/images/gallery/gallery-14.jpg',
    urgent: false,
  },
];

const EYEWEAR_CARDS = [
  {
    title: 'Frames & Lenses',
    desc: 'Styles for every face, fitted with quality lenses.',
    href: '/eyewear/frames-lenses',
    image: '/images/gallery/gallery-02.jpg',
  },
  {
    title: 'Sunglasses',
    desc: 'Everyday shades with full UV protection.',
    href: '/eyewear/sunglasses',
    image: '/images/site/sunglasses.png',
  },
  {
    title: 'Contact Lenses',
    desc: 'Daily, monthly and specialty lenses.',
    href: '/eyewear/contact-lenses',
    image: '/images/site/contact-lens.jpg',
  },
  {
    title: 'Prescription Eyewear',
    desc: 'Single vision, progressives and more.',
    href: '/eyewear/prescription-eyewear',
    image: '/images/site/hero-3.jpg',
  },
  {
    title: 'Prescription Sunglasses',
    desc: 'Your prescription, with sun protection built in.',
    href: '/eyewear/prescription-sunglasses',
    image: '/images/gallery/gallery-06.jpg',
  },
];

const ABOUT_LINKS = [
  { label: 'Our Practice', href: '/about/our-practice' },
  { label: 'Meet Our Optometrists', href: '/about/meet-our-optometrists' },
  { label: 'Our Story', href: '/about/our-story' },
  { label: 'Advanced Eye Care Technology', href: '/about/advanced-eye-care-technology' },
];

export default function HomePage() {
  const db = readDb();
  const { settings, locations, blogPosts } = db;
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
      {/* 1. Hero Section (Exact Client-Approved Artifact + Interactive Cursor-Tracking Eye) */}
      <HomeHero slides={settings.heroSlides} locations={locations} phone={settings.phone} />

      {/* 2. Why Choose Us 4-Card Strip on Soft Pink Band */}
      <section className="relative py-12 sm:py-14 bg-[#FDF2F8] border-y border-[#FADCF0] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#F9D7EC]/60"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 shadow-[0_10px_30px_-14px_rgba(22,58,99,0.12)] border border-white flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5" />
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
            ))}
          </div>
        </div>
      </section>

      {/* 3. Eye Exams Section (8-Card Grid Upgraded with Real Clinic Photography) */}
      <section id="exams" className="py-16 sm:py-20 bg-[#F4F9FD] border-b border-[#E3EFFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#1D6DA8]">
                Eye Exams
              </span>
              <h2 className="text-3xl sm:text-[40px] font-extrabold text-[#163A63] mt-1.5 tracking-tight">
                Care for every stage of sight
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#516378] max-w-md leading-relaxed">
              From a first childhood check-up to managing long-term conditions, each visit is
              unhurried and explained in plain language.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EYE_EXAM_CARDS.map((exam) => (
              <Link
                key={exam.slug}
                href={`/${exam.slug}`}
                className="group bg-white rounded-[22px] overflow-hidden border border-[#E5EEF7] hover:border-[#F3B8DC] shadow-[0_10px_28px_-16px_rgba(22,58,99,0.12)] hover:shadow-[0_20px_42px_-16px_rgba(22,58,99,0.16)] transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Upgraded Photo Banner + Floating Icon Pill */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#EBF4FC]">
                    <img
                      src={exam.image}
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
                      <exam.icon className="w-4 h-4" />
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
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive "Quick Check" Dark Navy Banner */}
      <QuickCheckBanner />

      {/* 5. Patient Reviews Section */}
      <section id="reviews" className="relative py-16 sm:py-20 bg-[#F8FAFC] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#FCE7F5]/75"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#1D6DA8]">
                Patient Reviews
              </span>
              <h2 className="text-3xl sm:text-[40px] font-extrabold text-[#163A63] mt-1.5 tracking-tight">
                What our patients say
              </h2>
            </div>

            {/* Rating Summary Pill */}
            <div className="inline-flex items-center gap-4 bg-white border border-[#E2ECF5] rounded-2xl px-5 py-3.5 shadow-2xs self-start md:self-auto">
              <span className="text-2xl font-extrabold text-[#CE278F]">4.9</span>
              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="text-xs text-[#64748B] mt-0.5">Based on 120+ Google reviews</div>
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

      {/* 6. Eyewear Section (5-Card Grid Upgraded with Photography + 2 Interactive Tools) */}
      <section id="eyewear" className="py-16 sm:py-20 bg-[#EAF3FB] border-y border-[#DCEAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#1D6DA8]">
              Eyewear
            </span>
            <h2 className="text-3xl sm:text-[40px] font-extrabold text-[#163A63] mt-1.5 leading-tight tracking-tight">
              Frames, lenses and shades you&apos;ll love wearing
            </h2>
          </div>

          {/* 5-Card Eyewear Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {EYEWEAR_CARDS.map((card) => (
              <Link
                key={card.title}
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
                    Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Interactive Sunglass Tint Tester + Face Shape Frame Finder */}
          <EyewearInteractiveTools />
        </div>
      </section>

      {/* 7. About Us Section (Upgraded with Real Team/Practice Photo) */}
      <section id="about" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Photo (Replaces "Practice or team photo" placeholder from artifact) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[28px] overflow-hidden bg-[#E3EFF8] shadow-[0_20px_50px_-18px_rgba(22,58,99,0.18)] border border-[#E5EEF7] aspect-[4/3] lg:aspect-[5/4]">
                <img
                  src="/images/site/optometrist-team.jpg"
                  alt="Smart Opticals Optometrists & Practice Team"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-md border border-white flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#CE278F]">
                      Mississauga Clinic
                    </div>
                    <div className="text-sm font-bold text-[#163A63]">
                      OHIP &amp; Direct Insurance Billing
                    </div>
                  </div>
                  <span className="text-xs font-bold bg-[#EBF4FC] text-[#1D6DA8] px-3 py-1 rounded-full shrink-0">
                    Open 7 Days
                  </span>
                </div>
              </div>
            </div>

            {/* Right Copy + 4 Navigation Pills */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#1D6DA8]">
                  About Us
                </span>
                <h2 className="text-3xl sm:text-[40px] font-extrabold text-[#163A63] mt-1.5 leading-tight tracking-tight">
                  A neighbourhood practice with a gentle, modern approach
                </h2>
              </div>

              <p className="text-[#516378] text-base leading-relaxed">
                At {settings.siteName}, we welcome Mississauga families into a calm, bright studio
                where clinical precision meets effortless eyewear styling. From digital retinal
                imaging to handpicked designer frames and seamless direct insurance billing, every
                visit is designed around clear explanations and unhurried care.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {ABOUT_LINKS.map((item) => (
                  <Link
                    key={item.href}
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

      {/* 8. Blog Section (Upgraded with Real Cover Photography) */}
      <section id="blog" className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-[#E8F0F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#1D6DA8]">
                Blog
              </span>
              <h2 className="text-3xl sm:text-[40px] font-extrabold text-[#163A63] mt-1.5 tracking-tight">
                Clear advice for healthy eyes
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D6DA8] hover:text-[#CE278F] transition"
            >
              <span>View all articles</span>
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

      {/* 9. Contact Us + Book Appointment + Location Map */}
      <HomeContactSection settings={settings} primaryLocation={primaryLocation} />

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
