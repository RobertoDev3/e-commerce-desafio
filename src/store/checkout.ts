'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Status = 'idle' | 'processing' | 'paid' | 'failed' | 'expired';
type Outcome = 'approve' | 'fail' | 'expire';

type CheckoutState = {
  intentId: string | null;
  status: Status;
  forceOutcome: Outcome;
  setIntent: (id: string | null) => void;
  setStatus: (s: Status) => void;
  setForceOutcome: (o: Outcome) => void;
};

export const useCheckout = create<CheckoutState>()(
  persist(
    set => ({
      intentId: null,
      status: 'idle',
      forceOutcome: 'approve',
      setIntent: id => set({ intentId: id }),
      setStatus: s => set({ status: s }),
      setForceOutcome: o => set({ forceOutcome: o }),
    }),
    { name: 'checkout-store' },
  ),
);
