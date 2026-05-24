import { MEGOO_API_BASE } from "../config/api";

/** Matches Megoo Admin pilot driver registry (`drv_001`). */
export const DEMO_DRIVER_ID = "drv_001";

export type DemoDriverFareOpinion = {
  id: string;
  driverId: string;
  driverName: string;
  amountSdg: number;
  opinionKey: string;
  createdAt: string;
};

export type DemoOpenTripRow = {
  id: string;
  riderName: string;
  pickupLabel: string;
  dropoffLabel: string;
  city: string;
  fareSdg: number;
  status: string;
  distanceKm: number;
  estimatedTripMinutes: number;
  riderQuotedFareSdg: number;
  riderChosenOfferId: string | null;
  driverFareOpinions: DemoDriverFareOpinion[];
};

export async function fetchOpenDemoRides(): Promise<DemoOpenTripRow[]> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/demo/open-rides`);
  if (!res.ok) throw new Error(String(res.status));
  const data = (await res.json()) as { trips: DemoOpenTripRow[] };
  return data.trips ?? [];
}

export async function submitDriverFareOpinion(
  tripId: string,
  driverId: string,
  opinionKey: string,
): Promise<void> {
  const res = await fetch(
    `${MEGOO_API_BASE}/v1/demo/rides/${encodeURIComponent(tripId)}/driver-price-opinion`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ driverId, opinionKey }),
    },
  );
  if (!res.ok) {
    let msg = res.statusText;
    try {
      const j = (await res.json()) as { error?: string };
      if (j.error) msg = j.error;
    } catch {
      /* ignore */
    }
    throw new Error(msg);
  }
}

export async function acceptDemoRide(tripId: string, driverId: string): Promise<void> {
  const res = await fetch(
    `${MEGOO_API_BASE}/v1/demo/rides/${encodeURIComponent(tripId)}/accept`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ driverId }),
    },
  );
  if (!res.ok) {
    let msg = res.statusText;
    try {
      const j = (await res.json()) as { error?: string };
      if (j.error) msg = j.error;
    } catch {
      /* ignore */
    }
    throw new Error(msg);
  }
}

export type DemoTripSummary = {
  id: string;
  status: string;
  pickupLabel: string;
  dropoffLabel: string;
  city: string;
  fareSdg: number;
  distanceKm: number;
  driverName: string | null;
  estimatedTripMinutes?: number;
};

export async function fetchDemoTrip(tripId: string): Promise<DemoTripSummary | null> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/demo/rides/${encodeURIComponent(tripId)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(String(res.status));
  const data = (await res.json()) as {
    trip: Omit<DemoTripSummary, "estimatedTripMinutes">;
    estimatedTripMinutes: number;
  };
  return {
    ...data.trip,
    estimatedTripMinutes: data.estimatedTripMinutes,
  };
}
