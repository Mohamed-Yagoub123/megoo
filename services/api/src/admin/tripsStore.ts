/**
 * In-memory trips for admin safety monitoring — replace with Postgres + live location stream later.
 */

import { haversineKm } from "../geo/haversineKm.js";
import { distanceKmFromNormalFareQuote } from "../pricing/demoNormalRate.js";

export type TripStatus =
  | "requested"
  | "matched"
  | "driver_en_route"
  | "arrived"
  | "in_progress"
  | "completed"
  | "cancelled";

export type TripTimelineEntry = {
  at: string;
  /** Short machine event id */
  event: string;
  /** Human description for ops */
  descriptionEn: string;
  descriptionAr: string;
};

/** Rider chose their original proposed fare (demo negotiation). */
export const RIDER_CHOSE_ORIGINAL_FARE = "__ORIGINAL__";

/** Maps demo opinion keys → extra SDG on top of rider quote (rounded). */
export const DRIVER_FARE_OPINION_DELTA_SDG: Record<string, number> = {
  ask_more_small: 50,
  ask_more_mid: 150,
  ask_more_large: 350,
};

export type DriverFareOpinion = {
  id: string;
  driverId: string;
  driverName: string;
  amountSdg: number;
  opinionKey: string;
  createdAt: string;
};

export type TripSummary = {
  id: string;
  riderId: string;
  riderName: string;
  riderPhone: string;
  driverId: string | null;
  driverName: string | null;
  status: TripStatus;
  pickupLabel: string;
  dropoffLabel: string;
  city: string;
  fareSdg: number;
  distanceKm: number;
  requestedAt: string;
  updatedAt: string;
  completedAt: string | null;
  safetyFlag: boolean;
  safetyNote: string | null;
  /** Rider’s first proposed fare (demo); equals fareSdg until rider picks a driver opinion. */
  riderQuotedFareSdg?: number;
  /** `RIDER_CHOSE_ORIGINAL_FARE` or a `DriverFareOpinion.id` — driver accept blocked until set. */
  riderChosenOfferId?: string | null;
  /** Rider map pins (optional — distance uses haversine when all four set). */
  pickupLat?: number;
  pickupLng?: number;
  dropoffLat?: number;
  dropoffLng?: number;
};

export type TripDetail = TripSummary & {
  timeline: TripTimelineEntry[];
  driverFareOpinions?: DriverFareOpinion[];
};

