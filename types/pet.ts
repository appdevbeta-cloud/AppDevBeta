import { ImageSourcePropType } from 'react-native';

export interface PetProfile {
  id: string;
  name: string;
  age: number;
  breed: string;
  active: boolean;
  verified: boolean;
  photo: ImageSourcePropType;
  tags: string[];

  // Perfil reproductivo autodeclarado por el dueño (sin verificación de la app)
  sterilized: boolean;
  hasPedigree: boolean;
  pedigreeDetail?: string;
  hasPreviousLitters: boolean;
  litterCount: number;

  // Soporte de filtros (mock/local, sin geolocalización real)
  distanceKm: number;
  available: boolean;

  // Solo para la demo local: fuerza un match determinístico al dar like. Nunca se muestra en UI.
  willMatch: boolean;
}
