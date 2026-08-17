/** Pilot / geofenced service area (Sudan MVP). One metro box: Khartoum + Omdurman + Bahri. */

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
  /** Prevent zooming out past metro scale */
  maxLatitudeDelta: number;
};

/** Union of former Khartoum / Omdurman / Bahri boxes. */
export const PILOT_CITIES: PilotCity[] = [
  {
    id: "khartoum_metro",
    idKey: "khartoum_metro",
    center: { latitude: 15.58, longitude: 32.515 },
    bounds: {
      minLatitude: 15.42,
      maxLatitude: 15.74,
      minLongitude: 32.38,
      maxLongitude: 32.65,
    },
    maxLatitudeDelta: 0.38,
  },
];

export const DEFAULT_PILOT_CITY_ID = PILOT_CITIES[0].id;

export function getPilotCityById(id: string): PilotCity {
  return PILOT_CITIES.find((c) => c.id === id) ?? PILOT_CITIES[0];
}