const trips: TripDetail[] = [
  /** Demo: always “requested” so drivers see an open ride without running the rider app first. */
  {
    id: "trip_demo_open",
    riderId: "rdr_001",
    riderName: "Sara Mohamed",
    riderPhone: "+249911223344",
    driverId: null,
    driverName: null,
    status: "requested",
    pickupLabel: "University of Khartoum gate",
    dropoffLabel: "Afra Mall",
    city: "Khartoum",
    fareSdg: 2500,
    riderQuotedFareSdg: 2500,
    riderChosenOfferId: RIDER_CHOSE_ORIGINAL_FARE,
    driverFareOpinions: [],
    distanceKm: 5,
    requestedAt: "2026-05-10T12:00:00.000Z",
    updatedAt: "2026-05-10T12:02:00.000Z",
    completedAt: null,
    safetyFlag: false,
    safetyNote: null,
    timeline: [
      {
        at: "2026-05-10T12:00:00.000Z",
        event: "requested",
        descriptionEn: "Ride requested",
        descriptionAr: "طلب رحلة",
      },
      {
        at: "2026-05-10T12:02:00.000Z",
        event: "rider_fare_choice",
        descriptionEn: "Rider confirmed original proposed fare",
        descriptionAr: "الراكب أكّد أجره الأصلي",
      },
    ],
  },
  {
    id: "trip_101",
    riderId: "rdr_001",
    riderName: "Sara Mohamed",
    riderPhone: "+249911223344",
    driverId: "drv_001",
    driverName: "Omar Hassan",
    status: "in_progress",
    pickupLabel: "Al-Riyadh Street",
    dropoffLabel: "Nile Street offices",
    city: "Khartoum",
    fareSdg: 3500,
    distanceKm: 6.2,
    requestedAt: "2026-05-10T08:10:00.000Z",
    updatedAt: "2026-05-10T08:22:00.000Z",
    completedAt: null,
    safetyFlag: false,
    safetyNote: null,
    timeline: [
      {
        at: "2026-05-10T08:10:00.000Z",
        event: "requested",
        descriptionEn: "Ride requested",
        descriptionAr: "طلب رحلة",
      },
      {
        at: "2026-05-10T08:11:20.000Z",
        event: "matched",
        descriptionEn: "Driver matched — Omar Hassan",
        descriptionAr: "تم تعيين السائق عمر حسن",
      },
      {
        at: "2026-05-10T08:15:00.000Z",
        event: "driver_en_route",
        descriptionEn: "Driver en route to pickup",
        descriptionAr: "السائق في الطريق للالتقاط",
      },
      {
        at: "2026-05-10T08:20:00.000Z",
        event: "arrived",
        descriptionEn: "Driver arrived at pickup",
        descriptionAr: "وصل السائق لنقطة الالتقاط",
      },
      {
        at: "2026-05-10T08:22:00.000Z",
        event: "in_progress",
        descriptionEn: "Trip started — tracking active",
        descriptionAr: "بدأت الرحلة — التتبع نشط",
      },
    ],
  },
  {
    id: "trip_102",
    riderId: "rdr_002",
    riderName: "Youssef Nimer",
    riderPhone: "+249955667788",
    driverId: "drv_002",
    driverName: "Fatima Ali",
    status: "completed",
    pickupLabel: "Al-Manshiya",
    dropoffLabel: "Souq Libya",
    city: "Omdurman",
    fareSdg: 2800,
    distanceKm: 4.1,
    requestedAt: "2026-05-09T14:00:00.000Z",
    updatedAt: "2026-05-09T14:35:00.000Z",
    completedAt: "2026-05-09T14:35:00.000Z",
    safetyFlag: false,
    safetyNote: null,
    timeline: [
      {
        at: "2026-05-09T14:00:00.000Z",
        event: "requested",
        descriptionEn: "Ride requested",
        descriptionAr: "طلب رحلة",
      },
      {
        at: "2026-05-09T14:02:00.000Z",
        event: "matched",
        descriptionEn: "Driver matched",
        descriptionAr: "تم تعيين السائق",
      },
      {
        at: "2026-05-09T14:35:00.000Z",
        event: "completed",
        descriptionEn: "Trip completed — fare settled",
        descriptionAr: "اكتملت الرحلة",
      },
    ],
  },
  {
    id: "trip_103",
    riderId: "rdr_001",
    riderName: "Sara Mohamed",
    riderPhone: "+249911223344",
    driverId: "drv_002",
    driverName: "Fatima Ali",
    status: "completed",
    pickupLabel: "Burri",
    dropoffLabel: "Khartoum Airport (domestic)",
    city: "Khartoum",
    fareSdg: 5200,
    distanceKm: 12.4,
    requestedAt: "2026-05-08T06:30:00.000Z",
    updatedAt: "2026-05-08T07:05:00.000Z",
    completedAt: "2026-05-08T07:05:00.000Z",
    safetyFlag: true,
    safetyNote: "Passenger reported abrupt braking — logged for review.",
    timeline: [
      {
        at: "2026-05-08T06:30:00.000Z",
        event: "requested",
        descriptionEn: "Ride requested",
        descriptionAr: "طلب رحلة",
      },
      {
        at: "2026-05-08T06:45:00.000Z",
        event: "completed",
        descriptionEn: "Trip completed",
        descriptionAr: "اكتملت الرحلة",
      },
      {
        at: "2026-05-08T07:06:00.000Z",
        event: "safety_note",
        descriptionEn: "Safety flag raised by rider (in-app)",
        descriptionAr: "بلاغ سلامة من الراكب",
      },
    ],
  },
  {
    id: "trip_104",
    riderId: "rdr_001",
    riderName: "Sara Mohamed",
    riderPhone: "+249911223344",
    driverId: "drv_001",
    driverName: "Omar Hassan",
    status: "completed",
    pickupLabel: "Nile Street",
    dropoffLabel: "Bahri industrial zone",
    city: "Bahri",
    fareSdg: 4100,
    distanceKm: 8.0,
    requestedAt: "2026-05-07T17:00:00.000Z",
    updatedAt: "2026-05-07T17:40:00.000Z",
    completedAt: "2026-05-07T17:40:00.000Z",
    safetyFlag: false,
    safetyNote: null,
    timeline: [
      {
        at: "2026-05-07T17:00:00.000Z",
        event: "requested",
        descriptionEn: "Ride requested",
        descriptionAr: "طلب رحلة",
      },
      {
        at: "2026-05-07T17:40:00.000Z",
        event: "completed",
        descriptionEn: "Trip completed",
        descriptionAr: "اكتملت الرحلة",
      },
    ],
  },
  {
    id: "trip_105",
    riderId: "rdr_002",
    riderName: "Youssef Nimer",
    riderPhone: "+249955667788",
    driverId: null,
    driverName: null,
    status: "cancelled",
    pickupLabel: "Souq Arabi",
    dropoffLabel: "Al-Fasher station",
    city: "Khartoum",
    fareSdg: 0,
    distanceKm: 0,
    requestedAt: "2026-05-06T09:00:00.000Z",
    updatedAt: "2026-05-06T09:05:00.000Z",
    completedAt: null,
    safetyFlag: false,
    safetyNote: null,
    timeline: [
      {
        at: "2026-05-06T09:00:00.000Z",
        event: "requested",
        descriptionEn: "Ride requested",
        descriptionAr: "طلب رحلة",
      },
      {
        at: "2026-05-06T09:05:00.000Z",
        event: "cancelled",
        descriptionEn: "Cancelled by rider — no driver matched in window",
        descriptionAr: "ألغى الراكب — لم يُعيَّن سائق",
      },
    ],
  },
];

