import { Scrypt } from 'oslo/password';

const scrypt = new Scrypt({ dkLen: 32 });

export async function hashPassword(plain: string) {
  return scrypt.hash(plain);
}
export async function verifyPassword(hash: string, plain: string) {
  return scrypt.verify(hash, plain);
}
