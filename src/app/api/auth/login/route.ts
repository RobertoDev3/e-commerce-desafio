import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyPassword } from '@/lib/password';
import { createSessionCookie } from '@/lib/session';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(4),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0].message },
        { status: 400 },
      );
    }

    const { email, password } = parsed.data;
    const user = db.usersByEmail.get(email.toLowerCase());
    if (!user) {
      return NextResponse.json(
        { ok: false, error: 'Usuário não encontrado.' },
        { status: 404 },
      );
    }

    const ok = await verifyPassword(user.passwordHash, password);
    if (!ok) {
      return NextResponse.json(
        { ok: false, error: 'Senha incorreta.' },
        { status: 401 },
      );
    }

    await createSessionCookie({
      id: user.id,
      name: user.name,
      email: user.email,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Erro inesperado.' },
      { status: 500 },
    );
  }
}
