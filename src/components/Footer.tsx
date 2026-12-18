import React from 'react';
import Link from 'next/link';
import type { SiteSettings, LocationItem } from '@/lib/cms/types';

interface FooterProps {
  settings: Omit<SiteSettings, 'adminPasswordHash'>;
  primaryLocation?: LocationItem;
}

export default function Footer({ settings, primaryLocation }: FooterProps) {
  const clinicAddress = primaryLocation?.address || settings.address;
  const clinicPhone = primaryLocation?.phone || settings.phone;

  return (
    <footer className="bg-[#122B50] text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand & Contact Details (Exact Artifact Layout) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="bg-white px-3 py-1.5 rounded-xl inline-block shadow-xs">
                <img
                  src={settings.logoUrl || '/images/site/logo.png'}
                  alt={settings.siteName}
                  className="h-8 w-auto object-contain"
                />
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#CBD9EC] max-w-xs">
              Eye exams, designer eyewear and contact lenses for the whole family.
            </p>
            <div className="text-sm text-[#B7CAE2] space-y-1 pt-1">
              <p>{clinicAddress}</p>
              <p className="pt-1">
                <a
                  href={`tel:${clinicPhone.replace(/[^0-9]/g, '')}`}
                  className="hover:text-white transition"
                >
                  {clinicPhone}
                </a>{' '}
                &middot;{' '}
                <a href={`mailto:${settings.email}`} className="hover:text-white transition">
                  {settings.email}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Eye Exams (All 8 Services) */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-sm mb-4">Eye Exams</h3>
            <ul className="space-y-2.5 text-sm text-[#B7CAE2]">
              <li>
                <Link href="/eye-exams/adult-senior-eye-exams" className="hover:text-white transition">
                  Adult &amp; Senior Eye Exams
                </Link>
              </li>
              <li>
                <Link href="/eye-exams/childrens-eye-exams" className="hover:text-white transition">
                  Children&apos;s Eye Exams
                </Link>
              </li>
              <li>
                <Link href="/eye-exams/diabetic-eye-exams" className="hover:text-white transition">
                  Diabetic Eye Exams
                </Link>
              </li>
              <li>
                <Link href="/eye-exams/dry-eye-therapy" className="hover:text-white transition">
                  Dry Eye Therapy
                </Link>
              </li>
              <li>
                <Link
                  href="/eye-exams/contact-lens-exams-fittings"
                  className="hover:text-white transition"
                >
                  Contact Lens Exams &amp; Fittings
                </Link>
              </li>
              <li>
                <Link
                  href="/eye-exams/eye-disease-diagnosis-management"
                  className="hover:text-white transition"
                >
                  Eye Disease Diagnosis &amp; Management
                </Link>
              </li>
              <li>
                <Link href="/eye-exams/emergency-eye-care" className="hover:text-white transition">
                  Emergency Eye Care
                </Link>
              </li>
              <li>
                <Link href="/eye-exams/myopia-control" className="hover:text-white transition">
                  Myopia Control
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Eyewear (All 5 Categories) */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-sm mb-4">Eyewear</h3>
            <ul className="space-y-2.5 text-sm text-[#B7CAE2]">
              <li>
                <Link href="/eyewear/frames-lenses" className="hover:text-white transition">
                  Frames &amp; Lenses
                </Link>
              </li>
              <li>
                <Link href="/eyewear/sunglasses" className="hover:text-white transition">
                  Sunglasses
                </Link>
              </li>
              <li>
                <Link href="/eyewear/contact-lenses" className="hover:text-white transition">
                  Contact Lenses
                </Link>
              </li>
              <li>
                <Link href="/eyewear/prescription-eyewear" className="hover:text-white transition">
                  Prescription Eyewear
                </Link>
              </li>
              <li>
                <Link href="/eyewear/prescription-sunglasses" className="hover:text-white transition">
                  Prescription Sunglasses
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: About Us & Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-sm mb-4">About Us</h3>
            <ul className="space-y-2.5 text-sm text-[#B7CAE2]">
              <li>
                <Link href="/about/our-practice" className="hover:text-white transition">
                  Our Practice
                </Link>
              </li>
              <li>
                <Link href="/about/meet-our-optometrists" className="hover:text-white transition">
                  Meet Our Optometrists
                </Link>
              </li>
              <li>
                <Link href="/about/our-story" className="hover:text-white transition">
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/about/advanced-eye-care-technology"
                  className="hover:text-white transition"
                >
                  Advanced Eye Care Technology
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition">
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/book-appointment"
                  className="text-[#F48EC7] hover:text-white font-semibold transition"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9BB4D4]">
          <p>
            &copy; {new Date().getFullYear()} {settings.siteName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/blog" className="hover:text-white transition">
              Blog
            </Link>
            <Link href="/contact" className="hover:text-white transition">
              Contact Us
            </Link>
            <Link href="/admin" className="text-[#F48EC7] hover:text-white transition font-semibold">
              Owner Admin CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
