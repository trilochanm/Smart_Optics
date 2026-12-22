'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { LocationItem, SiteSettings } from '@/lib/cms/types';
import type { ResolvedHomeContent } from '@/lib/cms/homeDefaults';

const SERVICES = [
  'Adult & Senior Eye Exams',
  "Children's Eye Exams",
  'Diabetic Eye Exams',
  'Dry Eye Therapy',
  'Contact Lens Exams & Fittings',
  'Eye Disease Diagnosis & Management',
  'Emergency Eye Care',
  'Myopia Control',
  'Frames & Lenses Styling',
  'Prescription Sunglasses',
];

interface HomeContactSectionProps {
  settings: Omit<SiteSettings, 'adminPasswordHash'>;
  primaryLocation?: LocationItem;
  content?: ResolvedHomeContent;
}

export default function HomeContactSection({
  settings,
  primaryLocation,
  content,
}: HomeContactSectionProps) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    preferredDate: '',
    service: SERVICES[0],
    hasInsurance: '' as '' | 'Yes' | 'No',
    insuranceProvider: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const clinicAddress = primaryLocation?.address || settings.address;
  const clinicPhone = primaryLocation?.phone || settings.phone;
  const clinicEmail = settings.email;
  const weekdayHours = primaryLocation?.weekdayHours || 'Mon–Fri 12:00–7:00';
  const weekendHours = primaryLocation?.weekendHours || 'Sat–Sun 10:00–5:00';
  const SMART_OPTICALS_MAP_EMBED =
    'https://www.google.com/maps?q=Smart+Opticals,+43.5830807,-79.7289056&ll=43.5830807,-79.7289056&z=17&output=embed';
  const mapEmbedUrl = primaryLocation?.mapEmbedUrl || SMART_OPTICALS_MAP_EMBED;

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
          location: primaryLocation?.name || settings.siteName,
        }),
      });
      if (!res.ok) throw new Error('Failed');
      setSubmitted(true);
    } catch {
      setError(`Could not send request. Please call us directly at ${clinicPhone}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top 2-Column Split: Come See Us + Book Appointment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Soft Sky-Blue Contact Card */}
          <div className="lg:col-span-5 bg-[#EBF4FC] rounded-[24px] sm:rounded-[28px] p-5 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#1D6DA8]">
                  {content?.contactEyebrow || 'Contact Us'}
                </span>
                <h2 className="text-3xl font-extrabold text-[#163A63] mt-1">
                  {content?.contactHeading || 'Come see us'}
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#163A63]">Address</div>
                    <p className="text-sm text-[#516378] leading-snug mt-0.5">{clinicAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#163A63]">Phone</div>
                    <a
                      href={`tel:${clinicPhone.replace(/[^0-9]/g, '')}`}
                      className="text-sm text-[#516378] hover:text-[#CE278F] transition mt-0.5 inline-block"
                    >
                      {clinicPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#163A63]">Email</div>
                    <a
                      href={`mailto:${clinicEmail}`}
                      className="text-sm text-[#516378] hover:text-[#CE278F] transition mt-0.5 inline-block"
                    >
                      {clinicEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FCE7F5] text-[#CE278F] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#163A63]">Hours</div>
                    <p className="text-sm text-[#516378] mt-0.5">
                      {weekdayHours} &middot; {weekendHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pink-Bordered Eye Emergency Callout */}
            <div className="bg-white rounded-2xl border border-[#F3B8DC] p-4 text-xs sm:text-[13px] text-[#516378] leading-relaxed">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#CE278F] mr-1">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                {content?.contactEmergencyTitle || 'Eye emergency?'}
              </span>
              {content?.contactEmergencyBody ||
                'Sudden vision loss, flashes or an eye injury — call us right away or go to the nearest emergency department.'}
            </div>
          </div>

          {/* Right White Book Appointment Form Card */}
          <div className="lg:col-span-7 bg-white rounded-[24px] sm:rounded-[28px] border border-[#DCE5EE] p-5 sm:p-9 shadow-2xs flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A63]">
              {content?.contactFormHeading || 'Book Appointment'}
            </h2>
            <p className="text-sm text-[#516378] mt-1">
              {content?.contactFormSubtitle || 'Send a request and our team will confirm your time.'}
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-bold text-[#163A63]">Appointment Request Sent!</h3>
                <p className="text-sm text-[#516378] max-w-md mx-auto">
                  Thank you, <strong>{form.fullName}</strong>. Our Mississauga team will confirm
                  your <strong>{form.service}</strong> visit shortly.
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
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-2.5 rounded-xl">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#163A63] mb-1.5">
                      Full name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full rounded-xl border border-[#DCE5EE] bg-[#F8FAFC] px-4 py-3 text-sm text-[#163A63] placeholder:text-slate-400 focus:bg-white focus:border-[#CE278F] focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#163A63] mb-1.5">Phone</label>
                    <input
                      type="tel"
                      required
                      placeholder="Your phone number"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-xl border border-[#DCE5EE] bg-[#F8FAFC] px-4 py-3 text-sm text-[#163A63] placeholder:text-slate-400 focus:bg-white focus:border-[#CE278F] focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  <label className="block text-xs font-bold text-[#163A63] mb-1.5">Service</label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-xl border border-[#DCE5EE] bg-[#F8FAFC] px-4 py-3 text-sm text-[#163A63] focus:bg-white focus:border-[#CE278F] focus:outline-none transition"
                  >
                    {SERVICES.map((s) => (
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
                      placeholder="Insurance provider (optional, e.g. Sun Life, Manulife)"
                      value={form.insuranceProvider}
                      onChange={(e) => setForm({ ...form, insuranceProvider: e.target.value })}
                      className="mt-2.5 w-full rounded-xl border border-[#DCE5EE] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#163A63] placeholder:text-slate-400 focus:bg-white focus:border-[#CE278F] focus:outline-none transition"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#163A63] mb-1.5">
                    Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any questions, symptoms, preferred time, or insurance details..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full rounded-xl border border-[#DCE5EE] bg-[#F8FAFC] px-4 py-3 text-sm text-[#163A63] placeholder:text-slate-400 focus:bg-white focus:border-[#CE278F] focus:outline-none transition"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto bg-[#CE278F] hover:bg-[#B01D78] disabled:opacity-60 text-white font-semibold text-sm px-8 py-3.5 rounded-full shadow-md transition"
                  >
                    {submitting ? 'Sending request...' : 'Request appointment'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Location Map Banner (Clean Unobstructed Smart Opticals Google Map Embed) */}
        <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden border border-[#DCE8F4] bg-[#EEF5FB] h-[280px] sm:h-[380px] lg:h-[420px]">
          <iframe
            title={`${settings.siteName} Google Map Location`}
            src={mapEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
