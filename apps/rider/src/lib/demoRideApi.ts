import { MEGOO_API_BASE } from "../config/api";

/** Matches Megoo Admin pilot rider registry (`rdr_001`). */
export const DEMO_RIDER_ID = "rdr_001";

/** Sent as `choice` — API maps to internal sentinel. */
export const RIDER_SELECT_ORIGINAL_FARE = "ORIGINAL";

export type DemoDriverFareOpinion = {
  id: string;
  driverId: string;
  driverName: string;
  amountSdg: number;
  opinionKey: string;
  createdAt: string;
};

export type DemoNegotiation = {
  tripId: string;
  riderQuotedFareSdg: number;
  fareSdg: number;
  riderChosenOfferId: string | null;
  driverFareOpinions: DemoDriverFareOpinion[];
};

export async function requestDemoRide(params: {
  riderId: string;
  pickupLabel: string;
  dropoffLabel: string;
  cityKey: string;
  fareSdg: number;
}): Promise<{ id: string }> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/demo/request-ride`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      riderId: params.riderId,
      pickupLabel: params.pickupLabel,
      dropoffLabel: params.dropoffLabel,
      cityKey: params.cityKey,
      fareSdg: params.fareSdg,
    }),
  });
  if (!res.ok) {
    let code = res.statusText;
    try {
      const j = (await res.json()) as { error?: string };
      if (j.error) code = j.error;
    } catch {
      /* ignore */
    }
    throw new Error(code);
  }
  const data = (await res.json()) as { trip: { id: string } };
  return data.trip;
}

export async function fetchDemoNegotiation(tripId: string): Promise<DemoNegotiation | null> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/demo/rides/${encodeURIComponent(tripId)}/negotiation`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(String(res.status));
  return (await res.json()) as DemoNegotiation;
}

export async function riderChooseDemoFare(tripId: string, riderId: string, choice: string): Promise<void> {
  const res = await fetch(
    `${MEGOO_API_BASE}/v1/demo/rides/${encodeURIComponent(tripId)}/rider-choose-fare`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ riderId, choice }),
    },
  );
  if (!res.ok) {
    let code = res.statusText;
    try {
      const j = (await res.json()) as { error?: string };
      if (j.error) code = j.error;
    } catch {
      /* ignore */
    }
    throw new Error(code);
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
