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
      <section className="relative bg-[#F4F9FD] py-16 border-b border-[#DCEEFB] overflow-hidden">
        <div className="pointer-events-none absolute -top-20 right-16 w-72 h-72 rounded-full bg-[#DCEEFB]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-white border border-[#F5C2E2] text-[#CE278F] text-xs font-semibold px-4 py-1.5 rounded-full">
            We&apos;re Here to Help
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#163A63] mt-3">
            Contact Smart Opticals
          </h1>
          <p className="text-[#516378] mt-3 max-w-2xl mx-auto">
            Have a question about eye exams, designer frames, or direct insurance billing? Reach out
            to our Mississauga team today.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#F4F9FD] rounded-3xl p-7 border border-[#DCEEFB] space-y-5">
                <h2 className="text-2xl font-bold text-[#163A63]">Clinic Information</h2>
                <div className="space-y-4 text-sm text-[#516378]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#CE278F] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#163A63]">Address</div>
                      <div>{loc?.address || db.settings.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#CE278F] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#163A63]">Phone</div>
                      <a href={`tel:${db.settings.phone.replace(/[^0-9]/g, '')}`} className="underline">
                        {db.settings.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#CE278F] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#163A63]">Email</div>
                      <a href={`mailto:${db.settings.email}`} className="underline">
                        {db.settings.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#CE278F] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#163A63]">Store Hours</div>
                      <div>{loc?.weekdayHours || 'Mon to Fri - 12:00 pm to 7:00 pm'}</div>
                      <div>{loc?.weekendHours || 'Sat to Sun - 10:00 am to 5:00 pm'}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-7 sm:p-9 border border-[#DCEEFB] shadow-[0_18px_40px_-15px_rgba(22,58,99,0.1)]">
                <h2 className="text-2xl font-bold text-[#163A63] mb-2">Send Us a Message</h2>
                <p className="text-sm text-[#516378] mb-6">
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
