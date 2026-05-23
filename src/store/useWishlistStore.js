import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      toggleItem: (product) => {
        const exists = get().items.find(i => i.id === product.id);
        if (exists) {
          set({ items: get().items.filter(i => i.id !== product.id) });
          return 'removed';
        } else {
          set({ items: [...get().items, { ...product }] });
          return 'added';
        }
      },

      removeItem: (id) => set({ items: get().items.filter(i => i.id !== id) }),

      hasItem: (id) => !!get().items.find(i => i.id === id),

      getCount: () => get().items.length,

      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'omak-wishlist-storage',
    }
  )
);
