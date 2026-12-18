'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  Menu,
  X,
  Eye,
  Smile,
  Droplet,
  Droplets,
  CircleDot,
  Search,
  Zap,
  Target,
} from 'lucide-react';
import type { MenuItem, SiteSettings } from '@/lib/cms/types';

interface NavbarProps {
  menus: MenuItem[];
  settings: Omit<SiteSettings, 'adminPasswordHash'>;
}

const EYE_EXAMS_MEGA_ITEMS = [
  {
    label: 'Adult & Senior Eye Exams',
    desc: 'Complete vision and eye-health checks that adapt as your eyes change.',
    href: '/eye-exams/adult-senior-eye-exams',
    icon: Eye,
    urgent: false,
  },
  {
    label: "Children's Eye Exams",
    desc: 'Friendly, playful exams that help kids see clearly at school and play.',
    href: '/eye-exams/childrens-eye-exams',
    icon: Smile,
    urgent: false,
  },
  {
    label: 'Diabetic Eye Exams',
    desc: 'Regular retinal checks to catch diabetes-related changes early.',
    href: '/eye-exams/diabetic-eye-exams',
    icon: Droplet,
    urgent: false,
  },
  {
    label: 'Dry Eye Therapy',
    desc: 'Relief for gritty, tired or watery eyes, tailored to the cause.',
    href: '/eye-exams/dry-eye-therapy',
    icon: Droplets,
    urgent: false,
  },
  {
    label: 'Contact Lens Exams & Fittings',
    desc: 'Measurements and trial lenses for comfortable, clear wear.',
    href: '/eye-exams/contact-lens-exams-fittings',
    icon: CircleDot,
    urgent: false,
  },
  {
    label: 'Eye Disease Diagnosis & Management',
    desc: 'Ongoing care for glaucoma, cataracts, macular changes and more.',
    href: '/eye-exams/eye-disease-diagnosis-management',
    icon: Search,
    urgent: false,
  },
  {
    label: 'Emergency Eye Care',
    desc: 'Prompt help for red eyes, injuries, infections or sudden changes.',
    href: '/eye-exams/emergency-eye-care',
    icon: Zap,
    urgent: true,
  },
  {
    label: 'Myopia Control',
    desc: 'Options to help slow worsening nearsightedness in children.',
    href: '/eye-exams/myopia-control',
    icon: Target,
    urgent: false,
  },
];

const EYEWEAR_DROPDOWN_ITEMS = [
  {
    label: 'Frames & Lenses',
    desc: 'Styles for every face, fitted with quality lenses.',
    href: '/eyewear/frames-lenses',
  },
  {
    label: 'Sunglasses',
    desc: 'Everyday shades with full UV protection.',
    href: '/eyewear/sunglasses',
  },
  {
    label: 'Contact Lenses',
    desc: 'Daily, monthly and specialty lenses.',
    href: '/eyewear/contact-lenses',
  },
  {
    label: 'Prescription Eyewear',
    desc: 'Single vision, progressives and more.',
    href: '/eyewear/prescription-eyewear',
  },
  {
    label: 'Prescription Sunglasses',
    desc: 'Your prescription, with sun protection built in.',
    href: '/eyewear/prescription-sunglasses',
  },
];

const ABOUT_DROPDOWN_ITEMS = [
  { label: 'Our Practice', href: '/about/our-practice' },
  { label: 'Meet Our Optometrists', href: '/about/meet-our-optometrists' },
  { label: 'Our Story', href: '/about/our-story' },
  { label: 'Advanced Eye Care Technology', href: '/about/advanced-eye-care-technology' },
];

type DropdownKey = 'eye-exams' | 'eyewear' | 'about' | null;