export type RiderTripLeader = {
  riderId: string;
  riderName: string;
  riderPhone: string;
  completedTrips: number;
};

function toSummary(t: TripDetail): TripSummary {
  const { timeline: _tl, driverFareOpinions: _ops, ...rest } = t;
  return rest;
}

export function riderFareQuote(t: TripDetail): number {
  return t.riderQuotedFareSdg ?? t.fareSdg;
}

function ensureNegotiationArrays(t: TripDetail): DriverFareOpinion[] {
  if (!t.driverFareOpinions) t.driverFareOpinions = [];
  return t.driverFareOpinions;
}

export function listTrips(filters: {
  status?: TripStatus | "all";
  safetyOnly?: boolean;
}): TripSummary[] {
  let rows = trips.map(toSummary);
  if (filters.status && filters.status !== "all") {
    rows = rows.filter((x) => x.status === filters.status);
  }
  if (filters.safetyOnly) {
    rows = rows.filter((x) => x.safetyFlag);
  }
  rows.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  return rows;
}

export function getTrip(id: string): TripDetail | undefined {
  return trips.find((t) => t.id === id);
}

export function riderTripLeaderboard(): RiderTripLeader[] {
  const counts = new Map<string, { riderName: string; riderPhone: string; n: number }>();
  for (const t of trips) {
    if (t.status !== "completed") continue;
    const cur = counts.get(t.riderId);
    if (cur) cur.n += 1;
    else counts.set(t.riderId, { riderName: t.riderName, riderPhone: t.riderPhone, n: 1 });
  }
  const leaders: RiderTripLeader[] = [...counts.entries()].map(([riderId, v]) => ({
    riderId,
    riderName: v.riderName,
    riderPhone: v.riderPhone,
    completedTrips: v.n,
  }));
  leaders.sort((a, b) => b.completedTrips - a.completedTrips || a.riderName.localeCompare(b.riderName));
  return leaders;
}

export function tripDetailToSummary(t: TripDetail): TripSummary {
  return toSummary(t);
}

export type CreateRideRequestInput = {
  riderId: string;
  riderName: string;
  riderPhone: string;
  pickupLabel: string;
  dropoffLabel: string;
  city: string;
  fareSdg: number;
  distanceKm?: number;
};

