import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/cms/db';
import { hashPassword } from '@/lib/cms/seed';
import { isAdminAuthenticated } from '@/lib/cms/auth';
import type { SiteSettings } from '@/lib/cms/types';

export async function GET() {
  const db = readDb();
  const { adminPasswordHash: _hidden, ...publicSettings } = db.settings;
  return NextResponse.json(publicSettings);
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await request.json()) as Partial<SiteSettings> & { newPassword?: string };
  const db = readDb();

  const { newPassword, adminPasswordHash: _ignored, ...rest } = body;
  db.settings = {
    ...db.settings,
    ...rest,
  };

  if (newPassword && newPassword.trim().length >= 6) {
    db.settings.adminPasswordHash = hashPassword(newPassword.trim());
  }

  writeDb(db);
  const { adminPasswordHash: _hidden, ...publicSettings } = db.settings;
  return NextResponse.json(publicSettings);
}
