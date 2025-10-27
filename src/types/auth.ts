export type UserRecord = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
};

export type Session = { id: string; name: string; email: string };
