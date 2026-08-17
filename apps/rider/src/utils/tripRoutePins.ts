import { DEFAULT_PILOT_CITY_ID, type PilotCity } from "../constants/pilotCities";
import { clampLatLng } from "./mapBounds";

/** Maps API trip `city` label to the single metro pilot id. */
export function cityLabelToPilotCityId(_cityLabel: string): string {
  return DEFAULT_PILOT_CITY_ID;
}

function hashTripId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (Math.imul(31, h) + id.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/** Deterministic demo coordinates inside the pilot geofence (no geocoding yet). */
export function pickupDropCoordinates(
  tripId: string,
  city: PilotCity,
): {
  pickup: { latitude: number; longitude: number };
  dropoff: { latitude: number; longitude: number };
} {
  const h = hashTripId(tripId);
  const u1 = (h % 997) / 997;
  const u2 = (Math.floor(h / 997) % 997) / 997;
  const { bounds, center } = city;
  const latSpan = bounds.maxLatitude - bounds.minLatitude;
  const lngSpan = bounds.maxLongitude - bounds.minLongitude;

  const pickup = clampLatLng(
    center.latitude + (u1 - 0.5) * latSpan * 0.42,
    center.longitude + (u2 - 0.5) * lngSpan * 0.42,
    bounds,
  );
  const dropoff = clampLatLng(
    pickup.latitude + (u2 - 0.35) * latSpan * 0.38,
    pickup.longitude + (u1 - 0.4) * lngSpan * 0.38,
    bounds,
  );
  return { pickup, dropoff };
}
