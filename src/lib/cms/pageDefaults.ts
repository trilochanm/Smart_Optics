import type { CmsPage, FaqItem, PageSectionKey, PageSections } from './types';

export const DEFAULT_SECTION_ORDER: PageSectionKey[] = [
  'team',
  'features',
  'brands',
  'practice',
  'editorial',
  'checklist',
  'expect',
  'faqs',
  'serving',
];

export type ResolvedPageSections = Required<PageSections>;

export function getHeroFallbackImage(slug: string, category: string): string {
  if (slug.includes('childrens') || slug.includes('myopia')) return '/images/site/hero-1.jpg';
  if (slug.includes('technology') || slug.includes('diabetic')) return '/images/site/eye-tech-oct.jpg';
  if (slug.includes('optometrists') || slug.includes('our-practice') || slug.includes('our-story'))
    return '/images/site/optometrist-team.jpg';
  if (slug.includes('sunglasses')) return '/images/site/sunglasses.png';
  if (slug.includes('contact-lens')) return '/images/site/contact-lens.jpg';
  if (category === 'eyewear') return '/images/gallery/gallery-02.jpg';
  return '/images/site/eye-clinic.jpg';
}

function getDefaultHeroHeading(slug: string, title: string): string {
  if (slug === 'about/our-practice') return 'A calm, welcoming place for eye care';
  if (slug === 'about/meet-our-optometrists') return 'Meet the people looking after your eyes';
  if (slug === 'about/our-story') return 'Rooted in care for Mississauga families';
  if (slug === 'about/advanced-eye-care-technology') return 'Modern tools for a closer look';
  if (slug === 'eyewear/frames-lenses') return 'Eyeglass Frames & Prescription Lenses in Mississauga';
  if (slug === 'eye-exams/adult-senior-eye-exams')
    return 'Comprehensive Eye Exams for Adults & Seniors in Mississauga';
  return `${title || 'Page'} in Mississauga`;
}

function getDefaultSummaryBullets(slug: string, category: string): string[] {
  if (slug === 'about/our-practice') {
    return ['Unhurried care', 'For the whole family', 'Comfortable spaces'];
  }
  if (slug === 'about/meet-our-optometrists') {
    return ['Clear explanations', 'Gentle with all ages', 'Always learning'];
  }
  if (slug === 'about/advanced-eye-care-technology') {
    return ['Retinal imaging', 'OCT scanning', 'Visual field testing'];
  }
  if (category === 'eyewear') {
    return ['Frame styling', 'Lens options', 'Lens coatings'];
  }
  return ['Unhurried care', 'Modern diagnostics', 'Welcoming studio'];
}

