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
  MapPin,
  Sparkles,
  FileText,
} from 'lucide-react';
import type { MenuItem, SiteSettings } from '@/lib/cms/types';
import { DEFAULT_MENUS } from '@/lib/cms/defaultMenus';

interface NavbarProps {
  menus: MenuItem[];
  settings: Omit<SiteSettings, 'adminPasswordHash'>;
}

function getMenuIcon(icon?: string) {
  switch (icon) {
    case 'eye':
      return Eye;
    case 'smile':
      return Smile;
    case 'droplet':
      return Droplet;
    case 'droplets':
      return Droplets;
    case 'circle-dot':
      return CircleDot;
    case 'search':
      return Search;
    case 'zap':
      return Zap;
    case 'target':
      return Target;
    case 'map-pin':
      return MapPin;
    case 'sparkles':
      return Sparkles;
    case 'file-text':
      return FileText;
    default:
      return Eye;
  }
}

export default function Navbar({ menus, settings }: NavbarProps) {
  const pathname = usePathname();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeMenus = [...(menus && menus.length > 0 ? menus : DEFAULT_MENUS)].sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );
  const navItems = activeMenus.filter((m) => m.type !== 'cta');
  const ctaItems = activeMenus.filter((m) => m.type === 'cta');
  const activeFullMega = activeMenus.find(
    (m) => m.id === openMenuId && m.type === 'mega' && m.megaStyle !== 'compact',
  );

  useEffect(() => {
    setOpenMenuId(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleEnter = (id: string | null) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setOpenMenuId(id);
  };

  const handleLeave = () => {
    closeTimeout.current = setTimeout(() => {
      setOpenMenuId(null);
    }, 140);
  };

  const isMenuActive = (item: MenuItem): boolean => {
    if (item.href === '/') return pathname === '/';
    if (pathname.startsWith(item.href)) return true;
    const allSubLinks = (item.columns || []).flatMap((c) => c.items);
    return allSubLinks.some((sub) => pathname === sub.href || pathname.startsWith(`${sub.href}/`));
  };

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

          {/* Desktop Navigation (Synced with CMS Menus) */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => {
              const active = isMenuActive(item);

              if (item.type === 'link') {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onMouseEnter={() => handleEnter(null)}
                    className={`px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors ${
                      active
                        ? 'text-[#CE278F] font-semibold'
                        : 'text-[#333B45] hover:text-[#CE278F]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isCompact = item.megaStyle === 'compact';
              const subItems = (item.columns || []).flatMap((c) => c.items);

              return (
                <div key={item.id} onMouseEnter={() => handleEnter(item.id)} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenMenuId(openMenuId === item.id ? null : item.id)}
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors ${
                      openMenuId === item.id || active
                        ? 'text-[#CE278F] font-semibold'
                        : 'text-[#333B45] hover:text-[#CE278F]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openMenuId === item.id ? 'rotate-180 text-[#CE278F]' : ''
                      }`}
                    />
                  </button>

                  {/* Compact Popover Dropdown */}
                  {isCompact && openMenuId === item.id && (
                    <div
                      onMouseEnter={() => {
                        if (closeTimeout.current) clearTimeout(closeTimeout.current);
                      }}
                      className="absolute left-0 top-full pt-3 z-50 w-[280px]"
                    >
                      <div className="bg-white rounded-2xl border border-[#DCE5EE] shadow-[0_20px_50px_-14px_rgba(22,58,99,0.18)] p-2.5 space-y-1">
                        {subItems.map((sub) => (
                          <Link
                            key={`${sub.href}-${sub.label}`}
                            href={sub.href}
                            onClick={() => setOpenMenuId(null)}
                            className="block rounded-xl px-3.5 py-2.5 hover:bg-[#F4F9FD] transition group"
                          >
                            <div className="text-[14px] font-bold text-[#163A63] group-hover:text-[#CE278F] transition">
                              {sub.label}
                            </div>
                            {sub.description && (
                              <p className="text-[12px] text-[#64748B] leading-snug mt-0.5">
                                {sub.description}
                              </p>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Pill CTA */}
          <div className="hidden lg:flex items-center gap-2">
            {(ctaItems.length > 0
              ? ctaItems
              : [{ id: 'default-cta', label: 'Book Appointment', href: '/book-appointment' }]
            ).map((cta) => (
              <Link
                key={cta.id}
                href={cta.href}
                className="bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold text-sm px-6 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all"
              >
                {cta.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl text-[#163A63] hover:bg-[#F4F9FD] border border-[#DCE5EE]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Full-Width Mega Menu */}
      {activeFullMega && (
        <div
          onMouseEnter={() => {
            if (closeTimeout.current) clearTimeout(closeTimeout.current);
          }}
          className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#DCE5EE] shadow-[0_24px_60px_-15px_rgba(22,58,99,0.16)] z-50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-12 gap-6 items-stretch">
              {(() => {
                const allItems = (activeFullMega.columns || []).flatMap((c) => c.items);
                const gridCols = allItems.length <= 4 ? 'grid-cols-2' : 'grid-cols-3';
                const hasCtaCard = Boolean(activeFullMega.megaFooterCtaLabel || activeFullMega.megaFooterText);

                return (
                  <>
                    <div
                      className={`${hasCtaCard ? 'col-span-9' : 'col-span-12'} grid ${gridCols} gap-x-5 gap-y-4`}
                    >
                      {allItems.map((sub) => {
                        const Icon = getMenuIcon(sub.icon);
                        return (
                          <Link
                            key={`${sub.href}-${sub.label}`}
                            href={sub.href}
                            onClick={() => setOpenMenuId(null)}
                            className="group flex items-start gap-3.5 p-2.5 rounded-2xl hover:bg-[#F4F9FD] transition"
                          >
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                                sub.urgent
                                  ? 'bg-[#FCE7F5] text-[#CE278F]'
                                  : 'bg-[#EBF4FC] text-[#163A63]'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-[14px] font-bold text-[#163A63] group-hover:text-[#CE278F] transition leading-snug">
                                {sub.label}
                              </div>
                              {sub.description && (
                                <p className="text-[12.5px] text-[#64748B] leading-relaxed mt-1">
                                  {sub.description}
                                </p>
                              )}
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    {hasCtaCard && (
                      <div className="col-span-3">
                        <div className="h-full bg-[#FDF2F8] rounded-2xl p-6 flex flex-col justify-between gap-6 border border-[#FADCF0]">
                          <div className="space-y-2.5">
                            {activeFullMega.megaHeaderTitle && (
                              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#CE278F] block">
                                {activeFullMega.megaHeaderTitle}
                              </span>
                            )}
                            {activeFullMega.megaFooterText && (
                              <h3 className="text-[17px] font-bold text-[#163A63] leading-snug">
                                {activeFullMega.megaFooterText}
                              </h3>
                            )}
                          </div>
                          {activeFullMega.megaFooterCtaLabel && (
                            <div>
                              <Link
                                href={activeFullMega.megaFooterCtaHref || '/book-appointment'}
                                onClick={() => setOpenMenuId(null)}
                                className="inline-flex items-center justify-center bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-xs transition"
                              >
                                {activeFullMega.megaFooterCtaLabel}
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#DCE5EE] max-h-[82vh] overflow-y-auto px-4 py-4 space-y-2 shadow-xl">
          {navItems.map((item) => {
            if (item.type === 'link') {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-xl text-sm font-semibold text-[#163A63] hover:bg-[#F4F9FD]"
                >
                  {item.label}
                </Link>
              );
            }

            const subItems = (item.columns || []).flatMap((c) => c.items);
            const isExpanded = mobileExpandedId === item.id;

            return (
              <div key={item.id} className="border border-[#E5EEF7] rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileExpandedId(isExpanded ? null : item.id)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-[#F4F9FD] text-[#163A63] font-semibold text-sm"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#CE278F] transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isExpanded && (
                  <div className="p-2.5 space-y-1 bg-white">
                    {subItems.map((sub) => {
                      const Icon = getMenuIcon(sub.icon);
                      return (
                        <Link
                          key={`${sub.href}-${sub.label}`}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#163A63] hover:bg-[#F4F9FD]"
                        >
                          {sub.icon && (
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                sub.urgent ? 'text-[#CE278F]' : 'text-[#1D6DA8]'
                              }`}
                            />
                          )}
                          <span>{sub.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-2">
            {(ctaItems.length > 0
              ? ctaItems
              : [{ id: 'default-mobile-cta', label: 'Book Appointment', href: '/book-appointment' }]
            ).map((cta) => (
              <Link
                key={cta.id}
                href={cta.href}
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center bg-[#CE278F] hover:bg-[#B01D78] text-white font-semibold py-3 rounded-full"
              >
                {cta.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
