'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Star,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import type { HeroSlide, LocationItem } from '@/lib/cms/types';

const HERO_SERVICES = [
  'Adult & Senior Eye Exams',
  "Children's Eye Exams",
  'Diabetic Eye Exams',
  'Dry Eye Therapy',
  'Contact Lens Exams & Fittings',
  'Eye Disease Diagnosis & Management',
  'Emergency Eye Care',
  'Myopia Control',
  'Frames & Lenses Consultation',
  'Prescription Sunglasses',
];

interface HomeHeroProps {
  slides: HeroSlide[];
  locations: LocationItem[];
}

export default function HomeHero({ slides, locations }: HomeHeroProps) {
  const [idx, setIdx] = useState(0);
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: HERO_SERVICES[0],
    preferredDate: '',
    preferredTime: '12:30 PM',
    insuranceProvider: '',
    location: locations[0]?.name || 'Smart Opticals Britannia Road West',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/cms/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Submission failed');
      setSubmitted(true);
    } catch {
      setError('Could not submit request. Please call (905) 821-2444.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!slides.length) return null;
  const slide = slides[idx % slides.length];

  return (
    <section className="bg-gradient-to-b from-[#F0F8FD] to-white py-5 lg:py-7 border-b border-slate-200/70">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left / Main Hero Banner — Eyewear Subject Stays 100% Visible & Uncovered */}
          <div className="lg:col-span-8 relative rounded-2xl overflow-hidden bg-[#062842] text-white shadow-xl min-h-[460px] lg:min-h-[540px] flex flex-col justify-between">
            {/* Crisp Full-Brightness Background Image */}
            <img
              src={slide.imageUrl}
              alt={slide.headline}
              className="absolute inset-0 w-full h-full object-cover object-[70%_center] transition-all duration-700"
            />
            {/* Left-Side Only Gradient Scrim so Text is Crisp While People Wearing Glasses on Right Stay Bright & Clear */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#062842]/92 via-[#062842]/60 via-45% to-transparent" />

            {/* Hero Copy Positioned Strictly on the Left Half */}
            <div className="relative z-10 p-7 sm:p-10 lg:p-12 max-w-lg flex-1 flex flex-col justify-center space-y-5">
              <div className="inline-flex items-center gap-2 bg-[#062842]/75 backdrop-blur-sm border border-[#36B5E5]/50 text-[#7DD3FC] text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full w-fit">
                <Star className="w-3.5 h-3.5 fill-[#36B5E5] text-[#36B5E5]" />
                <span>{slide.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.12] tracking-tight drop-shadow-sm">
                {slide.headline}
              </h1>

              <p className="text-sm sm:text-base text-slate-100 leading-relaxed drop-shadow-sm">
                {slide.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={slide.primaryCtaHref}
                  className="inline-flex items-center gap-2 bg-[#C42382] hover:bg-[#9E1968] text-white font-bold text-sm px-6 py-3 rounded-full shadow-lg transition"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{slide.primaryCtaLabel}</span>
                </Link>
                <Link
                  href={slide.secondaryCtaHref}
                  className="inline-flex items-center gap-2 bg-[#062842]/70 hover:bg-[#062842]/90 backdrop-blur-sm border border-white/35 text-white font-semibold text-sm px-5 py-3 rounded-full transition"
                >
                  <span>{slide.secondaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Bottom Strip: Trust Pills + Slide Controls */}
            <div className="relative z-10 px-7 sm:px-10 lg:px-12 py-4 bg-gradient-to-t from-[#062842]/85 via-[#062842]/50 to-transparent flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-100 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#36B5E5]" />
                  OHIP &amp; Direct Billing
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  5.0★ Rated
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#36B5E5]" />
                  35+ Luxury Brands
                </span>
              </div>

              {slides.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIdx((p) => (p - 1 + slides.length) % slides.length)}
                    aria-label="Previous slide"
                    className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 backdrop-blur-sm flex items-center justify-center transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {slides.map((s, i) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setIdx(i)}
                        aria-label={`Slide ${i + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          i === idx ? 'w-7 bg-[#36B5E5]' : 'w-2 bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setIdx((p) => (p + 1) % slides.length)}
                    aria-label="Next slide"
                    className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 backdrop-blur-sm flex items-center justify-center transition"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Dedicated Appointment Booking Form Panel (Beside Hero, Never Covering Image) */}
          <div className="lg:col-span-4 flex">
            <div className="w-full bg-white text-slate-800 rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col">
              <div className="bg-gradient-to-r from-[#005A8D] via-[#007DB8] to-[#C42382] px-5 py-4 text-white flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-extrabold leading-tight">Book an Appointment</h2>
                  <p className="text-xs text-sky-100 mt-0.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Same-Day &amp; Direct Billing Available
                  </p>
                </div>
                <Calendar className="w-6 h-6 text-[#7DD3FC] shrink-0" />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-center">
                {submitted ? (
                  <div className="py-8 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                    <h3 className="text-xl font-bold text-emerald-900">Request Received!</h3>
                    <p className="text-sm text-slate-600">
                      Thank you, <strong>{form.fullName}</strong>. Our Mississauga clinic will
                      confirm your <strong>{form.service}</strong> appointment shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ ...form, fullName: '', phone: '', email: '' });
                      }}
                      className="text-xs font-bold text-[#C42382] underline pt-1"
                    >
                      Book another appointment
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    {error && (
                      <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2 rounded-lg">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="(905) 000-0000"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Select Service *
                      </label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
                      >
                        {HERO_SERVICES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          value={form.preferredDate}
                          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                          Preferred Time
                        </label>
                        <select
                          value={form.preferredTime}
                          onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
                        >
                          {['10:30 AM', '11:30 AM', '12:30 PM', '2:00 PM', '3:30 PM', '5:00 PM', '6:00 PM'].map(
                            (t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Insurance Provider (Optional)
                      </label>
                      <input
                        type="text"
                        value={form.insuranceProvider}
                        onChange={(e) => setForm({ ...form, insuranceProvider: e.target.value })}
                        placeholder="OHIP, Sun Life, Manulife..."
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-[#C42382] hover:bg-[#9E1968] disabled:opacity-60 text-white font-bold text-sm py-3 rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 mt-1"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{submitting ? 'Booking...' : 'Book Appointment Now'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
