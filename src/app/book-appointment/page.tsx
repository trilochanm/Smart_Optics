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
      <section className="relative bg-[#F4F9FD] py-16 border-b border-[#DCEEFB] overflow-hidden">
        <div className="pointer-events-none absolute -top-20 right-16 w-72 h-72 rounded-full bg-[#DCEEFB]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-white border border-[#F5C2E2] text-[#CE278F] text-xs font-semibold px-4 py-1.5 rounded-full">
            Online Scheduling
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#163A63] mt-3">
            Book an Appointment
          </h1>
          <p className="text-[#516378] mt-3 max-w-2xl mx-auto">
            Schedule your comprehensive eye exam, contact lens fitting, myopia consultation, or
            private frame styling session in Mississauga.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-[#F4F9FD] p-4 rounded-2xl border border-[#DCEEFB] flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-[#CE278F] shrink-0" />
              <div className="text-xs">
                <div className="font-bold text-[#163A63]">Direct Billing</div>
                <div className="text-[#516378]">OHIP &amp; Major Insurers</div>
              </div>
            </div>
            <div className="bg-[#F4F9FD] p-4 rounded-2xl border border-[#DCEEFB] flex items-center gap-3">
              <Clock className="w-6 h-6 text-[#CE278F] shrink-0" />
              <div className="text-xs">
                <div className="font-bold text-[#163A63]">Open 7 Days</div>
                <div className="text-[#516378]">Evening &amp; Weekend Hours</div>
              </div>
            </div>
            <div className="bg-[#F4F9FD] p-4 rounded-2xl border border-[#DCEEFB] flex items-center gap-3">
              <Phone className="w-6 h-6 text-[#CE278F] shrink-0" />
              <div className="text-xs">
                <div className="font-bold text-[#163A63]">Need Urgent Care?</div>
                <div className="text-[#516378]">Call {db.settings.phone}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-[#DCEEFB] shadow-[0_20px_50px_-15px_rgba(22,58,99,0.12)]">
            <AppointmentForm locations={db.locations} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
