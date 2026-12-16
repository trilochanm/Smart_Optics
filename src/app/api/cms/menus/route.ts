import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/cms/db';
import { isAdminAuthenticated } from '@/lib/cms/auth';
import type { MenuItem } from '@/lib/cms/types';

export async function GET() {
  const db = readDb();
  return NextResponse.json({
    count: db.menus.length,
    data: [...db.menus].sort((a, b) => a.sortOrder - b.sortOrder),
  });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await request.json()) as { menus?: MenuItem[] };
  if (!Array.isArray(body.menus)) {
    return NextResponse.json({ error: 'Expected menus array' }, { status: 400 });
  }
  const db = readDb();
  db.menus = body.menus.map((m, idx) => ({ ...m, sortOrder: m.sortOrder ?? idx + 1 }));
  writeDb(db);
  return NextResponse.json({ count: db.menus.length, data: db.menus });
}
