import { NextResponse } from 'next/server';
import { generateId, readDb, writeDb } from '@/lib/cms/db';
import { isAdminAuthenticated } from '@/lib/cms/auth';
import type { ContactInquiry } from '@/lib/cms/types';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const db = readDb();
  return NextResponse.json({ count: db.inquiries.length, data: db.inquiries });
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<ContactInquiry>;
  if (!body.name || !body.email || !body.message) {
    return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
  }
  const db = readDb();
  const inquiry: ContactInquiry = {
    id: generateId('inq'),
    name: body.name.trim(),
    email: body.email.trim(),
    phone: body.phone?.trim() || '',
    subject: body.subject?.trim() || 'General Inquiry',
    message: body.message.trim(),
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  db.inquiries.unshift(inquiry);
  writeDb(db);
  return NextResponse.json(inquiry, { status: 201 });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await request.json()) as Partial<ContactInquiry> & { id: string };
  const db = readDb();
  const idx = db.inquiries.findIndex((i) => i.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
  db.inquiries[idx] = { ...db.inquiries[idx], ...body, id: db.inquiries[idx].id };
  writeDb(db);
  return NextResponse.json(db.inquiries[idx]);
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  const db = readDb();
  db.inquiries = db.inquiries.filter((i) => i.id !== id);
  writeDb(db);
  return NextResponse.json({ deleted: true, id });
}
