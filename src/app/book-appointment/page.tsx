import React from 'react';
import { ShieldCheck, Clock, Phone } from 'lucide-react';
import { readDb } from '@/lib/cms/db';
import SiteShell from '@/components/SiteShell';
import AppointmentForm from '@/components/AppointmentForm';

export const dynamic = 'force-dynamic';

export default function BookAppointmentPage() {
  const db = readDb();

  return (
    <SiteShell>
      <section className="bg-[#062842] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#36B5E5]">
            Online Scheduling
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Book an Appointment</h1>
          <p className="text-slate-300 mt-3 max-w-2xl mx-auto">
            Schedule your comprehensive eye exam, contact lens fitting, myopia consultation, or
            private frame styling session in Mississauga.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-[#C42382] shrink-0" />
              <div className="text-xs">
                <div className="font-bold text-slate-900">Direct Billing</div>
                <div className="text-slate-500">OHIP &amp; Major Insurers</div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3">
              <Clock className="w-6 h-6 text-[#C42382] shrink-0" />
              <div className="text-xs">
                <div className="font-bold text-slate-900">Open 7 Days</div>
                <div className="text-slate-500">Evening &amp; Weekend Hours</div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3">
              <Phone className="w-6 h-6 text-[#C42382] shrink-0" />
              <div className="text-xs">
                <div className="font-bold text-slate-900">Need Urgent Care?</div>
                <div className="text-slate-500">Call {db.settings.phone}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-7 sm:p-10 border border-slate-200 shadow-md">
            <AppointmentForm locations={db.locations} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
