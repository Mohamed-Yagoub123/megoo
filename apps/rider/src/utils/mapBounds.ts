import type { Region } from "react-native-maps";

import type { ServiceBounds } from "../constants/pilotCities";

/** Keeps the map center and zoom inside the pilot city box (Epic 2 geofencing). */
export function clampRegionToServiceArea(region: Region, bounds: ServiceBounds): Region {
  const latDelta = Math.min(region.latitudeDelta, bounds.maxLatitude - bounds.minLatitude);
  const lngDelta = Math.min(region.longitudeDelta, bounds.maxLongitude - bounds.minLongitude);

  const halfLat = latDelta / 2;
  const halfLng = lngDelta / 2;

  let lat = region.latitude;
  let lng = region.longitude;

  lat = Math.min(Math.max(lat, bounds.minLatitude + halfLat), bounds.maxLatitude - halfLat);
  lng = Math.min(Math.max(lng, bounds.minLongitude + halfLng), bounds.maxLongitude - halfLng);

  return {
    latitude: lat,
    longitude: lng,
    latitudeDelta: latDelta,
    longitudeDelta: lngDelta,
  };
}

/** Push a lat/lng pair inside bounds (e.g. mock drivers). */
export function clampLatLng(
  latitude: number,
  longitude: number,
  bounds: ServiceBounds,
): { latitude: number; longitude: number } {
  return {
    latitude: Math.min(Math.max(latitude, bounds.minLatitude), bounds.maxLatitude),
    longitude: Math.min(Math.max(longitude, bounds.minLongitude), bounds.maxLongitude),
  };
}
