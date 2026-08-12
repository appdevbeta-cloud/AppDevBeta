import { create } from 'zustand';
import { MOCK_CAREGIVERS } from '@/data/caregivers';
import { buildSeedBooking } from '@/lib/boardingStatus';
import { Booking, BoardingChatMessage } from '@/types/boarding';

interface BoardingState {
  bookings: Booking[];
  createBooking: (caregiverId: string, startDate: number, nights: number) => Booking;
  addMessage: (bookingId: string, text: string, sender?: BoardingChatMessage['sender']) => void;
}

function buildSeedState() {
  const demoCaregiver = MOCK_CAREGIVERS[0];
  const seedBooking = buildSeedBooking({ id: 'seed-booking-1', caregiverId: demoCaregiver.id }, demoCaregiver.pricePerNight);
  return { bookings: [seedBooking] };
}

export const useBoardingStore = create<BoardingState>((set) => ({
  ...buildSeedState(),

  createBooking: (caregiverId, startDate, nights) => {
    const caregiver = MOCK_CAREGIVERS.find((c) => c.id === caregiverId);
    const booking: Booking = {
      id: `booking-${caregiverId}-${Date.now()}`,
      caregiverId,
      startDate,
      nights,
      totalPrice: nights * (caregiver?.pricePerNight ?? 0),
      createdAt: Date.now(),
      updates: [],
      messages: [],
    };
    set((state) => ({ bookings: [...state.bookings, booking] }));
    return booking;
  },

  addMessage: (bookingId, text, sender = 'me') => {
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === bookingId
          ? { ...b, messages: [...b.messages, { id: `${bookingId}-${b.messages.length}-${Date.now()}`, sender, text, createdAt: Date.now() }] }
          : b
      ),
    }));
  },
}));
