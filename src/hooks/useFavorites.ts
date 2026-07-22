import { useCallback, useEffect, useState } from 'react';
import { mockEvents } from '../data/mockEvents';

const FAVORITES_KEY = 'evently:favorites';

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    // AsyncStorage would persist favorites in production.
    setFavoriteIds([mockEvents[0]?.id].filter(Boolean) as string[]);
  }, []);

  const toggleFavorite = useCallback((eventId: string) => {
    setFavoriteIds((current) =>
      current.includes(eventId)
        ? current.filter((id) => id !== eventId)
        : [...current, eventId],
    );
  }, []);

  const isFavorite = useCallback(
    (eventId: string) => favoriteIds.includes(eventId),
    [favoriteIds],
  );

  return { favoriteIds, toggleFavorite, isFavorite, storageKey: FAVORITES_KEY };
}
