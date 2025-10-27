import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { createSessionCookie } from '@/lib/session';
import { z } from 'zod';
import crypto from 'node:crypto';
import { hashPassword } from '@/lib/password';

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  password: z.string().min(4),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = signupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0].message },
        { status: 400 },
      );
    }
    const { name, email, password } = parsed.data;

    if (db.usersByEmail.has(email.toLowerCase())) {
      return NextResponse.json(
        { ok: false, error: 'E-mail já cadastrado.' },
        { status: 409 },
      );
    }

    const passwordHash = await hashPassword(password);
    const user = { id: crypto.randomUUID(), name, email, passwordHash };
    db.usersByEmail.set(email.toLowerCase(), user);

    await createSessionCookie({
      id: user.id,
      name: user.name,
      email: user.email,
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: 'Erro inesperado.' },
      { status: 500 },
    );
  }
}
