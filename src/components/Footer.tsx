import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import type { SiteSettings, LocationItem } from '@/lib/cms/types';

interface FooterProps {
  settings: Omit<SiteSettings, 'adminPasswordHash'>;
  primaryLocation?: LocationItem;
}

export default function Footer({ settings, primaryLocation }: FooterProps) {
  return (
    <footer className="bg-[#062842] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block bg-white px-3 py-2 rounded-lg">
              <img
                src={settings.logoUrl || '/images/site/logo.png'}
                alt={settings.siteName}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">{settings.footerAbout}</p>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#36B5E5] hover:text-[#7DD3FC] transition"
            >
              <span>Schedule Your Eye Exam</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Eye Exams Column */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Eye Exams</h3>
            <ul className="space-y-2.5 text-sm">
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
                <Link href="/eye-exams/myopia-control" className="hover:text-white transition">
                  Myopia Control
                </Link>
              </li>
              <li>
                <Link href="/eye-exams/emergency-eye-care" className="hover:text-white transition">
                  Emergency Eye Care
                </Link>
              </li>
            </ul>
          </div>

          {/* Eyewear & Links Column */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Eyewear &amp; Links</h3>
            <ul className="space-y-2.5 text-sm">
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
                <Link href="/about/our-practice" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Contact &amp; Hours</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#36B5E5] shrink-0 mt-1" />
                <span>{primaryLocation?.address || settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#36B5E5] shrink-0" />
                <a
                  href={`tel:${(primaryLocation?.phone || settings.phone).replace(/[^0-9]/g, '')}`}
                  className="hover:text-white"
                >
                  {primaryLocation?.phone || settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#36B5E5] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#36B5E5] shrink-0 mt-1" />
                <div>
                  <div>{primaryLocation?.weekdayHours || 'Mon to Fri - 12:00 pm to 7:00 pm'}</div>
                  <div>{primaryLocation?.weekendHours || 'Sat to Sun - 10:00 am to 5:00 pm'}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 bg-[#041C30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {settings.siteName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/contact" className="hover:text-white transition">
              Contact Us
            </Link>
            <Link href="/book-appointment" className="hover:text-white transition">
              Book Appointment
            </Link>
            <Link href="/admin" className="text-[#36B5E5] hover:text-[#7DD3FC] transition font-medium">
              Owner Admin CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
