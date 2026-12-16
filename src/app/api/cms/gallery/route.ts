import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';
import { generateId, readDb, writeDb } from '@/lib/cms/db';
import { isAdminAuthenticated } from '@/lib/cms/auth';
import type { GalleryItem } from '@/lib/cms/types';

export async function GET() {
  const db = readDb();
  return NextResponse.json({
    count: db.gallery.length,
    data: [...db.gallery].sort((a, b) => a.sortOrder - b.sortOrder),
  });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const contentType = request.headers.get('content-type') || '';
  const db = readDb();

  if (contentType.includes('multipart/form-data')) {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const title = String(formData.get('title') || 'Gallery Photo').trim();
    const caption = String(formData.get('caption') || '').trim();
    const category = String(formData.get('category') || 'Store Interior') as GalleryItem['category'];

    if (!file) {
      return NextResponse.json({ error: 'No image file provided' }, { status: 400 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const ext = path.extname(file.name) || '.jpg';
    const safeName = `upload-${Date.now()}${ext.toLowerCase()}`;
    const targetDir = path.join(process.cwd(), 'public', 'images', 'gallery');
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, safeName), bytes);

    const item: GalleryItem = {
      id: generateId('g'),
      title,
      caption,
      category,
      imageUrl: `/images/gallery/${safeName}`,
      sortOrder: db.gallery.length + 1,
      createdAt: new Date().toISOString(),
    };
    db.gallery.unshift(item);
    writeDb(db);
    return NextResponse.json(item, { status: 201 });
  }

  const body = (await request.json()) as Partial<GalleryItem>;
  const item: GalleryItem = {
    id: generateId('g'),
    title: body.title?.trim() || 'Gallery Photo',
    caption: body.caption?.trim() || '',
    category: body.category || 'Store Interior',
    imageUrl: body.imageUrl?.trim() || '/images/gallery/gallery-01.jpg',
    sortOrder: body.sortOrder ?? db.gallery.length + 1,
    createdAt: new Date().toISOString(),
  };
  db.gallery.unshift(item);
  writeDb(db);
  return NextResponse.json(item, { status: 201 });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await request.json()) as Partial<GalleryItem> & { id: string };
  const db = readDb();
  const idx = db.gallery.findIndex((g) => g.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Gallery item not found' }, { status: 404 });
  db.gallery[idx] = { ...db.gallery[idx], ...body, id: db.gallery[idx].id };
  writeDb(db);
  return NextResponse.json(db.gallery[idx]);
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  const db = readDb();
  db.gallery = db.gallery.filter((g) => g.id !== id);
  writeDb(db);
  return NextResponse.json({ deleted: true, id });
}
