import { ImageSourcePropType } from 'react-native';
import { create } from 'zustand';
import { MOCK_ADOPTABLE_PETS } from '@/data/foundations';
import { buildSeedTracking, CHECKIN_TOTAL } from '@/lib/adoptionTracking';
import { AdoptionApplication, AdoptionPetStatus, AdoptionTracking, HomeType } from '@/types/adoption';

interface AdoptionState {
  applications: AdoptionApplication[];
  trackings: AdoptionTracking[];
  petStatusOverrides: Record<string, AdoptionPetStatus>;

  submitApplication: (input: {
    petId: string;
    applicantName: string;
    motivo: string;
    homeType: HomeType;
  }) => AdoptionApplication;
  approveApplication: (applicationId: string) => void;
  startTracking: (applicationId: string) => AdoptionTracking | undefined;
  submitCheckIn: (trackingId: string, note: string, photo: ImageSourcePropType) => void;
}

function buildSeedState() {
  const demoPet = MOCK_ADOPTABLE_PETS[0];
  const seedApplicationId = 'seed-app-1';
  const seedTrackingId = 'seed-tracking-1';

  const seedApplication: AdoptionApplication = {
    id: seedApplicationId,
    petId: demoPet.id,
    applicantName: 'Tú',
    motivo: 'Quiero darle un hogar seguro y lleno de cariño.',
    homeType: 'casa_con_patio',
    status: 'aprobada',
    submittedAt: Date.now(),
    resolvedAt: Date.now(),
  };

  const seedTracking = buildSeedTracking({
    id: seedTrackingId,
    petId: demoPet.id,
    applicationId: seedApplicationId,
    foundationId: demoPet.foundationId,
  });

  return {
    applications: [seedApplication],
    trackings: [seedTracking],
    petStatusOverrides: { [demoPet.id]: 'en_seguimiento' as AdoptionPetStatus },
  };
}

export const useAdoptionStore = create<AdoptionState>((set, get) => ({
  ...buildSeedState(),

  submitApplication: ({ petId, applicantName, motivo, homeType }) => {
    const application: AdoptionApplication = {
      id: `app-${petId}-${Date.now()}`,
      petId,
      applicantName,
      motivo,
      homeType,
      status: 'pendiente',
      submittedAt: Date.now(),
    };
    set((state) => ({
      applications: [...state.applications, application],
      petStatusOverrides: { ...state.petStatusOverrides, [petId]: 'en_proceso' },
    }));
    return application;
  },

  approveApplication: (applicationId) => {
    set((state) => ({
      applications: state.applications.map((a) =>
        a.id === applicationId ? { ...a, status: 'aprobada', resolvedAt: Date.now() } : a
      ),
    }));
  },

  startTracking: (applicationId) => {
    const application = get().applications.find((a) => a.id === applicationId);
    if (!application) return undefined;

    const tracking: AdoptionTracking = {
      id: `tracking-${applicationId}`,
      petId: application.petId,
      applicationId,
      foundationId: MOCK_ADOPTABLE_PETS.find((p) => p.id === application.petId)?.foundationId ?? '',
      startedAt: Date.now(),
      checkIns: [],
      status: 'en_progreso',
    };

    set((state) => ({
      trackings: [...state.trackings, tracking],
      petStatusOverrides: { ...state.petStatusOverrides, [application.petId]: 'en_seguimiento' },
    }));

    return tracking;
  },

  submitCheckIn: (trackingId, note, photo) => {
    const tracking = get().trackings.find((t) => t.id === trackingId);
    if (!tracking) return;

    const nextIndex = tracking.checkIns.length + 1;
    const checkIns = [...tracking.checkIns, { id: `${trackingId}-c${nextIndex}`, index: nextIndex, submittedAt: Date.now(), note, photo }];
    const completed = checkIns.length >= CHECKIN_TOTAL;

    set((state) => ({
      trackings: state.trackings.map((t) =>
        t.id === trackingId
          ? { ...t, checkIns, status: completed ? 'completado' : 'en_progreso', completedAt: completed ? Date.now() : undefined }
          : t
      ),
      petStatusOverrides: completed
        ? { ...state.petStatusOverrides, [tracking.petId]: 'adoptado' }
        : state.petStatusOverrides,
    }));
  },
}));
