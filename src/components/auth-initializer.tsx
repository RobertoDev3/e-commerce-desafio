'use client';
import { useEffect } from 'react';
import { useAuth } from '@/store/auth';

export function AuthInitializer() {
  const { loadSession } = useAuth();

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  return null;
}
