import { Colors } from '@/constants/colors';
import { AdoptablePet, Foundation } from '@/types/adoption';

export const MOCK_FOUNDATIONS: Foundation[] = [
  {
    id: 'f1',
    name: 'Refugio Huellas del Sur',
    verified: true,
    city: 'Bogotá',
    description: 'Refugio comunitario dedicado a la rehabilitación de perros callejeros.',
    color: Colors.primary,
    hasSterilizationCampaign: true,
    campaignLabel: '40% OFF en esterilización este mes',
  },
  {
    id: 'f2',
    name: 'Patitas al Rescate',
    verified: true,
    city: 'Medellín',
    description: 'Red de hogares temporales para perros y gatos en situación de calle.',
    color: Colors.secondary,
  },
  {
    id: 'f3',
    name: 'Fundación Rincón Animal',
    verified: true,
    city: 'Ciudad de México',
    description: 'Fundación sin fines de lucro enfocada en adopción responsable.',
    color: Colors.success,
    hasSterilizationCampaign: true,
    campaignLabel: 'Esterilización gratuita para adoptantes',
  },
  {
    id: 'f4',
    name: 'Segunda Oportunidad',
    verified: true,
    city: 'Lima',
    description: 'Equipo veterinario voluntario que rescata y rehabilita animales heridos.',
    color: Colors.dark,
  },
];

export const MOCK_ADOPTABLE_PETS: AdoptablePet[] = [
  {
    id: 'a1', foundationId: 'f1', name: 'Rocky', petType: 'dog', breed: 'Mestizo',
    age: 3, gender: 'Macho', photo: require('@/assets/perro1.jpg'),
    historia: 'Rocky fue encontrado deambulando cerca de una autopista, hambriento y asustado. Tras meses de rehabilitación, hoy es un perro confiado que ama los paseos largos.',
    estadoSalud: 'Esterilizado, vacunas al día, desparasitado.',
    temperamento: ['Leal', 'Tranquilo', 'Bueno con niños'],
    distanceKm: 5, status: 'disponible',
  },
  {
    id: 'a2', foundationId: 'f2', name: 'Nube', petType: 'dog', breed: 'Poodle mezcla',
    age: 1, gender: 'Hembra', photo: require('@/assets/perro2.jpg'),
    historia: 'Nube nació en un hogar temporal luego de que su madre fuera rescatada preñada. Creció rodeada de otros cachorros y es muy sociable.',
    estadoSalud: 'Vacunas al día, esterilización programada.',
    temperamento: ['Juguetona', 'Sociable', 'Enérgica'],
    distanceKm: 12, status: 'disponible',
  },
  {
    id: 'a3', foundationId: 'f3', name: 'Simba', petType: 'dog', breed: 'Labrador mezcla',
    age: 5, gender: 'Macho', photo: require('@/assets/perro3.jpg'),
    historia: 'Simba fue entregado por su familia anterior tras una mudanza. Es un perro adulto tranquilo que se adapta rápido a nuevos hogares.',
    estadoSalud: 'Esterilizado, chequeo veterinario reciente sin observaciones.',
    temperamento: ['Calmado', 'Cariñoso', 'Obediente'],
    distanceKm: 8, status: 'disponible',
  },
  {
    id: 'a4', foundationId: 'f1', name: 'Toby', petType: 'dog', breed: 'Schnauzer mezcla',
    age: 2, gender: 'Macho', photo: require('@/assets/perro1.jpg'),
    historia: 'Toby llegó al refugio como parte de un decomiso. Tardó en confiar en las personas, pero hoy busca compañía constantemente.',
    estadoSalud: 'Esterilizado, vacunas al día.',
    temperamento: ['Curioso', 'Tímido al inicio', 'Cariñoso'],
    distanceKm: 15, status: 'disponible',
  },
  {
    id: 'a5', foundationId: 'f4', name: 'Canela', petType: 'dog', breed: 'Mestiza',
    age: 4, gender: 'Hembra', photo: require('@/assets/perro2.jpg'),
    historia: 'Canela pasó dos años en la calle antes de ser rescatada. Le encanta el sol y dormir en lugares cómodos.',
    estadoSalud: 'Esterilizada, tratamiento de piel completado.',
    temperamento: ['Tranquila', 'Independiente', 'Cariñosa con su gente'],
    distanceKm: 20, status: 'disponible',
  },
  {
    id: 'a6', foundationId: 'f2', name: 'Pipo', petType: 'dog', breed: 'Beagle mezcla',
    age: 1, gender: 'Macho', photo: require('@/assets/perro3.jpg'),
    historia: 'Pipo es el más pequeño de una camada rescatada. Está lleno de energía y busca una familia activa.',
    estadoSalud: 'Vacunas al día, esterilización pendiente por edad.',
    temperamento: ['Muy activo', 'Juguetón', 'Bueno con otros perros'],
    distanceKm: 3, status: 'disponible',
  },
];

export const ADOPTION_SPECIES: { id: string; label: string }[] = [
  { id: 'all', label: 'Todas' },
  ...Array.from(new Set(MOCK_ADOPTABLE_PETS.map((p) => p.petType))).map((t) => ({
    id: t,
    label: t === 'dog' ? 'Perros' : t,
  })),
];
