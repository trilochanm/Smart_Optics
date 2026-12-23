export interface MegaMenuLink {
  label: string;
  href: string;
  description?: string;
  icon?: string;
  urgent?: boolean;
}

export interface MegaMenuColumn {
  title: string;
  items: MegaMenuLink[];
}

export interface MenuItem {
  id: string;
  label: string;
  href: string;
  type: 'link' | 'mega' | 'cta';
  megaStyle?: 'full' | 'compact';
  megaHeaderTitle?: string;
  megaHeaderSubtitle?: string;
  megaFooterText?: string;
  megaFooterCtaLabel?: string;
  megaFooterCtaHref?: string;
  columns?: MegaMenuColumn[];
  sortOrder: number;
}

export interface PageFeatureCard {
  title: string;
  desc: string;
}

export interface PageTeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  imageAlt?: string;
}

export interface PagePracticePhoto {
  src: string;
  alt: string;
}

export interface PageExpectStep {
  step: string;
  title: string;
  desc: string;
}

export interface PageFaqItem {
  question: string;
  answer: string;
}

export type PageSectionKey =
  | 'team'
  | 'features'
  | 'brands'
  | 'practice'
  | 'editorial'
  | 'checklist'
  | 'expect'
  | 'faqs'
  | 'serving'
  | `custom:${string}`;

export interface CustomHtmlBlock {
  id: string;
  title: string;
  eyebrow: string;
  html: string;
  visible: boolean;
}

export interface PageSections {
  sectionOrder?: PageSectionKey[];
  customBlocks?: CustomHtmlBlock[];
  heroBadge?: string;
  heroHeading?: string;
  summaryBullets?: string[];
  showFeatureGrid?: boolean;
  featureEyebrow?: string;
  featureHeading?: string;
  featureCards?: PageFeatureCard[];
  showTeamGrid?: boolean;
  teamEyebrow?: string;
  teamHeading?: string;
  teamMembers?: PageTeamMember[];
  showBrandsGrid?: boolean;
  brandsEyebrow?: string;
  brandsHeading?: string;
  brandItems?: string[];
  showPracticeGallery?: boolean;
  practiceEyebrow?: string;
  practiceHeading?: string;
  practicePhotos?: PagePracticePhoto[];
  showEditorial?: boolean;
  editorialEyebrow?: string;
  showVisitCard?: boolean;
  showChecklist?: boolean;
  checklistEyebrow?: string;
  checklistLeft?: string[];
  checklistRight?: string[];
  showExpectSteps?: boolean;
  expectEyebrow?: string;
  expectHeading?: string;
  expectSteps?: PageExpectStep[];
  showFaqs?: boolean;
  faqsEyebrow?: string;
  faqsHeading?: string;
  faqs?: PageFaqItem[];
  showServingBand?: boolean;
  servingEyebrow?: string;
  servingHeading?: string;
  servingDescription?: string;
  servingCtaLabel?: string;
  servingCtaHref?: string;
}

export interface PageSeo {
  metaKeywords?: string;
  canonicalUrl?: string;
  robots?: 'index, follow' | 'noindex, follow' | 'index, nofollow' | 'noindex, nofollow';
  heroImageAlt?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  customHeadScripts?: string;
}

export interface CmsPage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'eye-exams' | 'eyewear' | 'about' | 'locations' | 'custom';
  heroImage: string;
  htmlContent: string;
  metaTitle: string;
  metaDescription: string;
  seo?: PageSeo;
  status: 'published' | 'draft';
  sortOrder: number;
  sections?: PageSections;
  createdAt: string;
  updatedAt: string;
}

export interface BrandItem {
  id: string;
  name: string;
  category: 'Luxury & Designer' | 'Performance & Lifestyle' | 'Kids & Youth';
  tagline: string;
  featured: boolean;
  sortOrder: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  altText?: string;
  mediaType?: 'image' | 'video';
  category: 'Store Interior' | 'Designer Frames' | 'Eye Exam Suite' | 'Sunglasses';
  imageUrl: string;
  sortOrder: number;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  htmlContent: string;
  coverImage: string;
  author: string;
  category: string;
  metaTitle?: string;
  metaDescription?: string;
  seo?: PageSeo;
  status: 'published' | 'draft';
  publishedAt: string;
  updatedAt: string;
}

