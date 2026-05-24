import * as React from "react";

import type { PilotCity } from "../constants/pilotCities";
import { clampLatLng } from "../utils/mapBounds";

export type NearbyDriverPin = {
  id: string;
  latitude: number;
  longitude: number;
};

/** Deterministic mock drivers inside city bounds — replace with Socket/API (driver:location). */
function seededDrivers(city: PilotCity, count: number): NearbyDriverPin[] {
  const seed = city.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const { bounds, center } = city;
  const spanLat = bounds.maxLatitude - bounds.minLatitude;
  const spanLng = bounds.maxLongitude - bounds.minLongitude;

  const out: NearbyDriverPin[] = [];
  for (let i = 0; i < count; i++) {
    const n = seed + i * 31;
    const u1 = ((n * 9301 + 49297) % 233280) / 233280;
    const u2 = ((n * 7919 + i * 104729) % 999983) / 999983;
    const jitterLat = (u1 - 0.5) * spanLat * 0.35;
    const jitterLng = (u2 - 0.5) * spanLng * 0.35;
    let latitude = center.latitude + jitterLat;
    let longitude = center.longitude + jitterLng;
    const cl = clampLatLng(latitude, longitude, bounds);
    latitude = cl.latitude;
    longitude = cl.longitude;
    out.push({
      id: `${city.id}-${i}`,
      latitude,
      longitude,
    });
  }
  return out;
}

export function useNearbyDriversMock(city: PilotCity, count = 5): NearbyDriverPin[] {
  const [drivers, setDrivers] = React.useState(() => seededDrivers(city, count));

  React.useEffect(() => {
    setDrivers(seededDrivers(city, count));
  }, [city, count]);

  /** Tiny drift so pins feel “live” until real telemetry exists */
  React.useEffect(() => {
    const id = setInterval(() => {
      setDrivers((prev) =>
        prev.map((d) => {
          const lat = d.latitude + (Math.random() - 0.5) * 0.0004;
          const lng = d.longitude + (Math.random() - 0.5) * 0.0004;
          const c = clampLatLng(lat, lng, city.bounds);
          return { ...d, latitude: c.latitude, longitude: c.longitude };
        }),
      );
    }, 5000);
    return () => clearInterval(id);
  }, [city]);

  return drivers;
}
