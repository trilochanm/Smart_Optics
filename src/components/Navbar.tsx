'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Eye,
  Glasses,
  Info,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import type { MenuItem, SiteSettings } from '@/lib/cms/types';

interface NavbarProps {
  menus: MenuItem[];
  settings: Omit<SiteSettings, 'adminPasswordHash'>;
}

export default function Navbar({ menus, settings }: NavbarProps) {
  const pathname = usePathname();
  const [openMegaId, setOpenMegaId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const sortedMenus = [...menus].sort((a, b) => a.sortOrder - b.sortOrder);
  const regularAndMega = sortedMenus.filter((m) => m.type !== 'cta');
  const ctaItem = sortedMenus.find((m) => m.type === 'cta');
  const activeMega = sortedMenus.find((m) => m.id === openMegaId && m.type === 'mega');

  useEffect(() => {
    setOpenMegaId(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMegaId(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleEnter = (id: string) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setOpenMegaId(id);
  };

  const handleLeave = () => {
    closeTimeout.current = setTimeout(() => {
      setOpenMegaId(null);
    }, 180);
  };

  const getItemIcon = (menuId: string) => {
    if (menuId.includes('eye-exams')) return <Eye className="w-4 h-4 text-[#B81D7A] shrink-0" />;
    if (menuId.includes('eyewear')) return <Glasses className="w-4 h-4 text-[#B81D7A] shrink-0" />;
    if (menuId.includes('about')) return <Info className="w-4 h-4 text-[#B81D7A] shrink-0" />;
    return <MapPin className="w-4 h-4 text-[#B81D7A] shrink-0" />;
  };

  const isActive = (href: string, type: MenuItem['type']) => {
    if (href === '/') return pathname === '/';
    if (type === 'mega') {
      const prefix = '/' + href.split('/').filter(Boolean)[0];
      return pathname.startsWith(prefix);
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header ref={navRef} className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200/80">
      {/* Subtle Top Utility Strip */}
      <div className="bg-[#005A8D] text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#7DD3FC] font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              {settings.promoBannerText}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${settings.phone.replace(/[^0-9]/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-[#7DD3FC] transition"
            >
              <Phone className="w-3.5 h-3.5" />
              {settings.phone}
            </a>
            <Link
              href="/admin"
              className="text-slate-300 hover:text-white underline underline-offset-2 transition"
            >
              Admin CMS
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header Bar (Matching Attached Mega Menu Reference) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src={settings.logoUrl || '/images/site/logo.png'}
              alt={settings.siteName}
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {regularAndMega.map((item) => {
              const active = isActive(item.href, item.type);
              const isOpen = openMegaId === item.id;

              if (item.type === 'mega') {
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => handleEnter(item.id)}
                    onMouseLeave={handleLeave}
                    className="relative"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenMegaId(isOpen ? null : item.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[14px] font-semibold transition-all ${
                        isOpen || active
                          ? 'bg-[#E6F4FB] text-[#005A8D] border border-[#99D3F0]'
                          : 'text-slate-700 hover:bg-[#F0F8FD] hover:text-[#9E1968] border border-transparent'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#005A8D]' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setOpenMegaId(null)}
                  className={`px-3.5 py-2 rounded-lg text-[14px] font-semibold transition-all ${
                    active
                      ? 'bg-[#E6F4FB] text-[#005A8D] border border-[#99D3F0]'
                      : 'text-slate-700 hover:bg-[#F0F8FD] hover:text-[#9E1968] border border-transparent'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            {ctaItem && (
              <Link
                href={ctaItem.href}
                className="bg-gradient-to-r from-[#B81D7A] via-[#C42382] to-[#C42382] hover:from-[#9E1968] hover:to-[#B81D7A] text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                {ctaItem.label}
              </Link>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Full-Width Mega Menu Dropdown Card (Matching Attached Image 1) */}
      {activeMega && activeMega.columns && (
        <div
          onMouseEnter={() => {
            if (closeTimeout.current) clearTimeout(closeTimeout.current);
          }}
          onMouseLeave={handleLeave}
          className="hidden lg:block absolute left-0 right-0 top-full px-4 sm:px-6 lg:px-8 pt-2 z-50"
        >
          <div className="max-w-7xl mx-auto rounded-2xl bg-white shadow-2xl border border-[#BAE2F7] overflow-hidden">
            {/* Mega Menu Header Strip */}
            <div className="flex items-center justify-between px-7 py-4 border-b border-slate-100">
              <span className="text-xs font-extrabold tracking-widest uppercase text-[#9E1968]">
                {activeMega.megaHeaderTitle || activeMega.label}
              </span>
              {activeMega.megaHeaderSubtitle && (
                <span className="text-xs font-medium text-slate-500">
                  {activeMega.megaHeaderSubtitle}
                </span>
              )}
            </div>

            {/* Mega Menu Columns */}
            <div
              className={`grid gap-6 px-7 py-6 ${
                activeMega.columns.length === 1
                  ? 'grid-cols-1 max-w-md'
                  : activeMega.columns.length === 2
                  ? 'grid-cols-2'
                  : activeMega.columns.length === 3
                  ? 'grid-cols-3'
                  : 'grid-cols-4'
              }`}
            >
              {activeMega.columns.map((col, idx) => (
                <div key={idx}>
                  <div className="bg-[#F0F8FD] border border-[#BAE2F7] text-[#005A8D] text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-2 rounded-lg mb-3.5">
                    {col.title}
                  </div>
                  <ul className="space-y-2.5">
                    {col.items.map((link, lIdx) => (
                      <li key={lIdx}>
                        <Link
                          href={link.href}
                          onClick={() => setOpenMegaId(null)}
                          className="group flex items-center gap-2.5 text-[14px] text-slate-700 hover:text-[#B81D7A] font-medium py-1 px-1.5 rounded-md hover:bg-[#F0F8FD] transition"
                        >
                          {getItemIcon(activeMega.id)}
                          <span className="group-hover:translate-x-0.5 transition-transform">
                            {link.label}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Mega Menu Warm Cream Footer Strip */}
            <div className="bg-[#FDF2F8] border-t border-[#FBCFE8] px-7 py-3.5 flex items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-700">
                {activeMega.megaFooterText ||
                  'Have a question about our eye exams or designer eyewear? Call us at ' +
                    settings.phone}
              </p>
              <Link
                href={activeMega.megaFooterCtaHref || '/book-appointment'}
                onClick={() => setOpenMegaId(null)}
                className="shrink-0 inline-flex items-center gap-2 bg-gradient-to-r from-[#005A8D] to-[#007DB8] hover:from-[#004870] hover:to-[#006699] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-sm transition"
              >
                <span>{activeMega.megaFooterCtaLabel || 'Book Appointment'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 max-h-[82vh] overflow-y-auto px-4 py-4 space-y-2 shadow-xl">
          {regularAndMega.map((item) => {
            if (item.type === 'mega' && item.columns) {
              const expanded = mobileExpanded === item.id;
              return (
                <div key={item.id} className="border border-slate-100 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(expanded ? null : item.id)}
                    className="w-full flex items-center justify-between px-4 py-3 bg-[#F0F8FD] text-[#005A8D] font-semibold text-sm"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {expanded && (
                    <div className="p-3 space-y-3 bg-white">
                      {item.columns.map((col, idx) => (
                        <div key={idx}>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9E1968] mb-1.5 px-2">
                            {col.title}
                          </div>
                          <div className="space-y-1">
                            {col.items.map((link, lIdx) => (
                              <Link
                                key={lIdx}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-2 px-2 py-2 text-sm text-slate-700 hover:bg-[#F0F8FD] rounded-lg"
                              >
                                {getItemIcon(item.id)}
                                <span>{link.label}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-xl text-sm font-semibold text-slate-800 hover:bg-[#F0F8FD]"
              >
                {item.label}
              </Link>
            );
          })}

          {ctaItem && (
            <Link
              href={ctaItem.href}
              onClick={() => setMobileOpen(false)}
              className="block text-center bg-gradient-to-r from-[#B81D7A] to-[#C42382] text-white font-semibold py-3 rounded-xl shadow-md mt-3"
            >
              {ctaItem.label}
            </Link>
          )}

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 px-2">
            <span>{settings.phone}</span>
            <Link href="/admin" onClick={() => setMobileOpen(false)} className="underline text-[#005A8D]">
              Admin CMS
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
