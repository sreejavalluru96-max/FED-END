import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

const FavouritesContext = createContext(null);

export function FavouritesProvider({ children }) {
  // Browser Storage: useEffect to sync with localStorage
  const [favourites, setFavourites] = useState(() => {
    try {
      const stored = localStorage.getItem('aihub_favourites');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persist to localStorage whenever favourites change
  useEffect(() => {
    localStorage.setItem('aihub_favourites', JSON.stringify(favourites));
  }, [favourites]);

  const toggle = useCallback((toolId) => {
    setFavourites(prev =>
      prev.includes(toolId) ? prev.filter(id => id !== toolId) : [...prev, toolId]
    );
  }, []);

  const isFav = useCallback((toolId) => favourites.includes(toolId), [favourites]);

  // Derived state — memoized
  const count = useMemo(() => favourites.length, [favourites]);

  return (
    <FavouritesContext.Provider value={{ favourites, toggle, isFav, count }}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error('useFavourites must be used inside FavouritesProvider');
  return ctx;
}