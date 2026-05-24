/**
 * Pilot “normal” pricing band (before surge / dynamic multipliers).
 * Used to infer approximate trip distance from a quoted fare in demos.
 */
export const NORMAL_SDG_PER_KM = 500;

/** Fare if charging strictly by km at the normal band (rounded SDG). */
export function normalBaselineFareSdg(distanceKm: number): number {
  const km =
    typeof distanceKm === "number" && Number.isFinite(distanceKm) && distanceKm >= 0 ? distanceKm : 0;
  return Math.round(km * NORMAL_SDG_PER_KM);
}

/**
 * Infer km from rider’s quoted fare assuming normal band (500 SDG/km).
 * Caps floor at 0.1 km so tiny fares still produce a row in ops UI.
 */
export function distanceKmFromNormalFareQuote(fareSdg: number): number {
  if (!Number.isFinite(fareSdg) || fareSdg <= 0) return 5;
  const km = fareSdg / NORMAL_SDG_PER_KM;
  return Math.max(0.1, Math.round(km * 100) / 100);
}
