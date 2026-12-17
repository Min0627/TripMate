// Shares all itinerary plans with every screen, and saves changes automatically.
// Screens call useItinerary() instead of talking to storage directly.

import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { loadItems, saveItems } from '../storage/itineraryStorage';
import { ItineraryItem, ItineraryItemInput } from '../types/trip';
import { createId } from '../utils/trips';

interface ItineraryContextValue {
  items: ItineraryItem[];
  isLoading: boolean;
  addItem: (input: ItineraryItemInput) => void;
  updateItem: (id: string, input: ItineraryItemInput) => void;
  deleteItem: (id: string) => void;
  deleteItemsForTrip: (tripId: string) => void; // used when a whole trip is deleted
  getItemById: (id: string) => ItineraryItem | undefined;
}

const ItineraryContext = createContext<ItineraryContextValue | null>(null);

export function ItineraryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItineraryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Saving stays OFF until a successful load, so the empty starting list
  // can never overwrite plans that are already saved on the phone.
  const canSave = useRef(false);

  useEffect(() => {
    loadItems().then((saved) => {
      if (saved === null) {
        Alert.alert(
          'Could not load your plans',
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
      saveItems(items);
    }
  }, [items]);

  const addItem = (input: ItineraryItemInput) => {
    setItems((current) => [...current, { ...input, id: createId() }]);
  };

  const updateItem = (id: string, input: ItineraryItemInput) => {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, ...input } : item)));
  };

  const deleteItem = (id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  const deleteItemsForTrip = (tripId: string) => {
    setItems((current) => current.filter((item) => item.tripId !== tripId));
  };

  const getItemById = (id: string) => items.find((item) => item.id === id);

  return (
    <ItineraryContext.Provider
      value={{ items, isLoading, addItem, updateItem, deleteItem, deleteItemsForTrip, getItemById }}
    >
      {children}
    </ItineraryContext.Provider>
  );
}

// The hook screens use: const { items, addItem } = useItinerary();
export function useItinerary(): ItineraryContextValue {
  const context = useContext(ItineraryContext);
  if (!context) {
    throw new Error('useItinerary must be used inside <ItineraryProvider>.');
  }
  return context;
}
