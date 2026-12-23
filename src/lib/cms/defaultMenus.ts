import type { MenuItem } from './types';

export const DEFAULT_MENUS: MenuItem[] = [
  {
    id: 'menu-home',
    label: 'Home',
    href: '/',
    type: 'link',
    sortOrder: 1,
  },
  {
    id: 'menu-eye-exams',
    label: 'Eye Exams',
    href: '/eye-exams/adult-senior-eye-exams',
    type: 'mega',
    megaStyle: 'full',
    megaHeaderTitle: 'Not sure where to start?',
    megaHeaderSubtitle: 'Comprehensive optometry & eye care services for every age',
    megaFooterText: 'Begin with a comprehensive eye exam and we’ll guide the rest.',
    megaFooterCtaLabel: 'Book an exam',
    megaFooterCtaHref: '/book-appointment',
    columns: [
      {
        title: 'Routine & Family Exams',
        items: [
          {
            label: 'Adult & Senior Eye Exams',
            href: '/eye-exams/adult-senior-eye-exams',
            description: 'Complete vision and eye-health checks that adapt as your eyes change.',
            icon: 'eye',
          },
          {
            label: "Children's Eye Exams",
            href: '/eye-exams/childrens-eye-exams',
            description: 'Gentle, playful exams designed to support growing eyes and school learning.',
            icon: 'smile',
          },
          {
            label: 'Diabetic Eye Exams',
            href: '/eye-exams/diabetic-eye-exams',
            description: 'Regular retinal checks to spot diabetes-related changes early.',
            icon: 'droplet',
          },
        ],
      },
      {
        title: 'Specialty Clinics',
        items: [
          {
            label: 'Dry Eye Therapy',
            href: '/eye-exams/dry-eye-therapy',
            description: 'Targeted relief for gritty, tired or watery eyes.',
            icon: 'droplets',
          },
          {
            label: 'Contact Lens Exams & Fittings',
            href: '/eye-exams/contact-lens-exams-fittings',
            description: 'Exact measurements and trial lenses for comfortable, clear wear.',
            icon: 'circle-dot',
          },
          {
            label: 'Myopia Control',
            href: '/eye-exams/myopia-control',
            description: 'Evidence-based options to slow nearsightedness in children and teens.',
            icon: 'target',
          },
        ],
      },
      {
        title: 'Medical & Urgent Care',
        items: [
          {
            label: 'Eye Disease Diagnosis & Management',
            href: '/eye-exams/eye-disease-diagnosis-management',
            description: 'Ongoing monitoring and care for glaucoma, cataracts and macular health.',
            icon: 'search',
          },
          {
            label: 'Emergency Eye Care',
            href: '/eye-exams/emergency-eye-care',
            description: 'Same-day attention for sudden vision changes, pain or eye injuries.',
            icon: 'zap',
            urgent: true,
          },
        ],
      },
    ],
    sortOrder: 2,
  },
  {
    id: 'menu-eyewear',
    label: 'Eyewear',
    href: '/eyewear/frames-lenses',
    type: 'mega',
    megaStyle: 'compact',
    megaHeaderTitle: 'Designer Eyewear & Lenses',
    megaFooterText: 'Explore authentic designer frames and precision lenses.',
    megaFooterCtaLabel: 'Explore Frames & Lenses',
    megaFooterCtaHref: '/eyewear/frames-lenses',
    columns: [
      {
        title: 'Eyewear Collections',
        items: [
          {
            label: 'Frames & Lenses',
            href: '/eyewear/frames-lenses',
            description: 'Curated frames paired with thin, durable lenses.',
          },
          {
            label: 'Sunglasses',
            href: '/eyewear/sunglasses',
            description: 'Everyday shades with full UV protection.',
          },
          {
            label: 'Contact Lenses',
            href: '/eyewear/contact-lenses',
            description: 'Daily, monthly and specialty contact lenses.',
          },
          {
            label: 'Prescription Eyewear',
            href: '/eyewear/prescription-eyewear',
            description: 'Single vision, progressives and blue-light options.',
          },
          {
            label: 'Prescription Sunglasses',
            href: '/eyewear/prescription-sunglasses',
            description: 'Your prescription, with sun protection built in.',
          },
        ],
      },
    ],
    sortOrder: 3,
  },
  {
    id: 'menu-our-brands',
    label: 'Our Brands',
    href: '/our-brands',
    type: 'link',
    sortOrder: 4,
  },
  {
    id: 'menu-about',
    label: 'About Us',
    href: '/about/our-practice',
    type: 'mega',
    megaStyle: 'compact',
    megaHeaderTitle: 'About Smart Opticals',
    columns: [
      {
        title: 'Our Clinic',
        items: [
          { label: 'Our Practice', href: '/about/our-practice' },
          { label: 'Meet Our Optometrists', href: '/about/meet-our-optometrists' },
          { label: 'Our Story', href: '/about/our-story' },
          { label: 'Advanced Eye Care Technology', href: '/about/advanced-eye-care-technology' },
        ],
      },
    ],
    sortOrder: 5,
  },
  {
    id: 'menu-location',
    label: 'Location',
    href: '/optical-store-churchill-meadows',
    type: 'mega',
    megaStyle: 'full',
    megaHeaderTitle: 'Mississauga Optical Studio',
    megaHeaderSubtitle: '2275 Britannia Road West, Unit #7 — serving West Mississauga',
    megaFooterText: '2275 Britannia Road West, Unit #7 — serving West Mississauga.',
    megaFooterCtaLabel: 'Book Your Appointment',
    megaFooterCtaHref: '/book-appointment',
    columns: [
      {
        title: 'Mississauga Neighbourhoods Served',
        items: [
          {
            label: 'Optical Store Churchill Meadows',
            href: '/optical-store-churchill-meadows',
            description: 'Comprehensive eye exams, designer glasses, and contact lenses near Churchill Meadows.',
            icon: 'map-pin',
          },
          {
            label: 'Optical Store Meadowvale',
            href: '/optical-store-meadowvale',
            description: 'Family vision care, prescription eyewear, and direct insurance billing near Meadowvale.',
            icon: 'map-pin',
          },
          {
            label: 'Optical Store Central Erin Mills',
            href: '/optical-store-central-erin-mills',
            description: 'Eye exams, stylish frames, and custom contact lens fittings near Central Erin Mills.',
            icon: 'map-pin',
          },
          {
            label: 'Optical Store Streetsville',
            href: '/optical-store-streetsville',
            description: 'Quality eye care, sunglasses, and personalized frame styling near Streetsville.',
            icon: 'map-pin',
          },
        ],
      },
    ],
    sortOrder: 6,
  },
  {
    id: 'menu-blog',
    label: 'Blog',
    href: '/blog',
    type: 'link',
    sortOrder: 7,
  },
  {
    id: 'menu-contact',
    label: 'Contact Us',
    href: '/contact',
    type: 'link',
    sortOrder: 8,
  },
  {
    id: 'menu-book',
    label: 'Book Appointment',
    href: '/book-appointment',
    type: 'cta',
    sortOrder: 9,
  },
];
