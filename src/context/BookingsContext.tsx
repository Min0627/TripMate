// Shares every trip's bookings with all screens, and saves changes automatically.

import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { loadBookings, saveBookings } from '../storage/bookingStorage';
import { Booking, BookingInput } from '../types/booking';
import { createId } from '../utils/trips';

interface BookingsContextValue {
  bookings: Booking[];
  isLoading: boolean;
  addBooking: (input: BookingInput) => void;
  updateBooking: (id: string, input: BookingInput) => void;
  deleteBooking: (id: string) => void;
  deleteBookingsForTrip: (tripId: string) => void; // used when a whole trip is deleted
}

const BookingsContext = createContext<BookingsContextValue | null>(null);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Saving stays OFF until a successful load, so the empty starting list
  // can never overwrite bookings that are already saved on the phone.
  const canSave = useRef(false);

  useEffect(() => {
    loadBookings().then((saved) => {
      if (saved === null) {
        Alert.alert(
          'Could not load your bookings',
          'Close and reopen TripMate to try again. New changes won’t be saved until then.',
        );
      } else {
        setBookings(saved);
        canSave.current = true;
      }
      setIsLoading(false);
    });
  }, []);

  useEffect(() => {
    if (canSave.current) {
      saveBookings(bookings);
    }
  }, [bookings]);

  const addBooking = (input: BookingInput) => {
    setBookings((current) => [...current, { ...input, id: createId() }]);
  };

  const updateBooking = (id: string, input: BookingInput) => {
    setBookings((current) => current.map((booking) => (booking.id === id ? { ...booking, ...input } : booking)));
  };

  const deleteBooking = (id: string) => {
    setBookings((current) => current.filter((booking) => booking.id !== id));
  };

  const deleteBookingsForTrip = (tripId: string) => {
    setBookings((current) => current.filter((booking) => booking.tripId !== tripId));
  };

  return (
    <BookingsContext.Provider
      value={{ bookings, isLoading, addBooking, updateBooking, deleteBooking, deleteBookingsForTrip }}
    >
      {children}
    </BookingsContext.Provider>
  );
}

// The hook screens use: const { bookings, addBooking } = useBookings();
export function useBookings(): BookingsContextValue {
  const context = useContext(BookingsContext);
  if (!context) {
    throw new Error('useBookings must be used inside <BookingsProvider>.');
  }
  return context;
}
