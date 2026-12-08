'use client';

import { createContext, type ReactNode, type RefObject, useContext, useRef, useState } from 'react';

import type { EditSection } from '@/data/booking-examples';

const initialBooking = {
  provider: 'Dr. Morgan',
  day: '',
  time: '9:00 a.m.',
  contact: 'Jamie Sample · jamie@example.test',
};

interface BookingState {
  booking: typeof initialBooking;
  setBooking: (booking: typeof initialBooking) => void;
  returnFocusRef: RefObject<EditSection | null>;
}

const BookingContext = createContext<BookingState | null>(null);

export const BookingStateProvider = ({ children }: { children: ReactNode }) => {
  const [booking, setBooking] = useState(initialBooking);
  const returnFocusRef = useRef<EditSection | null>(null);

  return (
    <BookingContext.Provider value={{ booking, setBooking, returnFocusRef }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const state = useContext(BookingContext);
  if (!state) throw new Error('Booking steps require BookingStateProvider');
  return state;
};
