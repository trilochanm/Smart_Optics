import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  CalendarCheck,
  Camera,
  Check,
  ChevronRight,
  Clock,
  Eye,
  Glasses,
  Heart,
  Home,
  Layers,
  MapPin,
  Phone,
  Ruler,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Users,
} from 'lucide-react';
import { readDb } from '@/lib/cms/db';
import SiteShell from '@/components/SiteShell';
import QuickAppointmentCard from '@/components/QuickAppointmentCard';
import FaqAccordion from '@/components/FaqAccordion';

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
  return {
    title: page.metaTitle || `${page.title} | Smart Opticals`,
    description: page.metaDescription || page.subtitle,
  };
}

function getHeroFallbackImage(slug: string, category: string): string {
  if (slug.includes('childrens') || slug.includes('myopia')) return '/images/site/hero-1.jpg';
  if (slug.includes('technology') || slug.includes('diabetic')) return '/images/site/eye-tech-oct.jpg';
  if (slug.includes('optometrists') || slug.includes('our-practice') || slug.includes('our-story'))
    return '/images/site/optometrist-team.jpg';
  if (slug.includes('sunglasses')) return '/images/site/sunglasses.png';
  if (slug.includes('contact-lens')) return '/images/site/contact-lens.jpg';
  if (category === 'eyewear') return '/images/gallery/gallery-02.jpg';
  return '/images/site/eye-clinic.jpg';
}

function getHeroHeading(slug: string, title: string): string {
  if (slug === 'about/our-practice') return 'A calm, welcoming place for eye care';
  if (slug === 'about/meet-our-optometrists') return 'Meet the people looking after your eyes';
  if (slug === 'about/our-story') return 'Rooted in care for Mississauga families';
  if (slug === 'about/advanced-eye-care-technology') return 'Modern tools for a closer look';
  if (slug === 'eyewear/frames-lenses') return 'Eyeglass Frames & Prescription Lenses in Mississauga';
  if (slug === 'eye-exams/adult-senior-eye-exams')
    return 'Comprehensive Eye Exams for Adults & Seniors in Mississauga';
  return `${title} in Mississauga`;
}

function getSummaryCardConfig(slug: string, category: string) {
  if (slug === 'about/our-practice') {
    return {
      icon: Home,
      bullets: ['Unhurried care', 'For the whole family', 'Comfortable spaces'],
    };
  }
  if (slug === 'about/meet-our-optometrists') {
    return {
      icon: Users,
      bullets: ['Clear explanations', 'Gentle with all ages', 'Always learning'],
    };
  }
  if (slug === 'about/advanced-eye-care-technology') {
    return {
      icon: Camera,
      bullets: ['Retinal imaging', 'OCT scanning', 'Visual field testing'],
    };
  }
  if (category === 'eyewear') {
    return {
      icon: Glasses,
      bullets: ['Frame styling', 'Lens options', 'Lens coatings'],
    };
  }
  return {
    icon: Sparkles,
    bullets: ['Unhurried care', 'Modern diagnostics', 'Welcoming studio'],
  };
}

