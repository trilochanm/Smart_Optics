import { NextResponse } from 'next/server';
import { generateId, readDb, writeDb } from '@/lib/cms/db';
import { isAdminAuthenticated } from '@/lib/cms/auth';
import type { LocationItem } from '@/lib/cms/types';

export async function GET() {
  const db = readDb();
  return NextResponse.json({
    count: db.locations.length,
    data: [...db.locations].sort((a, b) => a.sortOrder - b.sortOrder),
  });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await request.json()) as Partial<LocationItem>;
  const db = readDb();
  const addr = body.address?.trim() || 'Mississauga, ON';
  const loc: LocationItem = {
    id: generateId('loc'),
    name: body.name?.trim() || 'Smart Opticals Location',
    phone: body.phone?.trim() || '905-821-2444',
    fax: body.fax?.trim() || '',
    email: body.email?.trim() || 'info@smartopticals.ca',
    address: addr,
    weekdayHours: body.weekdayHours?.trim() || 'Mon to Fri - 12:00 pm to 7:00 pm',
    weekendHours: body.weekendHours?.trim() || 'Sat to Sun - 10:00 am to 5:00 pm',
    mapEmbedUrl:
      body.mapEmbedUrl?.trim() ||
      `https://maps.google.com/maps?q=${encodeURIComponent(addr)}&t=&z=14&ie=UTF8&iwloc=&output=embed`,
    mapLinkUrl:
      body.mapLinkUrl?.trim() || `https://maps.google.com/?q=${encodeURIComponent(addr)}`,
    rating: body.rating?.trim() || '5.0',
    reviewCount: body.reviewCount?.trim() || '100+',
    ctaLabel: body.ctaLabel?.trim() || 'Book an Appointment',
    ctaHref: body.ctaHref?.trim() || '/book-appointment',
    sortOrder: body.sortOrder ?? db.locations.length + 1,
  };
  db.locations.push(loc);
  writeDb(db);
  return NextResponse.json(loc, { status: 201 });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await request.json()) as Partial<LocationItem> & { id: string };
  const db = readDb();
  const idx = db.locations.findIndex((l) => l.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Location not found' }, { status: 404 });
  db.locations[idx] = { ...db.locations[idx], ...body, id: db.locations[idx].id };
  writeDb(db);
  return NextResponse.json(db.locations[idx]);
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  const db = readDb();
  db.locations = db.locations.filter((l) => l.id !== id);
  writeDb(db);
  return NextResponse.json({ deleted: true, id });
}
