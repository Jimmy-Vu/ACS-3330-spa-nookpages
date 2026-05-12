import { create } from 'zustand';

interface VillagerStore {
  favorites: string[];
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
}

export const useVillagerStore = create<VillagerStore>((set) => ({
  favorites: [],
  addFavorite: (id) =>
    set((state) => ({ favorites: [...state.favorites, id] })),
  removeFavorite: (id) =>
    set((state) => ({ favorites: state.favorites.filter((f) => f !== id) })),
}));
