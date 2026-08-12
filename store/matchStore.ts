import { create } from 'zustand';
import { PetProfile } from '@/types/pet';

export interface ChatMessage {
  id: string;
  matchId: string;
  sender: 'me' | 'pet';
  text: string;
  createdAt: number;
}

export interface Match {
  id: string;
  pet: PetProfile;
  matchedAt: number;
  agreementAccepted: boolean;
  messages: ChatMessage[];
}

interface MatchState {
  matches: Match[];
  addMatch: (pet: PetProfile) => void;
  acceptAgreement: (matchId: string) => void;
  declineMatch: (matchId: string) => void;
  addMessage: (matchId: string, text: string, sender?: 'me' | 'pet') => void;
}

export const useMatchStore = create<MatchState>((set) => ({
  matches: [],

  addMatch: (pet) =>
    set((state) => {
      if (state.matches.some((m) => m.id === pet.id)) return state;
      return {
        matches: [
          ...state.matches,
          { id: pet.id, pet, matchedAt: Date.now(), agreementAccepted: false, messages: [] },
        ],
      };
    }),

  acceptAgreement: (matchId) =>
    set((state) => ({
      matches: state.matches.map((m) =>
        m.id === matchId ? { ...m, agreementAccepted: true } : m
      ),
    })),

  declineMatch: (matchId) =>
    set((state) => ({
      matches: state.matches.filter((m) => m.id !== matchId),
    })),

  addMessage: (matchId, text, sender = 'me') =>
    set((state) => ({
      matches: state.matches.map((m) =>
        m.id === matchId
          ? {
              ...m,
              messages: [
                ...m.messages,
                { id: `${matchId}-${m.messages.length}-${Date.now()}`, matchId, sender, text, createdAt: Date.now() },
              ],
            }
          : m
      ),
    })),
}));
