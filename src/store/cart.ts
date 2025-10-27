'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/lib/products';

type Item = Product & { qty: number };

type CartState = {
  items: Item[];
  add: (p: Product) => void;
  remove: (id: string) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  clear: () => void;
  total: number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: p => {
        const items = [...get().items];
        const i = items.findIndex(x => x.id === p.id);
        if (i >= 0) items[i].qty++;
        else items.push({ ...p, qty: 1 });
        set({
          items,
          total: items.reduce((s, it) => s + it.price * it.qty, 0),
        });
      },
      remove: id => {
        const items = get().items.filter(x => x.id !== id);
        set({
          items,
          total: items.reduce((s, it) => s + it.price * it.qty, 0),
        });
      },
      inc: id => {
        const items = get().items.map(x =>
          x.id === id ? { ...x, qty: x.qty + 1 } : x,
        );
        set({
          items,
          total: items.reduce((s, it) => s + it.price * it.qty, 0),
        });
      },
      dec: id => {
        const items = get().items.map(x =>
          x.id === id ? { ...x, qty: Math.max(1, x.qty - 1) } : x,
        );
        set({
          items,
          total: items.reduce((s, it) => s + it.price * it.qty, 0),
        });
      },
      clear: () => set({ items: [], total: 0 }),
      total: 0,
    }),
    { name: 'cart-store' },
  ),
);
