// The shape of one saved booking (a flight, hotel, train... with its confirmation code).

export type BookingKind = 'flight' | 'hotel' | 'train' | 'activity' | 'other';

export interface Booking {
  id: string;
  tripId: string;
  kind: BookingKind;
  title: string; // e.g. "MH370 KUL to NRT"
  code: string; // confirmation or reference code, e.g. "X7K2PQ". Can be empty
  details: string; // anything else: seat, address, phone. Can be empty
}

export type BookingInput = Omit<Booking, 'id'>;
