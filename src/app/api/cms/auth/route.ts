import { NextResponse } from 'next/server';
import { readDb } from '@/lib/cms/db';
import { hashPassword } from '@/lib/cms/seed';
import { COOKIE_NAME, createSessionToken, isAdminAuthenticated } from '@/lib/cms/auth';

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(request: Request) {
  try {
    const { email, password } = (await request.json()) as { email?: string; password?: string };
    const db = readDb();
    const expectedEmail = db.settings.adminEmail.toLowerCase();
    const incomingEmail = (email || '').trim().toLowerCase();
    const incomingHash = hashPassword(password || '');

    if (incomingEmail !== expectedEmail || incomingHash !== db.settings.adminPasswordHash) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const token = createSessionToken(expectedEmail);
    const res = NextResponse.json({ authenticated: true, email: expectedEmail });
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(COOKIE_NAME, '', { httpOnly: true, path: '/', maxAge: 0 });
  return res;
}
