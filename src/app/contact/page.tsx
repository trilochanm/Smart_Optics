import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { readDb } from '@/lib/cms/db';
import SiteShell from '@/components/SiteShell';
import ContactForm from '@/components/ContactForm';

export const dynamic = 'force-dynamic';

export default function ContactPage() {
  const db = readDb();
  const loc = db.locations[0];

  return (
    <SiteShell>
      <section className="bg-[#062842] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#36B5E5]">
            We&apos;re Here to Help
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Contact Smart Opticals</h1>
          <p className="text-slate-300 mt-3 max-w-2xl mx-auto">
            Have a question about eye exams, designer frames, or direct insurance billing? Reach out
            to our Mississauga team today.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm space-y-5">
                <h2 className="text-2xl font-extrabold text-[#005A8D]">Clinic Information</h2>
                <div className="space-y-4 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#C42382] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900">Address</div>
                      <div>{loc?.address || db.settings.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#C42382] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900">Phone</div>
                      <a href={`tel:${db.settings.phone.replace(/[^0-9]/g, '')}`} className="underline">
                        {db.settings.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#C42382] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900">Email</div>
                      <a href={`mailto:${db.settings.email}`} className="underline">
                        {db.settings.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#C42382] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900">Store Hours</div>
                      <div>{loc?.weekdayHours || 'Mon to Fri - 12:00 pm to 7:00 pm'}</div>
                      <div>{loc?.weekendHours || 'Sat to Sun - 10:00 am to 5:00 pm'}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-7 sm:p-9 border border-slate-200 shadow-sm">
                <h2 className="text-2xl font-extrabold text-[#005A8D] mb-2">Send Us a Message</h2>
                <p className="text-sm text-slate-600 mb-6">
                  Fill out the form below and our team will respond promptly.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
