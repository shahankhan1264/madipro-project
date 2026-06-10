import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      toggle: (product) => {
        const exists = get().items.some((i) => i.id === product.id);
        set({ items: exists ? get().items.filter((i) => i.id !== product.id) : [...get().items, product] });
      },
      has: (id) => get().items.some((i) => i.id === id),
    }),
    { name: 'madipro-wishlist' }
  )
);
