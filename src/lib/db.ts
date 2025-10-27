import type { UserRecord } from '@/types/auth';

type DBSchema = { usersByEmail: Map<string, UserRecord> };

const global = globalThis as unknown as { __DB?: DBSchema };

if (!global.__DB) {
  global.__DB = { usersByEmail: new Map() };
}
export const db = global.__DB;
