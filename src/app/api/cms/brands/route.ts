import { NextResponse } from 'next/server';
import { generateId, readDb, writeDb } from '@/lib/cms/db';
import { isAdminAuthenticated } from '@/lib/cms/auth';
import type { BrandItem } from '@/lib/cms/types';

export async function GET() {
  const db = readDb();
  return NextResponse.json({
    count: db.brands.length,
    data: [...db.brands].sort((a, b) => a.sortOrder - b.sortOrder),
  });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await request.json()) as Partial<BrandItem>;
  const db = readDb();
  const brand: BrandItem = {
    id: generateId('b'),
    name: body.name?.trim() || 'New Brand',
    category: body.category || 'Luxury & Designer',
    tagline: body.tagline?.trim() || 'Designer eyewear collection',
    featured: Boolean(body.featured),
    sortOrder: body.sortOrder ?? db.brands.length + 1,
  };
  db.brands.push(brand);
  writeDb(db);
  return NextResponse.json(brand, { status: 201 });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await request.json()) as Partial<BrandItem> & { id: string };
  const db = readDb();
  const idx = db.brands.findIndex((b) => b.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Brand not found' }, { status: 404 });
  db.brands[idx] = { ...db.brands[idx], ...body, id: db.brands[idx].id };
  writeDb(db);
  return NextResponse.json(db.brands[idx]);
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  const db = readDb();
  db.brands = db.brands.filter((b) => b.id !== id);
  writeDb(db);
  return NextResponse.json({ deleted: true, id });
}
