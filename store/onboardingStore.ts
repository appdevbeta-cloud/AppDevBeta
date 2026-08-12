import { create } from 'zustand';

interface OnboardingState {
  petName: string;
  petBirthday: string;
  petType: string;
  petBreed: string;
  petGender: string;
  showGender: boolean;
  sterilized: boolean | null;
  hasPedigree: boolean | null;
  pedigreeDetail: string;
  hasPreviousLitters: boolean | null;
  litterCount: number;
  setPetName: (name: string) => void;
  setPetBirthday: (date: string) => void;
  setPetType: (type: string) => void;
  setPetBreed: (breed: string) => void;
  setPetGender: (gender: string, show: boolean) => void;
  setSterilization: (sterilized: boolean) => void;
  setPedigree: (hasPedigree: boolean, detail: string) => void;
  setPreviousLitters: (has: boolean, count: number) => void;
  reset: () => void;
}

const initialState = {
  petName: '',
  petBirthday: '',
  petType: '',
  petBreed: '',
  petGender: '',
  showGender: false,
  sterilized: null as boolean | null,
  hasPedigree: null as boolean | null,
  pedigreeDetail: '',
  hasPreviousLitters: null as boolean | null,
  litterCount: 0,
};

export const useOnboardingStore = create<OnboardingState>((set) => ({
  ...initialState,
  setPetName: (petName) => set({ petName }),
  setPetBirthday: (petBirthday) => set({ petBirthday }),
  setPetType: (petType) => set({ petType }),
  setPetBreed: (petBreed) => set({ petBreed }),
  setPetGender: (petGender, showGender) => set({ petGender, showGender }),
  setSterilization: (sterilized) => set({ sterilized }),
  setPedigree: (hasPedigree, pedigreeDetail) => set({ hasPedigree, pedigreeDetail }),
  setPreviousLitters: (hasPreviousLitters, litterCount) => set({ hasPreviousLitters, litterCount }),
  reset: () => set({ ...initialState }),
}));