/** Demo / scaffold — append a new requested trip (admin + ops monitor). */
export function createRideRequest(input: CreateRideRequestInput): TripDetail {
  const now = new Date().toISOString();
  const id = `trip_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  const fareSdg =
    typeof input.fareSdg === "number" && Number.isFinite(input.fareSdg) && input.fareSdg >= 0
      ? Math.round(input.fareSdg)
      : 0;

  const distanceKm =
    typeof input.distanceKm === "number" && Number.isFinite(input.distanceKm) && input.distanceKm > 0
      ? Math.round(input.distanceKm * 100) / 100
      : distanceKmFromNormalFareQuote(fareSdg);

  const trip: TripDetail = {
    id,
    riderId: input.riderId,
    riderName: input.riderName,
    riderPhone: input.riderPhone,
    driverId: null,
    driverName: null,
    status: "requested",
    pickupLabel: input.pickupLabel,
    dropoffLabel: input.dropoffLabel,
    city: input.city,
    fareSdg,
    riderQuotedFareSdg: fareSdg,
    riderChosenOfferId: null,
    driverFareOpinions: [],
    distanceKm,
    requestedAt: now,
    updatedAt: now,
    completedAt: null,
    safetyFlag: false,
    safetyNote: null,
    timeline: [
      {
        at: now,
        event: "requested",
        descriptionEn: "Ride requested",
        descriptionAr: "طلب رحلة",
      },
    ],
  };
  trips.unshift(trip);
  return trip;
}

/** Demo — driver sends a price opinion (counter); rider sees it on the bid screen. */
export function addDriverFareOpinion(
  tripId: string,
  driverId: string,
  driverName: string,
  opinionKey: string,
): TripDetail | undefined {
  const delta = DRIVER_FARE_OPINION_DELTA_SDG[opinionKey];
  if (delta === undefined) return undefined;
  const trip = trips.find((t) => t.id === tripId);
  if (!trip || trip.status !== "requested") return undefined;

  const quote = riderFareQuote(trip);
  const amountSdg = Math.max(0, Math.round(quote + delta));
  const opinions = ensureNegotiationArrays(trip);
  const existingIdx = opinions.findIndex((o) => o.driverId === driverId && o.opinionKey === opinionKey);
  const now = new Date().toISOString();
  const row: DriverFareOpinion = {
    id:
      existingIdx >= 0 && opinions[existingIdx]
        ? opinions[existingIdx].id
        : `op_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
    driverId,
    driverName,
    amountSdg,
    opinionKey,
    createdAt: now,
  };
  if (existingIdx >= 0) opinions[existingIdx] = row;
  else opinions.push(row);

  trip.updatedAt = now;
  trip.timeline.push({
    at: now,
    event: "driver_price_opinion",
    descriptionEn: `Driver proposed ${amountSdg} SDG (${opinionKey})`,
    descriptionAr: `اقتراح السائق ${amountSdg} ج.س`,
  });
  return trip;
}

/** Demo — rider picks their fare or one of the driver’s opinions. */
export function riderChooseFare(
  tripId: string,
  riderId: string,
  choice: typeof RIDER_CHOSE_ORIGINAL_FARE | string,
): TripDetail | undefined {
  const trip = trips.find((t) => t.id === tripId);
  if (!trip || trip.status !== "requested" || trip.riderId !== riderId) return undefined;

  const quote = riderFareQuote(trip);
  const now = new Date().toISOString();

  if (choice === RIDER_CHOSE_ORIGINAL_FARE) {
    trip.riderChosenOfferId = RIDER_CHOSE_ORIGINAL_FARE;
    trip.fareSdg = quote;
    trip.updatedAt = now;
    trip.timeline.push({
      at: now,
      event: "rider_fare_choice",
      descriptionEn: "Rider confirmed original proposed fare",
      descriptionAr: "الراكب أكّد أجره الأصلي",
    });
    return trip;
  }

  const opinions = trip.driverFareOpinions ?? [];
  const offer = opinions.find((o) => o.id === choice);
  if (!offer) return undefined;

  trip.riderChosenOfferId = offer.id;
  trip.fareSdg = offer.amountSdg;
  trip.updatedAt = now;
  trip.timeline.push({
    at: now,
    event: "rider_fare_choice",
    descriptionEn: `Rider accepted driver fare opinion — ${offer.amountSdg} SDG`,
    descriptionAr: `الراكب قبل عرض السائق — ${offer.amountSdg} ج.س`,
  });
  return trip;
}

/** Demo — driver accepts after rider chose a fare (original or a driver opinion). */
export function acceptRide(tripId: string, driverId: string, driverName: string): TripDetail | undefined {
  const trip = trips.find((t) => t.id === tripId);
  if (!trip || trip.status !== "requested") return undefined;
  const chosen = trip.riderChosenOfferId ?? null;
  if (chosen === null) return undefined;

  if (chosen !== RIDER_CHOSE_ORIGINAL_FARE) {
    const opinions = trip.driverFareOpinions ?? [];
    const offer = opinions.find((o) => o.id === chosen);
    if (!offer || offer.driverId !== driverId) return undefined;
  }

  const now = new Date().toISOString();
  trip.driverId = driverId;
  trip.driverName = driverName;
  trip.status = "matched";
  trip.updatedAt = now;
  trip.timeline.push({
    at: now,
    event: "matched",
    descriptionEn: `Driver matched — ${driverName}`,
    descriptionAr: `تم تعيين السائق ${driverName}`,
  });
  return trip;
}
