import { useCallback, useState } from 'react';

function read(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

/** A list persisted in localStorage. Falls back to in-memory state if storage is unavailable. */
export default function useStoredList(key) {
  const [items, setItems] = useState(() => read(key));

  const add = useCallback(
    (item) => {
      setItems((current) => {
        const next = [item, ...current];
        try {
          localStorage.setItem(key, JSON.stringify(next));
        } catch {
          /* private mode or full storage: keep it in memory */
        }
        return next;
      });
    },
    [key],
  );

  return [items, add];
}
