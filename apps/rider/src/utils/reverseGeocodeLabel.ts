import * as Location from "expo-location";

function coordsFallback(lat: number, lng: number): string {
  return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
}

/** Short address line for map pins (Expo reverse geocode). */
export async function reverseGeocodeLabel(latitude: number, longitude: number): Promise<string> {
  try {
    const rows = await Location.reverseGeocodeAsync({ latitude, longitude });
    const r = rows[0];
    if (!r) return coordsFallback(latitude, longitude);
    const parts = [r.name, r.street, r.district, r.city, r.region].filter(
      (x): x is string => typeof x === "string" && x.trim().length > 0,
    );
    const dedup: string[] = [];
    for (const p of parts) {
      if (!dedup.some((d) => d.toLowerCase() === p.toLowerCase())) dedup.push(p);
    }
    const line = dedup.slice(0, 4).join(", ");
    return line.length > 0 ? line : coordsFallback(latitude, longitude);
  } catch {
    return coordsFallback(latitude, longitude);
  }
}
