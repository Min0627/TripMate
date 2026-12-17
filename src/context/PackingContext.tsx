// Shares every trip's packing items with all screens, and saves changes automatically.

import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { loadPacking, savePacking } from '../storage/packingStorage';
import { PackingItem } from '../types/trip';
import { hasItemNamed } from '../utils/packing';
import { createId } from '../utils/trips';

interface PackingContextValue {
  items: PackingItem[];
  isLoading: boolean;
  addItems: (tripId: string, names: string[]) => void; // skips blanks and names already on the list
  togglePacked: (id: string) => void;
  deleteItem: (id: string) => void;
  deleteItemsForTrip: (tripId: string) => void; // used when a whole trip is deleted
}

const PackingContext = createContext<PackingContextValue | null>(null);

export function PackingProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<PackingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Saving stays OFF until a successful load, so the empty starting list
  // can never overwrite items that are already saved on the phone.
  const canSave = useRef(false);

  useEffect(() => {
    loadPacking().then((saved) => {
      if (saved === null) {
        Alert.alert(
          'Could not load your packing lists',
          'Close and reopen TripMate to try again. New changes won’t be saved until then.',
        );
      } else {
        setItems(saved);
        canSave.current = true;
      }
      setIsLoading(false);
    });
  }, []);

  useEffect(() => {
    if (canSave.current) {
      savePacking(items);
    }
  }, [items]);

  const addItems = (tripId: string, names: string[]) => {
    setItems((current) => {
      const tripItems = current.filter((item) => item.tripId === tripId);
      const added: PackingItem[] = [];
      for (const raw of names) {
        const name = raw.trim();
        if (name === '' || hasItemNamed([...tripItems, ...added], name)) continue;
        added.push({ id: createId(), tripId, name, packed: false });
      }
      return added.length === 0 ? current : [...current, ...added];
    });
  };

  const togglePacked = (id: string) => {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, packed: !item.packed } : item)));
  };

  const deleteItem = (id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  const deleteItemsForTrip = (tripId: string) => {
    setItems((current) => current.filter((item) => item.tripId !== tripId));
  };

  return (
    <PackingContext.Provider value={{ items, isLoading, addItems, togglePacked, deleteItem, deleteItemsForTrip }}>
      {children}
    </PackingContext.Provider>
  );
}

// The hook screens use: const { items, addItems } = usePacking();
export function usePacking(): PackingContextValue {
  const context = useContext(PackingContext);
  if (!context) {
    throw new Error('usePacking must be used inside <PackingProvider>.');
  }
  return context;
}
