export type StoreCategory = 'alimento' | 'accesorios' | 'veterinaria' | 'higiene';
export type PetSize = 'pequeño' | 'mediano' | 'grande';
export type AgeStage = 'cachorro' | 'adulto' | 'senior';

export interface AffiliateStore {
  id: string;
  name: string;
  category: StoreCategory;
  description: string;
  rating: number;
  reviewCount: number;
  iconName: string;
  iconSet: 'ionicons' | 'material';
  color: string;
  tagline?: string;
}

export interface AffiliateProduct {
  id: string;
  storeId: string;
  name: string;
  category: StoreCategory;
  petTypes: string[];
  sizes: PetSize[];
  ageStages: AgeStage[];
  price: number;
  iconName: string;
  popular?: boolean;
}

export interface Coupon {
  id: string;
  storeId: string;
  code: string;
  title: string;
  discountLabel: string;
  description: string;
}
