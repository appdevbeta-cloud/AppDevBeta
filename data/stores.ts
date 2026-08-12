import { Colors } from '@/constants/colors';
import { AffiliateStore, AffiliateProduct, Coupon, StoreCategory } from '@/types/store';

export const MOCK_STORES: AffiliateStore[] = [
  {
    id: 's1',
    name: 'Huellitas Market',
    category: 'alimento',
    description: 'Alimento premium y natural para todas las edades.',
    rating: 4.7,
    reviewCount: 312,
    iconName: 'food-drumstick-outline',
    iconSet: 'material',
    color: Colors.primary,
    tagline: 'Envíos en 24-48h',
  },
  {
    id: 's2',
    name: 'PawShop VE',
    category: 'accesorios',
    description: 'Correas, camas y juguetes para perros y gatos.',
    rating: 4.5,
    reviewCount: 198,
    iconName: 'bag-handle-outline',
    iconSet: 'ionicons',
    color: Colors.secondary,
    tagline: 'Novedades cada semana',
  },
  {
    id: 's3',
    name: 'VetCare 24',
    category: 'veterinaria',
    description: 'Consultas, vacunas y productos de salud animal.',
    rating: 4.9,
    reviewCount: 501,
    iconName: 'medical-bag',
    iconSet: 'material',
    color: Colors.success,
    tagline: 'Atención certificada',
  },
  {
    id: 's4',
    name: 'Baño & Cepillo',
    category: 'higiene',
    description: 'Shampoos, cepillos y productos de estética animal.',
    rating: 4.4,
    reviewCount: 87,
    iconName: 'water-outline',
    iconSet: 'ionicons',
    color: Colors.dark,
    tagline: 'Cuidado de pies a cabeza',
  },
  {
    id: 's5',
    name: 'Rincón Natural',
    category: 'alimento',
    description: 'Snacks y alimento orgánico, ingredientes locales.',
    rating: 4.6,
    reviewCount: 154,
    iconName: 'leaf-outline',
    iconSet: 'ionicons',
    color: Colors.primary,
    tagline: '100% natural',
  },
  {
    id: 's6',
    name: 'Aventura Pet',
    category: 'accesorios',
    description: 'Equipo para paseos, deportes y viajes con tu mascota.',
    rating: 4.3,
    reviewCount: 76,
    iconName: 'trail-sign-outline',
    iconSet: 'ionicons',
    color: Colors.secondary,
    tagline: 'Para mascotas exploradoras',
  },
];

export const MOCK_PRODUCTS: AffiliateProduct[] = [
  {
    id: 'p1', storeId: 's1', name: 'Croquetas Cachorro Fórmula+', category: 'alimento',
    petTypes: ['dog'], sizes: ['pequeño', 'mediano'], ageStages: ['cachorro'],
    price: 18, iconName: 'food-drumstick-outline', popular: true,
  },
  {
    id: 'p2', storeId: 's1', name: 'Alimento Adulto Raza Grande', category: 'alimento',
    petTypes: ['dog'], sizes: ['grande'], ageStages: ['adulto'],
    price: 32, iconName: 'food-drumstick-outline',
  },
  {
    id: 'p3', storeId: 's5', name: 'Snacks Naturales Mini', category: 'alimento',
    petTypes: ['dog', 'cat'], sizes: ['pequeño'], ageStages: ['cachorro', 'adulto'],
    price: 9, iconName: 'leaf', popular: true,
  },
  {
    id: 'p4', storeId: 's5', name: 'Alimento Senior Digestivo', category: 'alimento',
    petTypes: ['dog', 'cat'], sizes: ['mediano', 'grande'], ageStages: ['senior'],
    price: 27, iconName: 'leaf',
  },
  {
    id: 'p5', storeId: 's2', name: 'Correa Ajustable Reflectante', category: 'accesorios',
    petTypes: ['dog'], sizes: ['mediano', 'grande'], ageStages: ['cachorro', 'adulto', 'senior'],
    price: 14, iconName: 'bag-personal-outline', popular: true,
  },
  {
    id: 'p6', storeId: 's2', name: 'Cama Ortopédica XL', category: 'accesorios',
    petTypes: ['dog'], sizes: ['grande'], ageStages: ['adulto', 'senior'],
    price: 45, iconName: 'bag-personal-outline',
  },
  {
    id: 'p7', storeId: 's6', name: 'Mochila Transportadora Mini', category: 'accesorios',
    petTypes: ['dog', 'cat', 'rabbit'], sizes: ['pequeño'], ageStages: ['cachorro', 'adulto', 'senior'],
    price: 22, iconName: 'bag-personal-outline', popular: true,
  },
  {
    id: 'p8', storeId: 's4', name: 'Shampoo Hipoalergénico', category: 'higiene',
    petTypes: ['dog', 'cat'], sizes: ['pequeño', 'mediano', 'grande'], ageStages: ['cachorro', 'adulto', 'senior'],
    price: 11, iconName: 'water', popular: true,
  },
  {
    id: 'p9', storeId: 's3', name: 'Kit Primeros Auxilios', category: 'veterinaria',
    petTypes: ['dog', 'cat', 'rabbit', 'bird', 'other'], sizes: ['pequeño', 'mediano', 'grande'],
    ageStages: ['cachorro', 'adulto', 'senior'], price: 19, iconName: 'medical-bag',
  },
];

export const MOCK_COUPONS: Coupon[] = [
  { id: 'c1', storeId: 's1', code: 'HUELLITAS20', title: '20% en alimento', discountLabel: '20% OFF', description: 'Válido en tu primera compra de alimento premium.' },
  { id: 'c2', storeId: 's2', code: 'PAWSHOP15', title: '15% en accesorios', discountLabel: '15% OFF', description: 'Aplica en correas, camas y juguetes.' },
  { id: 'c3', storeId: 's3', code: 'VETCARE10', title: '10% en tu consulta', discountLabel: '10% OFF', description: 'Válido en tu primera consulta veterinaria.' },
  { id: 'c4', storeId: 's5', code: 'RINCON2X1', title: '2x1 en snacks', discountLabel: '2x1', description: 'Lleva dos bolsas de snacks por el precio de una.' },
  { id: 'c5', storeId: 's6', code: 'AVENTURA10', title: '10% en equipo de viaje', discountLabel: '10% OFF', description: 'Válido en mochilas y correas para exteriores.' },
];

export const STORE_CATEGORIES: { id: 'all' | StoreCategory; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'alimento', label: 'Alimento' },
  { id: 'accesorios', label: 'Accesorios' },
  { id: 'veterinaria', label: 'Veterinaria' },
  { id: 'higiene', label: 'Higiene' },
];
