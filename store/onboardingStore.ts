import { create } from 'zustand';

interface OnboardingState {
  petName: string;
  petBirthday: string;
  petType: string;
  petGender: string;
  showGender: boolean;
  setPetName: (name: string) => void;
  setPetBirthday: (date: string) => void;
  setPetType: (type: string) => void;
  setPetGender: (gender: string, show: boolean) => void;
  reset: () => void;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  petName: '',
  petBirthday: '',
  petType: '',
  petGender: '',
  showGender: false,
  setPetName: (petName) => set({ petName }),
  setPetBirthday: (petBirthday) => set({ petBirthday }),
  setPetType: (petType) => set({ petType }),
  setPetGender: (petGender, showGender) => set({ petGender, showGender }),
  reset: () => set({ petName: '', petBirthday: '', petType: '', petGender: '', showGender: false }),
}));
