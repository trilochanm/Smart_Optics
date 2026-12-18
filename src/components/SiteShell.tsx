import React from 'react';
import { readDb } from '@/lib/cms/db';
import Navbar from './Navbar';
import Footer from './Footer';

interface SiteShellProps {
  children: React.ReactNode;
  hideLocationShowcase?: boolean;
}

export default function SiteShell({ children }: SiteShellProps) {
  const db = readDb();
  const { adminPasswordHash: _hidden, ...publicSettings } = db.settings;
  void _hidden;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar menus={db.menus} settings={publicSettings} />
      <main className="flex-1">{children}</main>
      <Footer settings={publicSettings} primaryLocation={db.locations[0]} />
    </div>
  );
}
