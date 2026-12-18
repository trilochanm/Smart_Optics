import type { Metadata } from 'next';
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
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
