import { Booking, BookingStatus, StayUpdate, BoardingChatMessage } from '@/types/boarding';

export const ONE_NIGHT_MS = 24 * 60 * 60 * 1000;

export function getEndDate(booking: Pick<Booking, 'startDate' | 'nights'>): number {
  return booking.startDate + booking.nights * ONE_NIGHT_MS;
}

export function getBookingStatus(booking: Booking, now: number = Date.now()): BookingStatus {
  if (now < booking.startDate) return 'confirmada';
  if (now < getEndDate(booking)) return 'en_curso';
  return 'completada';
}

export function formatDateRange(booking: Booking): string {
  const start = new Date(booking.startDate);
  const end = new Date(getEndDate(booking));
  const opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
  return `${start.toLocaleDateString('es-ES', opts)} – ${end.toLocaleDateString('es-ES', opts)}`;
}

export function nightsLabel(nights: number): string {
  return `${nights} ${nights === 1 ? 'noche' : 'noches'}`;
}

interface SeedIds {
  id: string;
  caregiverId: string;
}

/**
 * Construye una reserva de demo que ya está "en curso" al momento de
 * arrancar la app (empezó ayer, dura 4 noches), calculada como offset
 * de `now` — nunca una fecha fija — para que nunca se vea vencida o
 * fuera de contexto en una demo futura.
 */
export function buildSeedBooking(ids: SeedIds, pricePerNight: number, now: number = Date.now()): Booking {
  const startDate = now - ONE_NIGHT_MS;
  const nights = 4;

  const updates: StayUpdate[] = [
    {
      id: `${ids.id}-u1`,
      createdAt: startDate + 6 * 60 * 60 * 1000,
      photo: require('@/assets/perro1.jpg'),
      caption: 'Ya se instaló y comió toda su ración, muy tranquilo/a.',
    },
    {
      id: `${ids.id}-u2`,
      createdAt: now - 2 * 60 * 60 * 1000,
      photo: require('@/assets/perro2.jpg'),
      caption: 'Tiempo de juego en el patio, se ve feliz.',
    },
  ];

  const messages: BoardingChatMessage[] = [
    {
      id: `${ids.id}-m1`,
      sender: 'caregiver',
      text: '¡Hola! Ya está instalado/a, cualquier cosa me escribes por aquí 🐾',
      createdAt: startDate + 5 * 60 * 60 * 1000,
    },
  ];

  return {
    id: ids.id,
    caregiverId: ids.caregiverId,
    startDate,
    nights,
    totalPrice: nights * pricePerNight,
    createdAt: startDate,
    updates,
    messages,
  };
}
