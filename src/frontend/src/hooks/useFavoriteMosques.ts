import { useState, useEffect } from 'react';
import type { MosqueId } from '../backend';

const MAX_FAVORITES = 2;

export function useFavoriteMosques() {
  const [favorites, setFavorites] = useState<MosqueId[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('favoriteMosques');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFavorites(parsed.map((id: string) => BigInt(id)));
      } catch (e) {
        console.error('Failed to parse favorite mosques:', e);
      }
    }
  }, []);

  const saveFavorites = (newFavorites: MosqueId[]) => {
    setFavorites(newFavorites);
    localStorage.setItem('favoriteMosques', JSON.stringify(newFavorites.map(id => id.toString())));
  };

  const addFavorite = (mosqueId: MosqueId): { success: boolean; error?: string } => {
    if (favorites.some(id => id === mosqueId)) {
      return { success: false, error: 'Mosque is already in favorites' };
    }
    
    if (favorites.length >= MAX_FAVORITES) {
      return { success: false, error: `You can only favorite up to ${MAX_FAVORITES} mosques` };
    }

    saveFavorites([...favorites, mosqueId]);
    return { success: true };
  };

  const removeFavorite = (mosqueId: MosqueId) => {
    saveFavorites(favorites.filter(id => id !== mosqueId));
  };

  const isFavorite = (mosqueId: MosqueId): boolean => {
    return favorites.some(id => id === mosqueId);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    maxFavorites: MAX_FAVORITES,
  };
}
