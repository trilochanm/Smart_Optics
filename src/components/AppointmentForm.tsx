'use client';

import React, { useState } from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';
import type { LocationItem } from '@/lib/cms/types';

const SERVICES = [
  'Adult & Senior Eye Exams',
  "Children's Eye Exams",
  'Diabetic Eye Exams',
  'Dry Eye Therapy',
  'Contact Lens Exams & Fittings',
  'Eye Disease Diagnosis & Management',
  'Emergency Eye Care',
  'Myopia Control',
  'Frames & Lenses Styling Consultation',
  'Prescription Sunglasses Consultation',
];

export default function AppointmentForm({ locations }: { locations: LocationItem[] }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: locations[0]?.name || 'Smart Opticals Britannia Road West',
    service: SERVICES[0],
    preferredDate: '',
    preferredTime: '12:30 PM',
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
              : form.insuranceProvider,
        }),
      });
      if (!res.ok) throw new Error('Failed');
      setSubmitted(true);
    } catch {
      setError('Unable to book right now. Please call (905) 821-2444.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
        <h3 className="text-2xl font-bold text-emerald-900">Appointment Request Confirmed!</h3>
        <p className="text-sm text-emerald-800 max-w-md mx-auto">
          Thank you, <strong>{form.fullName}</strong>! We have received your request for{' '}
          <strong>{form.service}</strong>. Our clinic coordinator will confirm your time shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-2 inline-block text-sm font-bold text-emerald-700 underline"
        >
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Patient Full Name *
          </label>
          <input
            required
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Full name"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Phone Number *
          </label>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="(905) 000-0000"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Clinic Location
          </label>
          <select
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.name}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Service *
          </label>
          <select
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
          >
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Preferred Date
          </label>
          <input
            type="date"
            value={form.preferredDate}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Preferred Time
          </label>
          <select
            value={form.preferredTime}
            onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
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

      <div className="space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
          Do You Have Vision Insurance?
        </label>
        <div className="flex flex-wrap items-center gap-5">
          {(['Yes', 'No'] as const).map((opt) => (
            <label
              key={opt}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#163A63] cursor-pointer"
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
                className="w-4 h-4 rounded border-slate-300 text-[#CE278F] focus:ring-[#CE278F]"
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
        {form.hasInsurance === 'Yes' && (
          <input
            type="text"
            value={form.insuranceProvider}
            onChange={(e) => setForm({ ...form, insuranceProvider: e.target.value })}
            placeholder="Insurance Provider (Optional — e.g., Sun Life, Manulife, Canada Life, OHIP)"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
          />
        )}
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
          Message / Additional Notes (Optional)
        </label>
        <textarea
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Any symptoms, frame preferences, or family members joining..."
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 bg-[#CE278F] hover:bg-[#B01D78] disabled:opacity-60 text-white font-semibold text-base py-4 rounded-full shadow-lg transition"
      >
        <Calendar className="w-5 h-5" />
        <span>{submitting ? 'Submitting Request...' : 'Request Appointment'}</span>
      </button>
    </form>
  );
}
