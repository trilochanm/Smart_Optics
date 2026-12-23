import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';
import { generateId, readDb, writeDb } from '@/lib/cms/db';
import { isAdminAuthenticated } from '@/lib/cms/auth';
import type { GalleryItem } from '@/lib/cms/types';

const VIDEO_EXTS = new Set(['.mp4', '.webm', '.mov', '.m4v', '.ogg']);

function detectMediaType(urlOrName: string, mime?: string): 'image' | 'video' {
  if (mime?.startsWith('video/')) return 'video';
  const clean = urlOrName.split('?')[0].toLowerCase();
  const ext = path.extname(clean);
  return VIDEO_EXTS.has(ext) ? 'video' : 'image';
}

function scanPublicMedia(): { url: string; name: string; folder: string; mediaType: 'image' | 'video' }[] {
  const results: { url: string; name: string; folder: string; mediaType: 'image' | 'video' }[] = [];
  const roots = [
    path.join(process.cwd(), 'public', 'images'),
    path.join(process.cwd(), 'public', 'media'),
  ];

  function walk(dir: string, urlPrefix: string, folderLabel: string) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full, `${urlPrefix}/${entry.name}`, entry.name);
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        if (['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.mp4', '.webm', '.mov', '.m4v'].includes(ext)) {
          results.push({
            url: `${urlPrefix}/${entry.name}`,
            name: entry.name,
            folder: folderLabel,
            mediaType: VIDEO_EXTS.has(ext) ? 'video' : 'image',
          });
        }
      }
    }
  }

  walk(roots[0], '/images', 'images');
  walk(roots[1], '/media', 'media');
  return results;
}

export async function GET(request: Request) {
  const db = readDb();
  const { searchParams } = new URL(request.url);
  const includeServer = searchParams.get('includeServer') === '1';

  return NextResponse.json({
    count: db.gallery.length,
    data: [...db.gallery].sort((a, b) => a.sortOrder - b.sortOrder),
    ...(includeServer ? { serverFiles: scanPublicMedia() } : {}),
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
    const title = String(formData.get('title') || 'Media Asset').trim();
    const caption = String(formData.get('caption') || '').trim();
    const altText = String(formData.get('altText') || title).trim();
    const category = String(formData.get('category') || 'Store Interior') as GalleryItem['category'];

    if (!file) {
      return NextResponse.json({ error: 'No media file provided' }, { status: 400 });
    }

    const mediaType = detectMediaType(file.name, file.type);
    const bytes = Buffer.from(await file.arrayBuffer());
    const ext = path.extname(file.name) || (mediaType === 'video' ? '.mp4' : '.jpg');
    const safeName = `upload-${Date.now()}${ext.toLowerCase()}`;
    const subDir = mediaType === 'video' ? path.join('public', 'media') : path.join('public', 'images', 'gallery');
    const targetDir = path.join(process.cwd(), subDir);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, safeName), bytes);

    const publicUrl = mediaType === 'video' ? `/media/${safeName}` : `/images/gallery/${safeName}`;

    const item: GalleryItem = {
      id: generateId('g'),
      title,
      caption,
      altText,
      mediaType,
      category,
      imageUrl: publicUrl,
      sortOrder: db.gallery.length + 1,
      createdAt: new Date().toISOString(),
    };
    db.gallery.unshift(item);
    writeDb(db);
    return NextResponse.json(item, { status: 201 });
  }

  const body = (await request.json()) as Partial<GalleryItem>;
  const imageUrl = body.imageUrl?.trim() || '/images/gallery/gallery-01.jpg';
  const mediaType = body.mediaType || detectMediaType(imageUrl);
  const item: GalleryItem = {
    id: generateId('g'),
    title: body.title?.trim() || (mediaType === 'video' ? 'Gallery Video' : 'Gallery Photo'),
    caption: body.caption?.trim() || '',
    altText: body.altText?.trim() || body.title?.trim() || '',
    mediaType,
    category: body.category || 'Store Interior',
    imageUrl,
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
