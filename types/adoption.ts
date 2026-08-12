import { ImageSourcePropType } from 'react-native';

export type AdoptionPetStatus = 'disponible' | 'en_proceso' | 'en_seguimiento' | 'adoptado';
export type HomeType = 'casa_con_patio' | 'apartamento' | 'casa_sin_patio' | 'finca';

export interface Foundation {
  id: string;
  name: string;
  verified: boolean;
  city: string;
  description: string;
  color: string;
  hasSterilizationCampaign?: boolean;
  campaignLabel?: string;
}

export interface AdoptablePet {
  id: string;
  foundationId: string;
  name: string;
  petType: string;
  breed: string;
  age: number;
  gender: string;
  photo: ImageSourcePropType;
  historia: string;
  estadoSalud: string;
  temperamento: string[];
  distanceKm: number;
  // Estado base del catálogo mock — siempre 'disponible'. El estado real
  // (en_proceso / en_seguimiento / adoptado) se calcula en adoptionStore,
  // nunca se hardcodea aquí para evitar doble fuente de verdad.
  status: AdoptionPetStatus;
}

export interface AdoptionApplication {
  id: string;
  petId: string;
  applicantName: string;
  motivo: string;
  homeType: HomeType;
  status: 'pendiente' | 'aprobada';
  submittedAt: number;
  resolvedAt?: number;
}

export interface CheckIn {
  id: string;
  index: number;
  submittedAt: number;
  note: string;
  // Foto tomada en el momento con la cámara — obligatoria, nunca elegida de galería.
  photo: ImageSourcePropType;
}

export interface AdoptionTracking {
  id: string;
  petId: string;
  applicationId: string;
  foundationId: string;
  startedAt: number;
  checkIns: CheckIn[];
  status: 'en_progreso' | 'completado';
  completedAt?: number;
}
