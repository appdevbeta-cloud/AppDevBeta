import { MOCK_PRODUCTS } from '@/data/stores';
import { AffiliateProduct, AgeStage, PetSize } from '@/types/store';

const SMALL_BREED_HINTS = [
  'chihuahua', 'poodle', 'caniche', 'shih tzu', 'yorkshire', 'salchicha',
  'dachshund', 'pug', 'maltés', 'maltes', 'mini', 'toy', 'pequeño', 'pequeña',
];

const LARGE_BREED_HINTS = [
  'labrador', 'golden', 'pastor alemán', 'pastor aleman', 'german shepherd',
  'rottweiler', 'gran danés', 'gran danes', 'great dane', 'husky', 'boxer',
  'doberman', 'san bernardo', 'grande',
];

export function inferPetSize(petType: string, breed: string): PetSize {
  const text = breed.trim().toLowerCase();
  if (!text) return 'mediano';

  if (SMALL_BREED_HINTS.some((hint) => text.includes(hint))) return 'pequeño';
  if (LARGE_BREED_HINTS.some((hint) => text.includes(hint))) return 'grande';

  if (petType !== 'dog') return 'pequeño';

  return 'mediano';
}

export function computeAgeStage(petBirthday: string): AgeStage {
  const match = petBirthday.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return 'adulto';

  const [, dd, mm, yyyy] = match;
  const birthDate = new Date(Number(yyyy), Number(mm) - 1, Number(dd));
  if (Number.isNaN(birthDate.getTime())) return 'adulto';

  const months = (Date.now() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 30.44);
  if (months < 12) return 'cachorro';
  if (months > 84) return 'senior';
  return 'adulto';
}

interface PetLike {
  petType: string;
  petBreed: string;
  petBirthday: string;
}

export function getRecommendedProducts(
  pet: PetLike,
  products: AffiliateProduct[] = MOCK_PRODUCTS,
  target: number = 6
): AffiliateProduct[] {
  const popularPool = products.filter((p) => p.popular);

  if (!pet.petType && !pet.petBreed) {
    return popularPool.slice(0, target);
  }

  const size = inferPetSize(pet.petType, pet.petBreed);
  const stage = computeAgeStage(pet.petBirthday);

  const matched = products.filter((p) => {
    const typeOk = !pet.petType || p.petTypes.includes(pet.petType);
    return typeOk && p.sizes.includes(size) && p.ageStages.includes(stage);
  });

  if (matched.length >= target) return matched.slice(0, target);

  const matchedIds = new Set(matched.map((p) => p.id));
  const backfill = popularPool.filter((p) => !matchedIds.has(p.id));

  return [...matched, ...backfill].slice(0, target);
}
