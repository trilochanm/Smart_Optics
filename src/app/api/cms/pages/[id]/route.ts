import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/cms/db';
import { isAdminAuthenticated } from '@/lib/cms/auth';
import type { CmsPage } from '@/lib/cms/types';

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const db = readDb();
  const page = db.pages.find((p) => p.id === id || p.slug === id);
  if (!page) return NextResponse.json({ error: 'Page not found' }, { status: 404 });
  return NextResponse.json(page);
}

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  const body = (await request.json()) as Partial<CmsPage>;
  const db = readDb();
  const idx = db.pages.findIndex((p) => p.id === id);
  if (idx === -1) return NextResponse.json({ error: 'Page not found' }, { status: 404 });

  const cleanSlug = body.slug
    ? body.slug
        .toLowerCase()
        .trim()
        .replace(/^\/+|\/+$/g, '')
        .replace(/[^a-z0-9/-]+/g, '-')
    : db.pages[idx].slug;

  if (cleanSlug !== db.pages[idx].slug && db.pages.some((p) => p.slug === cleanSlug)) {
    return NextResponse.json({ error: `Slug "${cleanSlug}" is already in use.` }, { status: 409 });
  }

  db.pages[idx] = {
    ...db.pages[idx],
    ...body,
    id: db.pages[idx].id,
    slug: cleanSlug,
    updatedAt: new Date().toISOString(),
  };

  writeDb(db);
  return NextResponse.json(db.pages[idx]);
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  const db = readDb();
  const prevLen = db.pages.length;
  db.pages = db.pages.filter((p) => p.id !== id);
  if (db.pages.length === prevLen) {
    return NextResponse.json({ error: 'Page not found' }, { status: 404 });
  }
  writeDb(db);
  return NextResponse.json({ deleted: true, id });
}
