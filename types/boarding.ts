import { ImageSourcePropType } from 'react-native';

export type CaregiverType = 'veterinaria' | 'guarderia' | 'cuidador_certificado';
export type BookingStatus = 'confirmada' | 'en_curso' | 'completada';

export interface Review {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: number;
}

export interface Caregiver {
  id: string;
  name: string;
  type: CaregiverType;
  verified: boolean;
  city: string;
  description: string;
  color: string;
  iconName: string;
  iconSet: 'ionicons' | 'material';
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  // Texto descriptivo — no hay motor de calendario/conflictos de reservas.
  availabilityLabel: string;
  reviews: Review[];
}

export interface StayUpdate {
  id: string;
  createdAt: number;
  photo: ImageSourcePropType;
  caption: string;
}

export interface BoardingChatMessage {
  id: string;
  sender: 'me' | 'caregiver';
  text: string;
  createdAt: number;
}

export interface Booking {
  id: string;
  caregiverId: string;
  startDate: number;
  nights: number;
  // Se congela al momento de reservar, no se recalcula si el precio del
  // cuidador cambia después.
  totalPrice: number;
  createdAt: number;
  updates: StayUpdate[];
  messages: BoardingChatMessage[];
}
