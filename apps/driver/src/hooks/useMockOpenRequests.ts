import * as React from "react";

import type { PilotCity } from "../constants/pilotCities";
import { clampLatLng } from "../utils/mapBounds";

export type OpenRequestPin = {
  id: string;
  latitude: number;
  longitude: number;
};

/** Deterministic mock open rider requests — replace with Socket/API (trip:open_nearby). */
function seededRequests(city: PilotCity, count: number): OpenRequestPin[] {
  const seed = city.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0) + 997;
  const { bounds, center } = city;
  const spanLat = bounds.maxLatitude - bounds.minLatitude;
  const spanLng = bounds.maxLongitude - bounds.minLongitude;

  const out: OpenRequestPin[] = [];
  for (let i = 0; i < count; i++) {
    const n = seed + i * 47;
    const u1 = ((n * 9301 + 49297) % 233280) / 233280;
    const u2 = ((n * 7919 + i * 104729) % 999983) / 999983;
    const jitterLat = (u1 - 0.5) * spanLat * 0.38;
    const jitterLng = (u2 - 0.5) * spanLng * 0.38;
    let latitude = center.latitude + jitterLat;
    let longitude = center.longitude + jitterLng;
    const cl = clampLatLng(latitude, longitude, bounds);
    latitude = cl.latitude;
    longitude = cl.longitude;
    out.push({
      id: `req-${city.id}-${i}`,
      latitude,
      longitude,
    });
  }
  return out;
}

export function useMockOpenRequests(city: PilotCity, count = 4): OpenRequestPin[] {
  const [pins, setPins] = React.useState(() => seededRequests(city, count));

  React.useEffect(() => {
    setPins(seededRequests(city, count));
  }, [city, count]);

  React.useEffect(() => {
    const id = setInterval(() => {
      setPins((prev) =>
        prev.map((p) => {
          const lat = p.latitude + (Math.random() - 0.5) * 0.00035;
          const lng = p.longitude + (Math.random() - 0.5) * 0.00035;
          const c = clampLatLng(lat, lng, city.bounds);
          return { ...p, latitude: c.latitude, longitude: c.longitude };
        }),
      );
    }, 6000);
    return () => clearInterval(id);
  }, [city]);

  return pins;
}
