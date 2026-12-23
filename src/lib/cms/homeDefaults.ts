import type { HomeContent, SiteSettings } from './types';

export type ResolvedHomeContent = Required<HomeContent>;

export function resolveHomeContent(
  settings: Pick<SiteSettings, 'siteName'> & { homeContent?: HomeContent },
): ResolvedHomeContent {
  const h = settings.homeContent || {};

  return {
    heroBadge: h.heroBadge ?? 'Eye exams · Designer eyewear · Contact lenses',
    heroTitlePrefix: h.heroTitlePrefix ?? 'See the world in ',
    heroTitleHighlight: h.heroTitleHighlight ?? 'sharper',
    heroTitleSuffix: h.heroTitleSuffix ?? ', softer focus.',
    heroSubtitle:
      h.heroSubtitle ??
      'Thorough eye care for every age, plus frames and lenses chosen to fit your face, your prescription and your day — all under one calm, welcoming roof.',
    heroPrimaryCtaLabel: h.heroPrimaryCtaLabel ?? 'Book Appointment',
    heroPrimaryCtaHref: h.heroPrimaryCtaHref ?? '/book-appointment',
    heroSecondaryCtaLabel: h.heroSecondaryCtaLabel ?? 'Explore Eyewear',
    heroSecondaryCtaHref: h.heroSecondaryCtaHref ?? '#eyewear',
    heroPopularLinks: h.heroPopularLinks ?? [
      { label: "Children's exams", href: '/eye-exams/childrens-eye-exams' },
      { label: 'Dry eye therapy', href: '/eye-exams/dry-eye-therapy' },
      { label: 'Myopia control', href: '/eye-exams/myopia-control' },
    ],
    heroFloatTop: h.heroFloatTop ?? 'Comprehensive exams',
    heroFloatBottom: h.heroFloatBottom ?? 'Frames for every face',
    heroCursorHint: h.heroCursorHint ?? "Move your cursor — we're watching out for your eyes.",

    showWhyChoose: h.showWhyChoose ?? true,
    whyChooseItems: h.whyChooseItems ?? [
      {
        title: 'Thorough, unhurried exams',
        desc: 'Time to ask questions and understand your results.',
      },
      {
        title: 'Frames for every face',
        desc: 'A wide range of styles, fitted by our opticians.',
      },
      {
        title: 'Care for the whole family',
        desc: 'Gentle exams for kids, adults and seniors.',
      },
      {
        title: 'Easy online booking',
        desc: 'Request a time that suits you in under a minute.',
      },
    ],

    showExams: h.showExams ?? true,
    examsEyebrow: h.examsEyebrow ?? 'Eye Exams',
    examsHeading: h.examsHeading ?? 'Care for every stage of sight',
    examsSubtitle:
      h.examsSubtitle ??
      'From a first childhood check-up to managing long-term conditions, each visit is unhurried and explained in plain language.',
    examCards: h.examCards ?? [
      {
        slug: 'eye-exams/adult-senior-eye-exams',
        title: 'Adult & Senior Eye Exams',
        desc: 'Complete vision and eye-health checks that adapt as your eyes change.',
        image: '/images/site/eye-clinic.jpg',
        urgent: false,
      },
      {
        slug: 'eye-exams/childrens-eye-exams',
        title: "Children's Eye Exams",
        desc: 'Friendly, playful exams that help kids see clearly at school and play.',
        image: '/images/site/hero-1.jpg',
        urgent: false,
      },
      {
        slug: 'eye-exams/diabetic-eye-exams',
        title: 'Diabetic Eye Exams',
        desc: 'Regular retinal checks to catch diabetes-related changes early.',
        image: '/images/site/eye-tech-oct.jpg',
        urgent: false,
      },
      {
        slug: 'eye-exams/dry-eye-therapy',
        title: 'Dry Eye Therapy',
        desc: 'Relief for gritty, tired or watery eyes, tailored to the cause.',
        image: '/images/site/why-choose-us.jpg',
        urgent: false,
      },
      {
        slug: 'eye-exams/contact-lens-exams-fittings',
        title: 'Contact Lens Exams & Fittings',
        desc: 'Measurements and trial lenses for comfortable, clear wear.',
        image: '/images/site/contact-lens.jpg',
        urgent: false,
      },
      {
        slug: 'eye-exams/eye-disease-diagnosis-management',
        title: 'Eye Disease Diagnosis & Management',
        desc: 'Ongoing care for glaucoma, cataracts, macular changes and more.',
        image: '/images/gallery/gallery-15.jpg',
        urgent: false,
      },
      {
        slug: 'eye-exams/emergency-eye-care',
        title: 'Emergency Eye Care',
        desc: 'Prompt help for red eyes, injuries, infections or sudden changes.',
        image: '/images/site/hero-2.jpg',
        urgent: true,
      },
      {
        slug: 'eye-exams/myopia-control',
        title: 'Myopia Control',
        desc: 'Options to help slow worsening nearsightedness in children.',
        image: '/images/gallery/gallery-14.jpg',
        urgent: false,
      },
    ],

    showQuickCheck: h.showQuickCheck ?? true,
    quickCheckEyebrow: h.quickCheckEyebrow ?? 'Quick Check',
    quickCheckHeading: h.quickCheckHeading ?? 'When was your last eye exam?',
    quickCheckOptions: h.quickCheckOptions ?? [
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
    ],

    showReviews: h.showReviews ?? true,
    reviewsEyebrow: h.reviewsEyebrow ?? 'Patient Reviews',
    reviewsHeading: h.reviewsHeading ?? 'What our patients say',
    reviewsScore: h.reviewsScore ?? '4.9',
    reviewsCountLabel: h.reviewsCountLabel ?? 'Based on 120+ Google reviews',

    showEyewear: h.showEyewear ?? true,
    eyewearEyebrow: h.eyewearEyebrow ?? 'Eyewear',
    eyewearHeading: h.eyewearHeading ?? "Frames, lenses and shades you'll love wearing",
    eyewearCards: h.eyewearCards ?? [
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
    ],
    showEyewearTools: h.showEyewearTools ?? true,

    showAbout: h.showAbout ?? true,
    aboutImage: h.aboutImage ?? '/images/site/optometrist-team.jpg',
    aboutBadgeEyebrow: h.aboutBadgeEyebrow ?? 'Mississauga Clinic',
    aboutBadgeTitle: h.aboutBadgeTitle ?? 'OHIP & Direct Insurance Billing',
    aboutBadgePill: h.aboutBadgePill ?? 'Open 7 Days',
    aboutEyebrow: h.aboutEyebrow ?? 'About Us',
    aboutHeading: h.aboutHeading ?? 'A neighbourhood practice with a gentle, modern approach',
    aboutBody:
      h.aboutBody ??
      `At ${settings.siteName}, we welcome Mississauga families into a calm, bright studio where clinical precision meets effortless eyewear styling. From digital retinal imaging to handpicked designer frames and seamless direct insurance billing, every visit is designed around clear explanations and unhurried care.`,
    aboutLinks: h.aboutLinks ?? [
      { label: 'Our Practice', href: '/about/our-practice' },
      { label: 'Meet Our Optometrists', href: '/about/meet-our-optometrists' },
      { label: 'Our Story', href: '/about/our-story' },
      { label: 'Advanced Eye Care Technology', href: '/about/advanced-eye-care-technology' },
    ],

    showBlog: h.showBlog ?? true,
    blogEyebrow: h.blogEyebrow ?? 'Blog',
    blogHeading: h.blogHeading ?? 'Clear advice for healthy eyes',
    blogCtaLabel: h.blogCtaLabel ?? 'View all articles',

    showInsurance: h.showInsurance ?? true,
    insuranceHeading: h.insuranceHeading ?? 'Our Insurance Partners',
    insuranceSubtitle:
      h.insuranceSubtitle ??
      'We’re associated with several insurance providers and offer direct billing to minimize expenses for glasses and vision care.',
    insuranceMoreLabel: h.insuranceMoreLabel ?? 'And Several More...',

    showContact: h.showContact ?? true,
    contactEyebrow: h.contactEyebrow ?? 'Contact Us',
    contactHeading: h.contactHeading ?? 'Come see us',
    contactEmergencyTitle: h.contactEmergencyTitle ?? 'Eye emergency?',
    contactEmergencyBody:
      h.contactEmergencyBody ??
      'Sudden vision loss, flashes or an eye injury — call us right away or go to the nearest emergency department.',
    contactFormHeading: h.contactFormHeading ?? 'Book Appointment',
    contactFormSubtitle:
      h.contactFormSubtitle ?? 'Send a request and our team will confirm your time.',
  };
}
