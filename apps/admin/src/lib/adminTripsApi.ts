import { adminHeaders, MEGOO_API_BASE } from "./megooApiClient";

export class MegooAdminFetchError extends Error {
  readonly status: number;
  readonly resource: string;
  constructor(resource: string, status: number) {
    super(`${resource} ${status}`);
    this.name = "MegooAdminFetchError";
    this.resource = resource;
    this.status = status;
  }
}

function assertOk(res: Response, resource: string): void {
  if (!res.ok) throw new MegooAdminFetchError(resource, res.status);
}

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
  event: string;
  descriptionEn: string;
  descriptionAr: string;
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
  riderQuotedFareSdg?: number;
  riderChosenOfferId?: string | null;
};

export type TripDetail = TripSummary & {
  timeline: TripTimelineEntry[];
};

export type RiderTripLeader = {
  riderId: string;
  riderName: string;
  riderPhone: string;
  completedTrips: number;
};

export async function fetchTrips(params: {
  status?: TripStatus | "all";
  safetyOnly?: boolean;
}): Promise<TripSummary[]> {
  const q = new URLSearchParams();
  if (params.status && params.status !== "all") q.set("status", params.status);
  if (params.safetyOnly) q.set("safety", "1");
  const qs = q.toString();
  const url = `${MEGOO_API_BASE}/v1/admin/trips${qs ? `?${qs}` : ""}`;
  const res = await fetch(url, { headers: adminHeaders() });
  assertOk(res, "trips");
  const data = (await res.json()) as { trips: TripSummary[] };
  return data.trips;
}

export async function fetchTrip(id: string): Promise<TripDetail> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/admin/trips/${id}`, { headers: adminHeaders() });
  assertOk(res, "trip");
  const data = (await res.json()) as { trip: TripDetail };
  return data.trip;
}

export async function fetchRiderTripLeaders(): Promise<RiderTripLeader[]> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/admin/analytics/rider-trip-leaders`, {
    headers: adminHeaders(),
  });
  assertOk(res, "leaders");
  const data = (await res.json()) as { leaders: RiderTripLeader[] };
  return data.leaders;
}
