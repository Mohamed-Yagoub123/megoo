import * as Location from "expo-location";
import * as React from "react";

import type { PilotCity } from "../constants/pilotCities";
import { clampLatLng } from "../utils/mapBounds";
import { reverseGeocodeLabel } from "../utils/reverseGeocodeLabel";

export type PickupAddressStatus = "loading" | "gps" | "manual" | "outside";

export type LatLng = { latitude: number; longitude: number };

function insideBounds(
  lat: number,
  lng: number,
  bounds: PilotCity["bounds"],
): boolean {
  return (
    lat >= bounds.minLatitude &&
    lat <= bounds.maxLatitude &&
    lng >= bounds.minLongitude &&
    lng <= bounds.maxLongitude
  );
}

/**
 * Resolves pickup label from device GPS + reverse geocode inside the selected pilot city.
 * Coordinates sync with map pins via `pickupCoord` / `applyPickupPin`.
 */
export function usePickupAddress(city: PilotCity): {
  pickupLabel: string;
  setPickupLabel: React.Dispatch<React.SetStateAction<string>>;
  status: PickupAddressStatus;
  pickupCoord: LatLng | null;
  refresh: () => void;
  applyPickupPin: (lat: number, lng: number) => Promise<void>;
} {
  const [pickupLabel, setPickupLabel] = React.useState("");
  const [pickupCoord, setPickupCoord] = React.useState<LatLng | null>(null);
  const [status, setStatus] = React.useState<PickupAddressStatus>("loading");
  const seq = React.useRef(0);

  const applyPickupPin = React.useCallback(
    async (lat: number, lng: number) => {
      const c = clampLatLng(lat, lng, city.bounds);
      const label = await reverseGeocodeLabel(c.latitude, c.longitude);
      setPickupCoord(c);
      setPickupLabel(label);
      setStatus(insideBounds(c.latitude, c.longitude, city.bounds) ? "gps" : "outside");
    },
    [city.bounds],
  );

  const resolve = React.useCallback(async () => {
    const id = ++seq.current;
    setStatus("loading");
    try {
      const perm = await Location.requestForegroundPermissionsAsync();
      if (perm.status !== "granted") {
        if (seq.current === id) {
          setStatus("manual");
          setPickupLabel("");
          setPickupCoord(null);
        }
        return;
      }

      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      if (seq.current !== id) return;

      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;

      const label = await reverseGeocodeLabel(lat, lng);
      if (seq.current !== id) return;

      setPickupCoord({ latitude: lat, longitude: lng });
      setPickupLabel(label);
      setStatus(insideBounds(lat, lng, city.bounds) ? "gps" : "outside");
    } catch {
      if (seq.current === id) {
        setStatus("manual");
        setPickupLabel("");
        setPickupCoord(null);
      }
    }
  }, [city.bounds]);

  React.useEffect(() => {
    void resolve();
  }, [resolve]);

  return { pickupLabel, setPickupLabel, status, pickupCoord, refresh: resolve, applyPickupPin };
}
