import { NextResponse } from 'next/server';
import { generateId, readDb, writeDb } from '@/lib/cms/db';
import { isAdminAuthenticated } from '@/lib/cms/auth';
import type { CmsPage } from '@/lib/cms/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const category = searchParams.get('category');
  const slug = searchParams.get('slug');

  const db = readDb();
  let pages = db.pages;

  if (slug) {
    const clean = slug.replace(/^\/+|\/+$/g, '');
    const found = pages.find((p) => p.slug === clean);
    if (!found) return NextResponse.json({ error: 'Page not found' }, { status: 404 });
    return NextResponse.json(found);
  }

  if (status) pages = pages.filter((p) => p.status === status);
  if (category) pages = pages.filter((p) => p.category === category);

  return NextResponse.json({
    count: pages.length,
    data: [...pages].sort((a, b) => a.sortOrder - b.sortOrder),
  });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<CmsPage>;
    const db = readDb();

    const cleanSlug = (body.slug || body.title || 'new-page')
      .toLowerCase()
      .trim()
      .replace(/^\/+|\/+$/g, '')
      .replace(/[^a-z0-9/-]+/g, '-')
      .replace(/-+/g, '-');

    if (db.pages.some((p) => p.slug === cleanSlug)) {
      return NextResponse.json({ error: `A page with slug "${cleanSlug}" already exists.` }, { status: 409 });
    }

    const now = new Date().toISOString();
    const newPage: CmsPage = {
      id: generateId('pg'),
      slug: cleanSlug,
      title: body.title?.trim() || 'Untitled Page',
      subtitle: body.subtitle?.trim() || '',
      category: body.category || 'custom',
      heroImage: body.heroImage?.trim() || '/images/site/eye-clinic.jpg',
      htmlContent: body.htmlContent || '<p>Start writing your page content here.</p>',
      metaTitle: body.metaTitle?.trim() || `${body.title?.trim() || 'Page'} | Smart Opticals`,
      metaDescription: body.metaDescription?.trim() || body.subtitle?.trim() || '',
      status: body.status || 'published',
      sortOrder: body.sortOrder ?? db.pages.length + 1,
      ...(body.seo ? { seo: body.seo } : {}),
      ...(body.sections ? { sections: body.sections } : {}),
      createdAt: now,
      updatedAt: now,
    };

    db.pages.push(newPage);
    writeDb(db);

    return NextResponse.json(newPage, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}