function getFourCardsConfig(slug: string, category: string) {
  if (category === 'eye-exams') {
    return {
      eyebrow: 'EYE EXAMS',
      heading: "What's included in a comprehensive eye exam",
      cards: [
        {
          icon: Glasses,
          title: 'Vision & prescription',
          desc: 'How sharply you see near and far, for up-to-date glasses or contact lenses.',
        },
        {
          icon: Target,
          title: 'Eye pressure',
          desc: 'A quick, gentle measurement used to screen for glaucoma.',
        },
        {
          icon: Search,
          title: 'Retina & optic nerve',
          desc: 'A close look at the back of the eye, where many conditions first show.',
        },
        {
          icon: Eye,
          title: 'Focus & eye teaming',
          desc: 'How well your eyes focus and work together for comfortable vision.',
        },
      ],
    };
  }

  if (slug === 'eyewear/prescription-sunglasses') {
    return {
      eyebrow: 'EYEWEAR',
      heading: 'Prescription sunglasses options',
      cards: [
        {
          icon: Glasses,
          title: 'Your prescription built in',
          desc: 'No more squinting or clip-ons.',
        },
        {
          icon: ShieldCheck,
          title: 'Polarized lenses',
          desc: 'Less glare from roads and water.',
        },
        {
          icon: Layers,
          title: 'Progressive sunglasses',
          desc: 'Near and far vision outdoors.',
        },
        {
          icon: Star,
          title: 'Sport & wrap styles',
          desc: 'Secure, wide coverage for active days.',
        },
      ],
    };
  }

  if (category === 'eyewear') {
    return {
      eyebrow: 'EYEWEAR',
      heading: 'Eyeglasses made for you',
      cards: [
        {
          icon: Star,
          title: 'Frame styling',
          desc: 'Help finding shapes and colours that suit your face.',
        },
        {
          icon: Layers,
          title: 'Lens options',
          desc: 'Single vision, progressive and task-specific lenses.',
        },
        {
          icon: ShieldCheck,
          title: 'Lens coatings',
          desc: 'Anti-glare, scratch-resistant and blue-light filtering.',
        },
        {
          icon: Ruler,
          title: 'Expert fitting',
          desc: 'Precise measurements and comfortable adjustments.',
        },
      ],
    };
  }

  if (slug === 'about/advanced-eye-care-technology') {
    return {
      eyebrow: 'ABOUT US',
      heading: 'Our technology',
      cards: [
        {
          icon: Camera,
          title: 'Retinal imaging',
          desc: 'Digital photos of the back of the eye to track changes over time.',
        },
        {
          icon: Layers,
          title: 'OCT scanning',
          desc: 'Cross-section images of the retina and optic nerve layers.',
        },
        {
          icon: Target,
          title: 'Visual field testing',
          desc: 'Maps your side vision, important in glaucoma care.',
        },
        {
          icon: Ruler,
          title: 'Auto-refraction & topography',
          desc: 'Measures focus and corneal shape for prescriptions and contact lenses.',
        },
      ],
    };
  }

  return {
    eyebrow: 'ABOUT US',
    heading: 'What makes us different',
    cards: [
      {
        icon: Heart,
        title: 'Unhurried care',
        desc: 'Time to talk, ask questions and understand your eyes.',
      },
      {
        icon: Users,
        title: 'For the whole family',
        desc: 'Exams and eyewear for kids, adults and seniors.',
      },
      {
        icon: Home,
        title: 'Comfortable spaces',
        desc: 'A bright, relaxed Mississauga clinic with free parking.',
      },
      {
        icon: CalendarCheck,
        title: 'Easy booking',
        desc: 'Request an appointment online or by phone.',
      },
    ],
  };
}

const EYEWEAR_BRAND_GRID = [
  'Ray-Ban',
  'Tom Ford',
  'Gucci',
  'Prada',
  'Versace',
  'Burberry',
  'Essilor',
  'ZEISS',
];

const SUNGLASS_BRAND_GRID = [
  'Ray-Ban',
  'Oakley',
  'Maui Jim',
  'Prada',
  'Versace',
  'Transitions',
  'Gucci',
  'Carrera',
];

const OPTOMETRIST_PROFILES = [
  {
    name: 'Dr. Priya Patel, OD',
    role: 'Lead Optometrist',
    bio: 'Doctor of Optometry focused on comprehensive family exams, pediatric vision, and myopia management with clear, patient-first guidance.',
    image: '/images/site/optometrist-team.jpg',
    tint: 'bg-[#E5EFF9]',
  },
  {
    name: 'Dr. Daniel Kim, OD',
    role: 'Optometrist',
    bio: 'Specializes in dry eye therapy, diabetic retinal care, and ocular disease diagnostics using high-resolution OCT and retinal imaging.',
    image: '/images/site/eye-clinic.jpg',
    tint: 'bg-[#FCE7F5]',
  },
  {
    name: 'Sarah Al-Mansoor, RO',
    role: 'Licensed Optician & Stylist',
    bio: 'Helps every patient pair their prescription with comfortable, flattering designer frames and precision progressive or high-index lenses.',
    image: '/images/site/why-choose-us.jpg',
    tint: 'bg-[#E6F4F9]',
  },
];

