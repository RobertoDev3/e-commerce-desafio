import 'server-only';
import { SignJWT, jwtVerify } from 'jose';
const alg = 'HS256';

function getKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error('AUTH_SECRET não configurado');
  return new TextEncoder().encode(secret);
}

export async function signSession(
  payload: Record<string, unknown>,
  expiresIn = '7d',
) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(getKey());
}

export async function verifySession(token: string) {
  const { payload } = await jwtVerify(token, getKey());
  return payload as any;
}
