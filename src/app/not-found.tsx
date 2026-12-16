import React from 'react';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';

export default function NotFound() {
  return (
    <SiteShell>
      <section className="py-24 bg-slate-50 text-center px-4">
        <div className="max-w-lg mx-auto space-y-5">
          <div className="text-6xl font-extrabold text-[#C42382]">404</div>
          <h1 className="text-3xl font-extrabold text-[#005A8D]">Page Not Found</h1>
          <p className="text-slate-600 text-sm sm:text-base">
            The page you are looking for may have been moved or removed. Return to the Smart
            Opticals home page or book an appointment directly.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="bg-[#005A8D] hover:bg-[#062842] text-white font-bold px-6 py-3 rounded-full text-sm transition"
            >
              Go to Home
            </Link>
            <Link
              href="/book-appointment"
              className="bg-[#C42382] hover:bg-[#9E1968] text-white font-bold px-6 py-3 rounded-full text-sm transition"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