const EXPECT_STEPS = [
  {
    step: '01',
    title: 'History & goals',
    desc: 'We start with your vision, lifestyle and health history.',
  },
  {
    step: '02',
    title: 'Vision check',
    desc: 'We check sharpness and fine-tune your prescription.',
  },
  {
    step: '03',
    title: 'Eye health scan',
    desc: 'We examine the front and back of your eyes, with imaging if needed.',
  },
  {
    step: '04',
    title: 'Clear results',
    desc: 'We go through the results in plain language and answer questions.',
  },
];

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
  const isEyewear = page.category === 'eyewear';
  const isOptometrists = page.slug === 'about/meet-our-optometrists';
  const isOurPractice = page.slug === 'about/our-practice';
  const isSunglasses = page.slug.includes('sunglasses');

  const categoryLabel =
    page.category === 'eye-exams'
      ? 'Eye Exams'
      : page.category === 'eyewear'
      ? 'Eyewear'
      : page.category === 'about'
      ? 'About Us'
      : 'Services';

  const heroImage = page.heroImage || getHeroFallbackImage(page.slug, page.category);
  const heroHeading = getHeroHeading(page.slug, page.title);
  const summaryCard = getSummaryCardConfig(page.slug, page.category);
  const SummaryIcon = summaryCard.icon;
  const fourCards = getFourCardsConfig(page.slug, page.category);
  const brandList = isSunglasses ? SUNGLASS_BRAND_GRID : EYEWEAR_BRAND_GRID;
  const primaryLocation = db.locations[0];
  const clinicAddress = primaryLocation?.address || db.settings.address;
  const clinicPhone = primaryLocation?.phone || db.settings.phone;

  return (
    <SiteShell>
      {/* 1. Airy Subpage Hero (Exact Artifact Layout + Inline Booking Form / Summary Card + Photo) */}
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

              <div className="inline-flex items-center bg-white border border-[#F3C8E2] text-[#CE278F] text-xs font-semibold px-4 py-1.5 rounded-full">
                {page.title}
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#163A63] tracking-tight leading-[1.08]">
                {heroHeading}
              </h1>

              {page.subtitle && (
                <p className="text-[#516378] text-base sm:text-[17px] max-w-2xl leading-relaxed">
                  {page.subtitle}
                </p>
              )}

              {!isEyeExam && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/book-appointment"
                    className="inline-flex items-center justify-center bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-md transition"
                  >
                    Book Appointment
                  </Link>
                  <a
                    href={`tel:${clinicPhone.replace(/[^0-9]/g, '')}`}
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#F8FBFE] text-[#163A63] border border-[#D4E2F0] font-semibold text-sm px-6 py-3.5 rounded-full transition"
                  >
                    <Phone className="w-4 h-4 text-[#1D6DA8]" />
                    <span>{clinicPhone}</span>
                  </a>
                </div>
              )}

              {/* Featured Photo Upgrade */}
              <div className="pt-2 max-w-xl">
                <div className="rounded-[24px] overflow-hidden bg-white p-2 shadow-[0_18px_45px_-15px_rgba(22,58,99,0.14)] border border-white">
                  <img
                    src={heroImage}
                    alt={page.title}
                    className="w-full aspect-[16/9] object-cover rounded-[18px]"
                  />
                </div>
              </div>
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

                  <div className="space-y-2.5">
                    {summaryCard.bullets.map((b) => (
                      <div
                        key={b}
                        className="flex items-center gap-2.5 bg-[#F4F8FC] rounded-xl px-4 py-3 text-sm font-semibold text-[#163A63]"
                      >
                        <Check className="w-4 h-4 text-[#CE278F] shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Page-Specific Primary Grid: Team Profiles (Meet Our Optometrists) OR 4-Card Feature Grid */}
      {isOptometrists ? (
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
              Our Team
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mt-1 mb-8">
              Optometrists &amp; optical specialists
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OPTOMETRIST_PROFILES.map((doc) => (
                <div
                  key={doc.name}
                  className="bg-white rounded-[24px] overflow-hidden border border-[#E5EEF7] shadow-2xs flex flex-col"
                >
                  <div className={`aspect-[4/3] overflow-hidden ${doc.tint}`}>
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-full h-full object-cover"
                    />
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
      ) : (
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
              {fourCards.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mt-1 mb-8">
              {fourCards.heading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {fourCards.cards.map((card) => (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl p-6 border border-[#E5EEF7] shadow-2xs space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center">
                    <card.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-[#163A63] text-[16px]">{card.title}</h3>
                  <p className="text-sm text-[#516378] leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2B. Eyewear 8-Brand Grid on Soft Pink Band (Exact Artifact Pattern for Eyewear Pages) */}
      {isEyewear && (
        <section className="py-14 bg-[#FDF2F8] border-y border-[#FADCF0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
              Brands We Carry
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mt-1 mb-8">
              Curated designer &amp; lens collections
            </h2>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {brandList.map((brand, idx) => (
                <div
                  key={brand}
                  className="bg-white rounded-2xl p-4 border border-white shadow-[0_8px_24px_-12px_rgba(22,58,99,0.1)] text-center space-y-3"
                >
                  <div
                    className={`rounded-xl h-24 flex items-center justify-center px-4 ${
                      idx % 2 === 1 ? 'bg-[#FDF2F8]' : 'bg-[#EEF5FB]'
                    }`}
                  >
                    <span className="text-lg font-extrabold tracking-tight text-[#163A63]">
                      {brand}
                    </span>
                  </div>
                  <div className="font-bold text-sm text-[#163A63]">{brand}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2C. Our Practice "TAKE A LOOK INSIDE" Photo Strip (Exact Artifact Pattern) */}
      {isOurPractice && (
        <section className="py-14 bg-[#F8FAFC] border-y border-[#E5EEF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
              Take A Look Inside
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mt-1 mb-8">
              Our Mississauga studio &amp; exam suites
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { src: '/images/site/eye-clinic.jpg', alt: 'Modern eye exam suite' },
                { src: '/images/gallery/gallery-02.jpg', alt: 'Designer eyewear display wall' },
                { src: '/images/site/eye-tech-oct.jpg', alt: 'Digital OCT & retinal imaging suite' },
              ].map((img) => (
                <div
                  key={img.src}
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
      )}

      {/* 3. Main Editorial Content + Visit Smart Opticals Card (Exact Artifact Split) */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F] block mb-2">
                {categoryLabel.toUpperCase()} IN MISSISSAUGA
              </span>
              <div
                className="cms-prose"
                dangerouslySetInnerHTML={{ __html: page.htmlContent }}
              />
            </div>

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
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. Eye Exams Checklist + Dark Navy "What to expect" Step-by-Step Banner */}
      {isEyeExam && (
        <>
          <section className="py-10 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
                Is This Exam For You?
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div className="bg-white rounded-3xl p-7 border border-[#E5EEF7] shadow-2xs space-y-3">
                  {[
                    'Adults due for a routine check (often every 1–2 years)',
                    'Anyone noticing blur, glare, eye strain or headaches',
                    'Seniors 65+, who are often advised to come yearly',
                    'People with a family history of glaucoma or macular degeneration',
                    'Anyone with diabetes or high blood pressure',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-[#334155]">
                      <span className="w-5 h-5 rounded-full bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-[#F4F8FC] rounded-3xl p-7 border border-[#E5EEF7] space-y-3">
                  {[
                    'Bring your current glasses and contact lenses',
                    'Bring a list of medications and eye drops',
                    'Note any symptoms and when they happen',
                    'Bring sunglasses in case your pupils are dilated',
                    'Have your insurance details handy',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-[#334155]">
                      <span className="w-5 h-5 rounded-full bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="py-10 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative overflow-hidden rounded-[28px] bg-[#13315C] p-8 sm:p-12">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 right-16 w-48 h-48 rounded-full border-[22px] border-[#CE278F]/25"
                />
                <div className="relative z-10">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#F59CD2]">
                    Step By Step
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 mb-8">
                    What to expect
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {EXPECT_STEPS.map((st) => (
                      <div
                        key={st.step}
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
        </>
      )}

      {/* 5. Questions (2-Column FAQ Accordion Layout from Artifact) */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC] border-t border-[#E5EEF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
                Questions
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mt-1 leading-tight">
                {page.title} FAQs
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion faqs={db.settings.faqs.slice(0, 4)} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Proudly Serving Band (Exact Artifact Subpage Footer Band) */}
      <section className="py-14 bg-[#EAF3FB] border-t border-[#DCEAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
              Proudly Serving
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63] mt-1">
              {page.title} for Mississauga &amp; nearby communities
            </h2>
            <p className="text-sm sm:text-[15px] text-[#516378] mt-2 leading-relaxed">
              Looking for eye care near you? Families from across the area visit our Mississauga
              clinic at {clinicAddress}.
            </p>
          </div>
          <Link
            href="/book-appointment"
            className="shrink-0 inline-flex items-center justify-center bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-md transition"
          >
            Book Appointment
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