function getDefaultFourCards(slug: string, category: string) {
  if (category === 'eye-exams') {
    return {
      eyebrow: 'EYE EXAMS',
      heading: "What's included in a comprehensive eye exam",
      cards: [
        {
          title: 'Vision & prescription',
          desc: 'How sharply you see near and far, for up-to-date glasses or contact lenses.',
        },
        {
          title: 'Eye pressure',
          desc: 'A quick, gentle measurement used to screen for glaucoma.',
        },
        {
          title: 'Retina & optic nerve',
          desc: 'A close look at the back of the eye, where many conditions first show.',
        },
        {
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
        { title: 'Your prescription built in', desc: 'No more squinting or clip-ons.' },
        { title: 'Polarized lenses', desc: 'Less glare from roads and water.' },
        { title: 'Progressive sunglasses', desc: 'Near and far vision outdoors.' },
        { title: 'Sport & wrap styles', desc: 'Secure, wide coverage for active days.' },
      ],
    };
  }

  if (category === 'eyewear') {
    return {
      eyebrow: 'EYEWEAR',
      heading: 'Eyeglasses made for you',
      cards: [
        { title: 'Frame styling', desc: 'Help finding shapes and colours that suit your face.' },
        { title: 'Lens options', desc: 'Single vision, progressive and task-specific lenses.' },
        { title: 'Lens coatings', desc: 'Anti-glare, scratch-resistant and blue-light filtering.' },
        { title: 'Expert fitting', desc: 'Precise measurements and comfortable adjustments.' },
      ],
    };
  }

  if (slug === 'about/advanced-eye-care-technology') {
    return {
      eyebrow: 'ABOUT US',
      heading: 'Our technology',
      cards: [
        {
          title: 'Retinal imaging',
          desc: 'Digital photos of the back of the eye to track changes over time.',
        },
        {
          title: 'OCT scanning',
          desc: 'Cross-section images of the retina and optic nerve layers.',
        },
        {
          title: 'Visual field testing',
          desc: 'Maps your side vision, important in glaucoma care.',
        },
        {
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
      { title: 'Unhurried care', desc: 'Time to talk, ask questions and understand your eyes.' },
      { title: 'For the whole family', desc: 'Exams and eyewear for kids, adults and seniors.' },
      { title: 'Comfortable spaces', desc: 'A bright, relaxed Mississauga clinic with free parking.' },
      { title: 'Easy booking', desc: 'Request an appointment online or by phone.' },
    ],
  };
}

export function resolvePageSections(
  page: Partial<CmsPage>,
  defaultFaqs: FaqItem[] = [],
  clinicAddress = '2275 Britannia Road West, Unit #7, Mississauga, ON L5M 2G6',
): ResolvedPageSections {
  const slug = page.slug || '';
  const title = page.title || 'Untitled Page';
  const category = page.category || 'custom';
  const s = page.sections || {};

  const isEyeExam = category === 'eye-exams';
  const isEyewear = category === 'eyewear';
  const isOptometrists = slug === 'about/meet-our-optometrists';
  const isOurPractice = slug === 'about/our-practice';
  const isSunglasses = slug.includes('sunglasses');

  const four = getDefaultFourCards(slug, category);
  const categoryLabel =
    category === 'eye-exams'
      ? 'EYE EXAMS'
      : category === 'eyewear'
      ? 'EYEWEAR'
      : category === 'about'
      ? 'ABOUT US'
      : 'SERVICES';

  return {
    sectionOrder:
      s.sectionOrder && s.sectionOrder.length > 0 ? s.sectionOrder : DEFAULT_SECTION_ORDER,
    customBlocks: s.customBlocks ?? [],
    heroBadge: s.heroBadge ?? title,
    heroHeading: s.heroHeading ?? getDefaultHeroHeading(slug, title),
    summaryBullets: s.summaryBullets ?? getDefaultSummaryBullets(slug, category),

    showFeatureGrid: s.showFeatureGrid ?? !isOptometrists,
    featureEyebrow: s.featureEyebrow ?? four.eyebrow,
    featureHeading: s.featureHeading ?? four.heading,
    featureCards: s.featureCards ?? four.cards,

    showTeamGrid: s.showTeamGrid ?? isOptometrists,
    teamEyebrow: s.teamEyebrow ?? 'Our Team',
    teamHeading: s.teamHeading ?? 'Optometrists & optical specialists',
    teamMembers: s.teamMembers ?? [
      {
        name: 'Dr. Priya Patel, OD',
        role: 'Lead Optometrist',
        bio: 'Doctor of Optometry focused on comprehensive family exams, pediatric vision, and myopia management with clear, patient-first guidance.',
        image: '/images/site/optometrist-team.jpg',
      },
      {
        name: 'Dr. Daniel Kim, OD',
        role: 'Optometrist',
        bio: 'Specializes in dry eye therapy, diabetic retinal care, and ocular disease diagnostics using high-resolution OCT and retinal imaging.',
        image: '/images/site/eye-clinic.jpg',
      },
      {
        name: 'Sarah Al-Mansoor, RO',
        role: 'Licensed Optician & Stylist',
        bio: 'Helps every patient pair their prescription with comfortable, flattering designer frames and precision progressive or high-index lenses.',
        image: '/images/site/why-choose-us.jpg',
      },
    ],

    showBrandsGrid: s.showBrandsGrid ?? isEyewear,
    brandsEyebrow: s.brandsEyebrow ?? 'Brands We Carry',
    brandsHeading: s.brandsHeading ?? 'Curated designer & lens collections',
    brandItems:
      s.brandItems ??
      (isSunglasses
        ? ['Ray-Ban', 'Oakley', 'Prada', 'Versace', 'Gucci', 'Tom Ford', 'Armani', 'Polo']
        : ['Ray-Ban', 'Tom Ford', 'Gucci', 'Prada', 'Versace', 'Burberry', 'Armani', 'Vogue', 'Oakley', 'Coach', 'Polo', 'Guess', 'Skechers', 'Ray-Ban Meta']),

    showPracticeGallery: s.showPracticeGallery ?? isOurPractice,
    practiceEyebrow: s.practiceEyebrow ?? 'Take A Look Inside',
    practiceHeading: s.practiceHeading ?? 'Our Mississauga studio & exam suites',
    practicePhotos: s.practicePhotos ?? [
      { src: '/images/site/eye-clinic.jpg', alt: 'Modern eye exam suite' },
      { src: '/images/gallery/gallery-02.jpg', alt: 'Designer eyewear display wall' },
      { src: '/images/site/eye-tech-oct.jpg', alt: 'Digital OCT & retinal imaging suite' },
    ],

    showEditorial: s.showEditorial ?? true,
    editorialEyebrow: s.editorialEyebrow ?? `${categoryLabel} IN MISSISSAUGA`,
    showVisitCard: s.showVisitCard ?? true,

    showChecklist: s.showChecklist ?? isEyeExam,
    checklistEyebrow: s.checklistEyebrow ?? 'Is This Exam For You?',
    checklistLeft: s.checklistLeft ?? [
      'Adults due for a routine check (often every 1–2 years)',
      'Anyone noticing blur, glare, eye strain or headaches',
      'Seniors 65+, who are often advised to come yearly',
      'People with a family history of glaucoma or macular degeneration',
      'Anyone with diabetes or high blood pressure',
    ],
    checklistRight: s.checklistRight ?? [
      'Bring your current glasses and contact lenses',
      'Bring a list of medications and eye drops',
      'Note any symptoms and when they happen',
      'Bring sunglasses in case your pupils are dilated',
      'Have your insurance details handy',
    ],

    showExpectSteps: s.showExpectSteps ?? isEyeExam,
    expectEyebrow: s.expectEyebrow ?? 'Step By Step',
    expectHeading: s.expectHeading ?? 'What to expect',
    expectSteps: s.expectSteps ?? [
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
    ],

    showFaqs: s.showFaqs ?? true,
    faqsEyebrow: s.faqsEyebrow ?? 'Questions',
    faqsHeading: s.faqsHeading ?? `${title} FAQs`,
    faqs:
      s.faqs ??
      defaultFaqs.slice(0, 4).map((f) => ({
        question: f.question,
        answer: f.answer,
      })),

    showServingBand: s.showServingBand ?? true,
    servingEyebrow: s.servingEyebrow ?? 'Proudly Serving',
    servingHeading: s.servingHeading ?? `${title} for Mississauga & nearby communities`,
    servingDescription:
      s.servingDescription ??
      `Looking for eye care near you? Families from across the area visit our Mississauga clinic at ${clinicAddress}.`,
    servingCtaLabel: s.servingCtaLabel ?? 'Book Appointment',
    servingCtaHref: s.servingCtaHref ?? '/book-appointment',
  };
}
