'use client';

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { LocationItem } from '@/lib/cms/types';

const DEFAULT_SERVICES = [
  'Adult & Senior Eye Exams',
  "Children's Eye Exams",
  'Diabetic Eye Exams',
  'Dry Eye Therapy',
  'Contact Lens Exams & Fittings',
  'Eye Disease Diagnosis & Management',
  'Emergency Eye Care',
  'Myopia Control',
  'Frames & Lenses',
  'Sunglasses',
  'Contact Lenses',
  'Prescription Eyewear',
  'Prescription Sunglasses',
];

interface QuickAppointmentCardProps {
  defaultService?: string;
  locations: LocationItem[];
  phone: string;
}

export default function QuickAppointmentCard({
  defaultService,
  locations,
  phone,
}: QuickAppointmentCardProps) {
  const serviceOptions =
    defaultService && !DEFAULT_SERVICES.includes(defaultService)
      ? [defaultService, ...DEFAULT_SERVICES]
      : DEFAULT_SERVICES;

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: defaultService || serviceOptions[0],
    preferredDate: '',
    hasInsurance: '' as '' | 'Yes' | 'No',
    insuranceProvider: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/cms/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          insuranceProvider:
            form.hasInsurance === 'Yes'
              ? form.insuranceProvider.trim()
                ? `Yes (${form.insuranceProvider.trim()})`
                : 'Yes'
              : form.hasInsurance === 'No'
              ? 'No'
              : '',
          preferredTime: '12:30 PM',
          location: locations[0]?.name || 'Smart Opticals Britannia Road West',
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      setSubmitted(true);
    } catch {
      setError(`Could not submit request. Please call ${phone}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-[28px] shadow-[0_22px_55px_-18px_rgba(22,58,99,0.14)] border border-[#E5EEF7] p-7 sm:p-8">
      <div className="mb-5">
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#CE278F]">
          Book Online
        </span>
        <h2 className="text-2xl font-extrabold text-[#163A63] mt-1 leading-tight">
          Request your appointment
        </h2>
      </div>

      {submitted ? (
        <div className="py-8 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h3 className="text-xl font-bold text-[#163A63]">Request Sent!</h3>
          <p className="text-sm text-[#516378]">
            Thank you, <strong>{form.fullName}</strong>. Our Mississauga clinic will confirm your{' '}
            <strong>{form.service}</strong> appointment shortly.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm({
                ...form,
                fullName: '',
                phone: '',
                email: '',
                preferredDate: '',
                hasInsurance: '',
                insuranceProvider: '',
                notes: '',
              });
            }}
            className="text-xs font-bold text-[#CE278F] underline pt-1"
          >
            Request another appointment
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-3.5 py-2 rounded-xl">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#163A63] mb-1.5">Full name</label>
            <input
              type="text"
              required
              placeholder="Your name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full rounded-xl border border-[#DCE5EE] bg-[#F8FAFC] px-4 py-3 text-sm text-[#163A63] placeholder:text-slate-400 focus:bg-white focus:border-[#CE278F] focus:outline-none transition"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-[#163A63] mb-1.5">Phone</label>
              <input
                type="tel"
                required
                placeholder="Your phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-[#DCE5EE] bg-[#F8FAFC] px-4 py-3 text-sm text-[#163A63] placeholder:text-slate-400 focus:bg-white focus:border-[#CE278F] focus:outline-none transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#163A63] mb-1.5">
                Preferred date
              </label>
              <input
                type="date"
                value={form.preferredDate}
                onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                className="w-full rounded-xl border border-[#DCE5EE] bg-[#F8FAFC] px-4 py-3 text-sm text-[#163A63] focus:bg-white focus:border-[#CE278F] focus:outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#163A63] mb-1.5">Email</label>
            <input
              type="email"
              required
              placeholder="you@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-[#DCE5EE] bg-[#F8FAFC] px-4 py-3 text-sm text-[#163A63] placeholder:text-slate-400 focus:bg-white focus:border-[#CE278F] focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#163A63] mb-1.5">Service</label>
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full rounded-xl border border-[#DCE5EE] bg-[#F8FAFC] px-4 py-3 text-sm text-[#163A63] focus:bg-white focus:border-[#CE278F] focus:outline-none transition"
            >
              {serviceOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#163A63] mb-1.5">
              Do you have vision insurance?
            </label>
            <div className="flex flex-wrap items-center gap-4">
              {(['Yes', 'No'] as const).map((opt) => (
                <label
                  key={opt}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#163A63] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={form.hasInsurance === opt}
                    onChange={() =>
                      setForm({
                        ...form,
                        hasInsurance: form.hasInsurance === opt ? '' : opt,
                        insuranceProvider: opt === 'No' ? '' : form.insuranceProvider,
                      })
                    }
                    className="w-4 h-4 rounded border-[#DCE5EE] text-[#CE278F] focus:ring-[#CE278F]"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
            {form.hasInsurance === 'Yes' && (
              <input
                type="text"
                placeholder="Provider (optional, e.g. Sun Life, Manulife)"
                value={form.insuranceProvider}
                onChange={(e) => setForm({ ...form, insuranceProvider: e.target.value })}
                className="mt-2 w-full rounded-xl border border-[#DCE5EE] bg-[#F8FAFC] px-4 py-2 text-sm text-[#163A63] placeholder:text-slate-400 focus:bg-white focus:border-[#CE278F] focus:outline-none transition"
              />
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#163A63] mb-1.5">
              Message (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="Any symptoms, preferred time, or questions..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full rounded-xl border border-[#DCE5EE] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#163A63] placeholder:text-slate-400 focus:bg-white focus:border-[#CE278F] focus:outline-none transition"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#CE278F] hover:bg-[#B01D78] disabled:opacity-60 text-white font-semibold text-sm py-3.5 px-6 rounded-full shadow-md transition mt-1"
          >
            {submitting ? 'Sending request...' : 'Request appointment'}
          </button>
        </form>
      )}
    </div>
  );
}
