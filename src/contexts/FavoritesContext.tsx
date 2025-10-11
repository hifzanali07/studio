"use client";

import { createContext, useState, useEffect, ReactNode, useCallback } from 'react';

interface FavoritesContextType {
  favoriteIds: string[];
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const item = window.localStorage.getItem('unicompass-favorites');
      if (item) {
        setFavoriteIds(JSON.parse(item));
      }
    } catch (error) {
      console.error("Failed to load favorites from localStorage", error);
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      try {
        window.localStorage.setItem('unicompass-favorites', JSON.stringify(favoriteIds));
      } catch (error) {
        console.error("Failed to save favorites to localStorage", error);
      }
    }
  }, [favoriteIds, isMounted]);

  const addFavorite = useCallback((id: string) => {
    setFavoriteIds((prevIds) => [...prevIds, id]);
  }, []);

  const removeFavorite = useCallback((id: string) => {
    setFavoriteIds((prevIds) => prevIds.filter((favId) => favId !== id));
  }, []);

  const isFavorite = useCallback((id: string) => {
    return favoriteIds.includes(id);
  }, [favoriteIds]);

  const value = { favoriteIds, addFavorite, removeFavorite, isFavorite };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}
