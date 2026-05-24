/**
 * Rough ETA for driver-facing trip cards (demo). Uses average urban effective speed.
 */
export const DEMO_URBAN_SPEED_KMH = 22;

export function estimatedTripMinutesFromDistanceKm(distanceKm: number): number {
  if (!Number.isFinite(distanceKm) || distanceKm <= 0) return 5;
  const hours = distanceKm / DEMO_URBAN_SPEED_KMH;
  return Math.max(1, Math.ceil(hours * 60));
}