export interface LocationItem {
  id: string;
  name: string;
  phone: string;
  fax: string;
  email: string;
  address: string;
  weekdayHours: string;
  weekendHours: string;
  mapEmbedUrl: string;
  mapLinkUrl: string;
  rating: string;
  reviewCount: string;
  ctaLabel: string;
  ctaHref: string;
  sortOrder: number;
}

export interface AppointmentItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  insuranceProvider: string;
  notes: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'replied' | 'archived';
  createdAt: string;
}

export interface HeroSlide {
  id: string;
  badge: string;
  headline: string;
  subheadline: string;
  imageUrl: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface InsurancePartner {
  name: string;
  logoUrl: string;
}

export interface HomeWhyItem {
  title: string;
  desc: string;
}

export interface HomeExamCard {
  slug: string;
  title: string;
  desc: string;
  image: string;
  urgent?: boolean;
}

export interface HomeQuickCheckOption {
  key: 'within-year' | '1-2-years' | 'over-2-years' | 'not-sure';
  label: string;
  heading: string;
  body: string;
  cta: string;
  href: string;
}

export interface HomeEyewearCard {
  title: string;
  desc: string;
  href: string;
  image: string;
}

export interface HomeAboutLink {
  label: string;
  href: string;
}

export interface HomeContent {
  heroBadge?: string;
  heroTitlePrefix?: string;
  heroTitleHighlight?: string;
  heroTitleSuffix?: string;
  heroSubtitle?: string;
  heroPrimaryCtaLabel?: string;
  heroPrimaryCtaHref?: string;
  heroSecondaryCtaLabel?: string;
  heroSecondaryCtaHref?: string;
  heroPopularLinks?: { label: string; href: string }[];
  heroFloatTop?: string;
  heroFloatBottom?: string;
  heroCursorHint?: string;

  showWhyChoose?: boolean;
  whyChooseItems?: HomeWhyItem[];

  showExams?: boolean;
  examsEyebrow?: string;
  examsHeading?: string;
  examsSubtitle?: string;
  examCards?: HomeExamCard[];

  showQuickCheck?: boolean;
  quickCheckEyebrow?: string;
  quickCheckHeading?: string;
  quickCheckOptions?: HomeQuickCheckOption[];

  showReviews?: boolean;
  reviewsEyebrow?: string;
  reviewsHeading?: string;
  reviewsScore?: string;
  reviewsCountLabel?: string;

  showEyewear?: boolean;
  eyewearEyebrow?: string;
  eyewearHeading?: string;
  eyewearCards?: HomeEyewearCard[];
  showEyewearTools?: boolean;

  showAbout?: boolean;
  aboutImage?: string;
  aboutBadgeEyebrow?: string;
  aboutBadgeTitle?: string;
  aboutBadgePill?: string;
  aboutEyebrow?: string;
  aboutHeading?: string;
  aboutBody?: string;
  aboutLinks?: HomeAboutLink[];

  showBlog?: boolean;
  blogEyebrow?: string;
  blogHeading?: string;
  blogCtaLabel?: string;

  showInsurance?: boolean;
  insuranceHeading?: string;
  insuranceSubtitle?: string;
  insuranceMoreLabel?: string;

  showContact?: boolean;
  contactEyebrow?: string;
  contactHeading?: string;
  contactEmergencyTitle?: string;
  contactEmergencyBody?: string;
  contactFormHeading?: string;
  contactFormSubtitle?: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoUrl: string;
  phone: string;
  email: string;
  address: string;
  footerAbout: string;
  promoBannerText: string;
  heroSlides: HeroSlide[];
  homeCustomHtml: string;
  homeContent?: HomeContent;
  homeMetaTitle?: string;
  homeMetaDescription?: string;
  homeSeo?: PageSeo;
  seoHeadScripts?: string;
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  insurancePartners: InsurancePartner[];
  socialLinks: {
    facebook: string;
    instagram: string;
    google: string;
  };
  adminEmail: string;
  adminPasswordHash: string;
}

export interface CmsDatabase {
  settings: SiteSettings;
  menus: MenuItem[];
  pages: CmsPage[];
  brands: BrandItem[];
  gallery: GalleryItem[];
  blogPosts: BlogPost[];
  locations: LocationItem[];
  appointments: AppointmentItem[];
  inquiries: ContactInquiry[];
}
