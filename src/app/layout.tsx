import type { Metadata } from 'next';
import { unstable_noStore as noStore } from 'next/cache';
import { readDb } from '@/lib/cms/db';
import { renderHeadScripts } from '@/lib/cms/headScripts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Smart Opticals | Eye Exams & Designer Eyewear in Mississauga',
  description:
    'Comprehensive eye exams, myopia control, dry eye therapy, and 35+ luxury designer eyewear brands in Mississauga with direct insurance billing.',
  icons: {
    icon: '/images/site/logo.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  noStore();
  const db = readDb();
  const headScripts = renderHeadScripts(db.settings.seoHeadScripts);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>{headScripts}</head>
      <body className="font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
