import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRight, Calendar, ChevronRight, Phone } from 'lucide-react';
import { readDb } from '@/lib/cms/db';
import SiteShell from '@/components/SiteShell';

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

  const relatedPages = db.pages
    .filter((p) => p.category === page.category && p.id !== page.id && p.status === 'published')
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <SiteShell>
      {/* Page Hero Banner */}
      <section className="relative bg-[#062842] text-white py-16 sm:py-20 overflow-hidden">
        {page.heroImage && (
          <div className="absolute inset-0">
            <img
              src={page.heroImage}
              alt={page.title}
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#062842]/95 via-[#005A8D]/85 to-[#062842]/60" />
          </div>
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#36B5E5] mb-4">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="uppercase tracking-wider">{page.category.replace('-', ' ')}</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white">{page.title}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            {page.title}
          </h1>
          {page.subtitle && (
            <p className="text-slate-200 text-base sm:text-lg mt-4 max-w-2xl leading-relaxed">
              {page.subtitle}
            </p>
          )}
        </div>
      </section>

      {/* CMS HTML Content + Sidebar */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main CMS-Managed HTML Content */}
            <div className="lg:col-span-8">
              <div
                className="cms-prose"
                dangerouslySetInnerHTML={{ __html: page.htmlContent }}
              />
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Quick Booking CTA Card */}
              <div className="bg-[#062842] text-white rounded-2xl p-7 shadow-lg space-y-4">
                <h3 className="text-xl font-bold">Ready to Visit Smart Opticals?</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Book your appointment online or call our Mississauga clinic for same-day eye care
                  and direct insurance billing.
                </p>
                <Link
                  href="/book-appointment"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#C42382] hover:bg-[#9E1968] text-white font-bold py-3.5 px-5 rounded-full transition"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                </Link>
                <a
                  href={`tel:${db.settings.phone.replace(/[^0-9]/g, '')}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-5 rounded-full text-sm transition"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {db.settings.phone}</span>
                </a>
              </div>

              {/* Related Pages */}
              {relatedPages.length > 0 && (
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                  <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#005A8D] mb-4">
                    More in {page.category.replace('-', ' ')}
                  </h3>
                  <ul className="space-y-2">
                    {relatedPages.map((rp) => (
                      <li key={rp.id}>
                        <Link
                          href={`/${rp.slug}`}
                          className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200/80 hover:border-[#C42382] hover:text-[#C42382] text-sm font-semibold text-slate-700 transition"
                        >
                          <span>{rp.title}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
