import { NextResponse } from 'next/server';
import { generateId, readDb, writeDb } from '@/lib/cms/db';
import { isAdminAuthenticated } from '@/lib/cms/auth';
import type { BlogPost } from '@/lib/cms/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');
  const status = searchParams.get('status');
  const db = readDb();

  if (slug) {
    const post = db.blogPosts.find((p) => p.slug === slug);
    if (!post) return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    return NextResponse.json(post);
  }

  let posts = db.blogPosts;
  if (status) posts = posts.filter((p) => p.status === status);
  return NextResponse.json({ count: posts.length, data: posts });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await request.json()) as Partial<BlogPost>;
  const db = readDb();
  const slug = (body.slug || body.title || 'new-post')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-');

  const post: BlogPost = {
    id: generateId('post'),
    slug,
    title: body.title?.trim() || 'Untitled Article',
    excerpt: body.excerpt?.trim() || '',
    htmlContent: body.htmlContent || '<p>Write your article content here...</p>',
    coverImage: body.coverImage?.trim() || '/images/site/eye-clinic.jpg',
    author: body.author?.trim() || 'Smart Opticals Team',
    category: body.category?.trim() || 'Eye Health',
    ...(body.metaTitle ? { metaTitle: body.metaTitle.trim() } : {}),
    ...(body.metaDescription ? { metaDescription: body.metaDescription.trim() } : {}),
    ...(body.seo ? { seo: body.seo } : {}),
    status: body.status || 'published',
    publishedAt: body.publishedAt || new Date().toISOString().slice(0, 10),
    updatedAt: new Date().toISOString(),
  };

  db.blogPosts.unshift(post);
  writeDb(db);
  return NextResponse.json(post, { status: 201 });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await request.json()) as Partial<BlogPost> & { id: string };
  const db = readDb();
  const idx = db.blogPosts.findIndex((p) => p.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Post not found' }, { status: 404 });
  db.blogPosts[idx] = {
    ...db.blogPosts[idx],
    ...body,
    id: db.blogPosts[idx].id,
    updatedAt: new Date().toISOString(),
  };
  writeDb(db);
  return NextResponse.json(db.blogPosts[idx]);
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  const db = readDb();
  db.blogPosts = db.blogPosts.filter((p) => p.id !== id);
  writeDb(db);
  return NextResponse.json({ deleted: true, id });
}
