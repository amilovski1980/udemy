import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartState {
  items: string[];
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addToCart: (id) => set((state) => ({ items: state.items.includes(id) ? state.items : [...state.items, id] })),
      removeFromCart: (id) => set((state) => ({ items: state.items.filter(i => i !== id) })),
      clearCart: () => set({ items: [] }),
    }),
    { name: 'udemy-cart' }
  )
);
