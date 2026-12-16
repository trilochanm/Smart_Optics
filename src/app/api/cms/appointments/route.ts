import { NextResponse } from 'next/server';
import { generateId, readDb, writeDb } from '@/lib/cms/db';
import { isAdminAuthenticated } from '@/lib/cms/auth';
import type { AppointmentItem } from '@/lib/cms/types';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const db = readDb();
  return NextResponse.json({ count: db.appointments.length, data: db.appointments });
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<AppointmentItem>;
  if (!body.fullName || !body.phone) {
    return NextResponse.json({ error: 'Full name and phone are required' }, { status: 400 });
  }
  const db = readDb();
  const item: AppointmentItem = {
    id: generateId('apt'),
    fullName: body.fullName.trim(),
    email: body.email?.trim() || '',
    phone: body.phone.trim(),
    location: body.location?.trim() || db.locations[0]?.name || 'Smart Opticals Britannia Road West',
    service: body.service?.trim() || 'Adult & Senior Eye Exams',
    preferredDate: body.preferredDate || '',
    preferredTime: body.preferredTime || '',
    insuranceProvider: body.insuranceProvider?.trim() || '',
    notes: body.notes?.trim() || '',
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  db.appointments.unshift(item);
  writeDb(db);
  return NextResponse.json(item, { status: 201 });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = (await request.json()) as Partial<AppointmentItem> & { id: string };
  const db = readDb();
  const idx = db.appointments.findIndex((a) => a.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
  db.appointments[idx] = { ...db.appointments[idx], ...body, id: db.appointments[idx].id };
  writeDb(db);
  return NextResponse.json(db.appointments[idx]);
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  const db = readDb();
  db.appointments = db.appointments.filter((a) => a.id !== id);
  writeDb(db);
  return NextResponse.json({ deleted: true, id });
}
