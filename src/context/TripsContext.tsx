// Shares the list of trips with every screen, and saves changes automatically.
// Screens call useTrips() instead of talking to storage directly.

import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { loadTrips, saveTrips } from '../storage/tripStorage';
import { Trip, TripInput } from '../types/trip';
import { createId } from '../utils/trips';

interface TripsContextValue {
  trips: Trip[];
  isLoading: boolean;
  addTrip: (input: TripInput) => Trip;
  updateTrip: (id: string, input: TripInput) => void;
  deleteTrip: (id: string) => void;
  getTripById: (id: string) => Trip | undefined;
}

const TripsContext = createContext<TripsContextValue | null>(null);

export function TripsProvider({ children }: { children: ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Saving stays OFF until a successful load. Otherwise the empty starting
  // list would overwrite the trips already saved on the phone.
  const canSave = useRef(false);

  // 1. Load saved trips once, when the app starts.
  useEffect(() => {
    loadTrips().then((saved) => {
      if (saved === null) {
        Alert.alert(
          'Could not load your trips',
          'Close and reopen TripMate to try again. New changes won’t be saved until then.',
        );
      } else {
        setTrips(saved);
        canSave.current = true;
      }
      setIsLoading(false);
    });
  }, []);

  // 2. Save automatically whenever the list changes.
  useEffect(() => {
    if (canSave.current) {
      saveTrips(trips);
    }
  }, [trips]);

  const addTrip = (input: TripInput): Trip => {
    const trip: Trip = { ...input, id: createId(), createdAt: new Date().toISOString() };
    setTrips((current) => [...current, trip]);
    return trip;
  };

  const updateTrip = (id: string, input: TripInput) => {
    setTrips((current) =>
      current.map((trip) => (trip.id === id ? { ...trip, ...input } : trip)),
    );
  };

  const deleteTrip = (id: string) => {
    setTrips((current) => current.filter((trip) => trip.id !== id));
  };

  const getTripById = (id: string) => trips.find((trip) => trip.id === id);

  return (
    <TripsContext.Provider
      value={{ trips, isLoading, addTrip, updateTrip, deleteTrip, getTripById }}
    >
      {children}
    </TripsContext.Provider>
  );
}

// The hook screens use: const { trips, addTrip } = useTrips();
export function useTrips(): TripsContextValue {
  const context = useContext(TripsContext);
  if (!context) {
    throw new Error('useTrips must be used inside <TripsProvider>.');
  }
  return context;
}
