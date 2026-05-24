/** Pilot / geofenced service areas (Sudan MVP). Bounds are approximate metropolitan boxes. */

export type ServiceBounds = {
  minLatitude: number;
  maxLatitude: number;
  minLongitude: number;
  maxLongitude: number;
};

export type PilotCity = {
  id: string;
  /** i18n key suffix: city_<id> */
  idKey: string;
  center: { latitude: number; longitude: number };
  bounds: ServiceBounds;
  /** Prevent zooming out past city scale */
  maxLatitudeDelta: number;
};

export const PILOT_CITIES: PilotCity[] = [
  {
    id: "khartoum",
    idKey: "khartoum",
    center: { latitude: 15.5007, longitude: 32.5599 },
    bounds: {
      minLatitude: 15.42,
      maxLatitude: 15.62,
      minLongitude: 32.46,
      maxLongitude: 32.62,
    },
    maxLatitudeDelta: 0.22,
  },
  {
    id: "omdurman",
    idKey: "omdurman",
    center: { latitude: 15.65, longitude: 32.48 },
    bounds: {
      minLatitude: 15.56,
      maxLatitude: 15.74,
      minLongitude: 32.38,
      maxLongitude: 32.52,
    },
    maxLatitudeDelta: 0.2,
  },
  {
    id: "bahri",
    idKey: "bahri",
    center: { latitude: 15.56, longitude: 32.56 },
    bounds: {
      minLatitude: 15.48,
      maxLatitude: 15.64,
      minLongitude: 32.48,
      maxLongitude: 32.65,
    },
    maxLatitudeDelta: 0.18,
  },
];

export const DEFAULT_PILOT_CITY_ID = PILOT_CITIES[0].id;

export function getPilotCityById(id: string): PilotCity {
  return PILOT_CITIES.find((c) => c.id === id) ?? PILOT_CITIES[0];
}
