import { adminHeaders, MEGOO_API_BASE } from "./megooApiClient";

export type KycStatus = "pending" | "approved" | "rejected";

export type DriverDocumentKind = "license" | "registration" | "insurance";

export type DriverDocument = {
  id: string;
  kind: DriverDocumentKind;
  labelEn: string;
  labelAr: string;
  url: string;
  uploadedAt: string;
};

export type DriverProfile = {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  ratingAvg: number;
  tripCount: number;
  vehicleMake: string;
  vehicleModel: string;
  plate: string;
  city: string;
  kycStatus: KycStatus;
  kycReviewNote: string | null;
  submittedAt: string;
  isOnline: boolean;
  documents: DriverDocument[];
};

export type DriverSummary = Pick<
  DriverProfile,
  | "id"
  | "fullName"
  | "phone"
  | "plate"
  | "vehicleMake"
  | "vehicleModel"
  | "kycStatus"
  | "submittedAt"
  | "isOnline"
> & { documentCount: number };

export type RiderProfile = {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  ratingAvg: number;
  tripCount: number;
  homeAddress: string | null;
  workAddress: string | null;
  preferredLanguage: "en" | "ar";
  createdAt: string;
};

export type RiderSummary = Pick<RiderProfile, "id" | "fullName" | "phone" | "ratingAvg" | "tripCount" | "createdAt">;

export async function fetchDriverSummaries(): Promise<DriverSummary[]> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/admin/drivers`, { headers: adminHeaders() });
  if (!res.ok) throw new Error(`drivers ${res.status}`);
  const data = (await res.json()) as { drivers: DriverSummary[] };
  return data.drivers;
}

export async function fetchDriver(id: string): Promise<DriverProfile> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/admin/drivers/${id}`, { headers: adminHeaders() });
  if (!res.ok) throw new Error(`driver ${res.status}`);
  const data = (await res.json()) as { driver: DriverProfile };
  return data.driver;
}

export async function patchDriverKyc(
  id: string,
  body: { status: KycStatus; note?: string },
): Promise<DriverProfile> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/admin/drivers/${id}/kyc`, {
    method: "PATCH",
    headers: adminHeaders(true),
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`kyc ${res.status}`);
  const data = (await res.json()) as { driver: DriverProfile };
  return data.driver;
}

export async function fetchRiderSummaries(): Promise<RiderSummary[]> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/admin/riders`, { headers: adminHeaders() });
  if (!res.ok) throw new Error(`riders ${res.status}`);
  const data = (await res.json()) as { riders: RiderSummary[] };
  return data.riders;
}

export async function fetchRider(id: string): Promise<RiderProfile> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/admin/riders/${id}`, { headers: adminHeaders() });
  if (!res.ok) throw new Error(`rider ${res.status}`);
  const data = (await res.json()) as { rider: RiderProfile };
  return data.rider;
}
