import { AdoptionTracking, CheckIn } from '@/types/adoption';

export const CHECKIN_TOTAL = 4;
export const CHECKIN_INTERVAL_DAYS = 7;
export const CHECKIN_INTERVAL_MS = CHECKIN_INTERVAL_DAYS * 24 * 60 * 60 * 1000;

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

function lastCheckpointAt(tracking: AdoptionTracking): number {
  if (tracking.checkIns.length === 0) return tracking.startedAt;
  return tracking.checkIns[tracking.checkIns.length - 1].submittedAt;
}

export function getNextCheckInDueAt(tracking: AdoptionTracking): number {
  return lastCheckpointAt(tracking) + CHECKIN_INTERVAL_MS;
}

export function isTrackingComplete(tracking: AdoptionTracking): boolean {
  return tracking.status === 'completado' || tracking.checkIns.length >= CHECKIN_TOTAL;
}

export function canCheckInNow(tracking: AdoptionTracking, now: number = Date.now()): boolean {
  if (isTrackingComplete(tracking)) return false;
  return now >= getNextCheckInDueAt(tracking);
}

export function weeksCompleted(tracking: AdoptionTracking): number {
  return tracking.checkIns.length;
}

export function weeksRemaining(tracking: AdoptionTracking): number {
  return Math.max(0, CHECKIN_TOTAL - tracking.checkIns.length);
}

interface SeedIds {
  id: string;
  petId: string;
  applicationId: string;
  foundationId: string;
}

/**
 * Construye un seguimiento de demo con 3 de 4 checkpoints ya cargados,
 * calculados como offsets relativos a `now` (nunca fechas fijas) para
 * que el 4to checkpoint quede disponible desde el arranque de la app,
 * sin necesidad de esperar semanas reales para ver el flujo completo.
 */
export function buildSeedTracking(ids: SeedIds, now: number = Date.now()): AdoptionTracking {
  const c3At = now - CHECKIN_INTERVAL_MS - ONE_DAY_MS;
  const c2At = c3At - CHECKIN_INTERVAL_MS;
  const c1At = c2At - CHECKIN_INTERVAL_MS;
  const startedAt = c1At - CHECKIN_INTERVAL_MS;

  const checkIns: CheckIn[] = [
    { id: `${ids.id}-c1`, index: 1, submittedAt: c1At, note: 'Se está adaptando bien a la casa, come con normalidad.', photo: require('@/assets/perro1.jpg') },
    { id: `${ids.id}-c2`, index: 2, submittedAt: c2At, note: 'Ya reconoce su nombre y duerme toda la noche sin problema.', photo: require('@/assets/perro2.jpg') },
    { id: `${ids.id}-c3`, index: 3, submittedAt: c3At, note: 'Empezó a jugar con otros perros en el parque, todo va muy bien.', photo: require('@/assets/perro3.jpg') },
  ];

  return {
    id: ids.id,
    petId: ids.petId,
    applicationId: ids.applicationId,
    foundationId: ids.foundationId,
    startedAt,
    checkIns,
    status: 'en_progreso',
  };
}
