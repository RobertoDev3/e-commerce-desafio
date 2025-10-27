import 'server-only';
import { cookies } from 'next/headers';
import { verifySession, signSession } from './jwt';
import type { Session } from '@/types/auth';

const COOKIE_NAME = 'session';

export async function createSessionCookie(session: Session) {
  const token = await signSession(session, '7d');
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function destroySessionCookie() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function getSession(): Promise<Session | null> {
  try {
    const store = await cookies();
    const token = store.get(COOKIE_NAME)?.value;
    if (!token) return null;
    const payload = await verifySession(token);
    return { id: payload.id, name: payload.name, email: payload.email };
  } catch {
    return null;
  }
}