export default function Navbar({ settings }: NavbarProps) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleEnter = (key: DropdownKey) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setOpenMenu(key);
  };

  const handleLeave = () => {
    closeTimeout.current = setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  const isExamsActive = pathname.startsWith('/eye-exams');
  const isEyewearActive = pathname.startsWith('/eyewear');
  const isAboutActive = pathname.startsWith('/about');
  const isBlogActive = pathname.startsWith('/blog');
  const isContactActive = pathname.startsWith('/contact');

  return (
    <header
      ref={navRef}
      onMouseLeave={handleLeave}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#DCE5EE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src={settings.logoUrl || '/images/site/logo.png'}
              alt={settings.siteName}
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation (Exact Approved Artifact Nav Items) */}
          <nav className="hidden lg:flex items-center gap-1.5">
            <Link
              href="/"
              onMouseEnter={() => setOpenMenu(null)}
              className={`px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors ${
                pathname === '/'
                  ? 'text-[#163A63] font-semibold'
                  : 'text-[#333B45] hover:text-[#CE278F]'
              }`}
            >
              Home
            </Link>

            {/* Eye Exams Trigger (Full-Width Mega Menu) */}
            <div onMouseEnter={() => handleEnter('eye-exams')} className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'eye-exams' ? null : 'eye-exams')}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors ${
                  openMenu === 'eye-exams' || isExamsActive
                    ? 'text-[#CE278F] font-semibold'
                    : 'text-[#333B45] hover:text-[#CE278F]'
                }`}
              >
                <span>Eye Exams</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openMenu === 'eye-exams' ? 'rotate-180 text-[#CE278F]' : ''
                  }`}
                />
              </button>
            </div>

            {/* Eyewear Trigger + Compact Popover Dropdown */}
            <div onMouseEnter={() => handleEnter('eyewear')} className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'eyewear' ? null : 'eyewear')}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors ${
                  openMenu === 'eyewear' || isEyewearActive
                    ? 'text-[#CE278F] font-semibold'
                    : 'text-[#333B45] hover:text-[#CE278F]'
                }`}
              >
                <span>Eyewear</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openMenu === 'eyewear' ? 'rotate-180 text-[#CE278F]' : ''
                  }`}
                />
              </button>

              {openMenu === 'eyewear' && (
                <div
                  onMouseEnter={() => {
                    if (closeTimeout.current) clearTimeout(closeTimeout.current);
                  }}
                  className="absolute left-0 top-full pt-3 z-50 w-[290px]"
                >
                  <div className="bg-white rounded-2xl border border-[#DCE5EE] shadow-[0_20px_50px_-14px_rgba(22,58,99,0.18)] p-2.5 space-y-1">
                    {EYEWEAR_DROPDOWN_ITEMS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-3.5 py-2.5 hover:bg-[#F4F9FD] transition group"
                      >
                        <div className="text-[14px] font-bold text-[#163A63] group-hover:text-[#CE278F] transition">
                          {item.label}
                        </div>
                        <p className="text-[12px] text-[#64748B] leading-snug mt-0.5">
                          {item.desc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* About Us Trigger + Compact Popover Dropdown */}
            <div onMouseEnter={() => handleEnter('about')} className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'about' ? null : 'about')}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors ${
                  openMenu === 'about' || isAboutActive
                    ? 'text-[#CE278F] font-semibold'
                    : 'text-[#333B45] hover:text-[#CE278F]'
                }`}
              >
                <span>About Us</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openMenu === 'about' ? 'rotate-180 text-[#CE278F]' : ''
                  }`}
                />
              </button>

              {openMenu === 'about' && (
                <div
                  onMouseEnter={() => {
                    if (closeTimeout.current) clearTimeout(closeTimeout.current);
                  }}
                  className="absolute left-0 top-full pt-3 z-50 w-[245px]"
                >
                  <div className="bg-white rounded-2xl border border-[#DCE5EE] shadow-[0_20px_50px_-14px_rgba(22,58,99,0.18)] p-2.5 space-y-0.5">
                    {ABOUT_DROPDOWN_ITEMS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-3.5 py-2.5 text-[14px] font-semibold text-[#163A63] hover:text-[#CE278F] hover:bg-[#F4F9FD] transition"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/blog"
              onMouseEnter={() => setOpenMenu(null)}
              className={`px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors ${
                isBlogActive
                  ? 'text-[#CE278F] font-semibold'
                  : 'text-[#333B45] hover:text-[#CE278F]'
              }`}
            >
              Blog
            </Link>

            <Link
              href="/contact"
              onMouseEnter={() => setOpenMenu(null)}
              className={`px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors ${
                isContactActive
                  ? 'text-[#CE278F] font-semibold'
                  : 'text-[#333B45] hover:text-[#CE278F]'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Right Pill CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/book-appointment"
              className="bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold text-sm px-6 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-full text-[#163A63] hover:bg-[#F4F9FD]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Eye Exams Full-Width Mega Menu (Exact 1:1 Match with Approved Artifact) */}
      {openMenu === 'eye-exams' && (
        <div
          onMouseEnter={() => {
            if (closeTimeout.current) clearTimeout(closeTimeout.current);
          }}
          className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#DCE5EE] shadow-[0_24px_60px_-15px_rgba(22,58,99,0.16)] z-50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-12 gap-6 items-stretch">
              {/* Left 9 Columns: 3x3 Grid of 8 Eye Exam Items with Icon + Title + Description */}
              <div className="col-span-9 grid grid-cols-3 gap-x-5 gap-y-4">
                {EYE_EXAMS_MEGA_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="group flex items-start gap-3.5 p-2.5 rounded-2xl hover:bg-[#F4F9FD] transition"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        item.urgent
                          ? 'bg-[#FCE7F5] text-[#CE278F]'
                          : 'bg-[#EBF4FC] text-[#163A63]'
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[14px] font-bold text-[#163A63] group-hover:text-[#CE278F] transition leading-snug">
                        {item.label}
                      </div>
                      <p className="text-[12.5px] text-[#64748B] leading-relaxed mt-1">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Right 3 Columns: Soft Pink "NOT SURE WHERE TO START?" CTA Card */}
              <div className="col-span-3">
                <div className="h-full bg-[#FDF2F8] rounded-2xl p-6 flex flex-col justify-between gap-6 border border-[#FADCF0]">
                  <div className="space-y-2.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#CE278F] block">
                      Not sure where to start?
                    </span>
                    <h3 className="text-[17px] font-bold text-[#163A63] leading-snug">
                      Begin with a comprehensive eye exam and we&apos;ll guide the rest.
                    </h3>
                  </div>
                  <div>
                    <Link
                      href="/book-appointment"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center justify-center bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-xs transition"
                    >
                      Book an exam
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#DCE5EE] max-h-[82vh] overflow-y-auto px-4 py-4 space-y-2 shadow-xl">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-xl text-sm font-semibold text-[#163A63] hover:bg-[#F4F9FD]"
          >
            Home
          </Link>

          {/* Mobile Eye Exams */}
          <div className="border border-[#E5EEF7] rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() =>
                setMobileExpanded(mobileExpanded === 'eye-exams' ? null : 'eye-exams')
              }
              className="w-full flex items-center justify-between px-4 py-3 bg-[#F4F9FD] text-[#163A63] font-semibold text-sm"
            >
              <span>Eye Exams</span>
              <ChevronDown
                className={`w-4 h-4 text-[#CE278F] transition-transform ${
                  mobileExpanded === 'eye-exams' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileExpanded === 'eye-exams' && (
              <div className="p-2.5 space-y-1 bg-white">
                {EYE_EXAMS_MEGA_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#163A63] hover:bg-[#F4F9FD]"
                  >
                    <item.icon
                      className={`w-4 h-4 shrink-0 ${
                        item.urgent ? 'text-[#CE278F]' : 'text-[#1D6DA8]'
                      }`}
                    />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Eyewear */}
          <div className="border border-[#E5EEF7] rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileExpanded(mobileExpanded === 'eyewear' ? null : 'eyewear')}
              className="w-full flex items-center justify-between px-4 py-3 bg-[#F4F9FD] text-[#163A63] font-semibold text-sm"
            >
              <span>Eyewear</span>
              <ChevronDown
                className={`w-4 h-4 text-[#CE278F] transition-transform ${
                  mobileExpanded === 'eyewear' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileExpanded === 'eyewear' && (
              <div className="p-2.5 space-y-1 bg-white">
                {EYEWEAR_DROPDOWN_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-xl text-sm font-medium text-[#163A63] hover:bg-[#F4F9FD]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Mobile About Us */}
          <div className="border border-[#E5EEF7] rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileExpanded(mobileExpanded === 'about' ? null : 'about')}
              className="w-full flex items-center justify-between px-4 py-3 bg-[#F4F9FD] text-[#163A63] font-semibold text-sm"
            >
              <span>About Us</span>
              <ChevronDown
                className={`w-4 h-4 text-[#CE278F] transition-transform ${
                  mobileExpanded === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileExpanded === 'about' && (
              <div className="p-2.5 space-y-1 bg-white">
                {ABOUT_DROPDOWN_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-xl text-sm font-medium text-[#163A63] hover:bg-[#F4F9FD]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/blog"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-xl text-sm font-semibold text-[#163A63] hover:bg-[#F4F9FD]"
          >
            Blog
          </Link>

          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-xl text-sm font-semibold text-[#163A63] hover:bg-[#F4F9FD]"
          >
            Contact Us
          </Link>

          <Link
            href="/book-appointment"
            onClick={() => setMobileOpen(false)}
            className="block text-center bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold py-3 rounded-full shadow-md mt-3"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  );
}
