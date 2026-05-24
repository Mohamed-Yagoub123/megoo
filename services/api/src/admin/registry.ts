/**
 * In-memory pilot registry for Megoo Admin — replace with Postgres when Epic 1 lands.
 * Document URLs are stable demo images (license / registration / insurance placeholders).
 */

export type KycStatus = "pending" | "approved" | "rejected";

export type DriverDocumentKind = "license" | "registration" | "insurance";

export type DriverDocument = {
  id: string;
  kind: DriverDocumentKind;
  labelEn: string;
  labelAr: string;
  /** Public HTTPS URL — production would be S3/R2 signed URLs */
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

export type RiderSummary = Pick<
  RiderProfile,
  "id" | "fullName" | "phone" | "ratingAvg" | "tripCount" | "createdAt"
>;

const drivers: DriverProfile[] = [
  {
    id: "drv_001",
    fullName: "Omar Hassan",
    phone: "+249912345678",
    email: "omar.hassan@example.com",
    ratingAvg: 4.8,
    tripCount: 142,
    vehicleMake: "Toyota",
    vehicleModel: "Corolla Axio",
    plate: "KH · 20445",
    city: "Khartoum",
    kycStatus: "pending",
    kycReviewNote: null,
    submittedAt: "2026-05-08T10:00:00.000Z",
    isOnline: true,
    documents: [
      {
        id: "doc_d001_l",
        kind: "license",
        labelEn: "Driving licence",
        labelAr: "رخصة القيادة",
        url: "https://picsum.photos/seed/megoo-lic-1/900/560",
        uploadedAt: "2026-05-08T09:55:00.000Z",
      },
      {
        id: "doc_d001_r",
        kind: "registration",
        labelEn: "Vehicle registration",
        labelAr: "تسجيل المركبة",
        url: "https://picsum.photos/seed/megoo-reg-1/900/560",
        uploadedAt: "2026-05-08T09:56:00.000Z",
      },
      {
        id: "doc_d001_i",
        kind: "insurance",
        labelEn: "Insurance certificate",
        labelAr: "شهادة التأمين",
        url: "https://picsum.photos/seed/megoo-ins-1/900/560",
        uploadedAt: "2026-05-08T09:57:00.000Z",
      },
    ],
  },
  {
    id: "drv_002",
    fullName: "Fatima Ali",
    phone: "+249923456789",
    email: null,
    ratingAvg: 4.6,
    tripCount: 89,
    vehicleMake: "Hyundai",
    vehicleModel: "Accent",
    plate: "OM · 11882",
    city: "Omdurman",
    kycStatus: "approved",
    kycReviewNote: "Documents verified against traffic registry.",
    submittedAt: "2026-04-20T14:30:00.000Z",
    isOnline: false,
    documents: [
      {
        id: "doc_d002_l",
        kind: "license",
        labelEn: "Driving licence",
        labelAr: "رخصة القيادة",
        url: "https://picsum.photos/seed/megoo-lic-2/900/560",
        uploadedAt: "2026-04-20T14:25:00.000Z",
      },
      {
        id: "doc_d002_r",
        kind: "registration",
        labelEn: "Vehicle registration",
        labelAr: "تسجيل المركبة",
        url: "https://picsum.photos/seed/megoo-reg-2/900/560",
        uploadedAt: "2026-04-20T14:26:00.000Z",
      },
      {
        id: "doc_d002_i",
        kind: "insurance",
        labelEn: "Insurance certificate",
        labelAr: "شهادة التأمين",
        url: "https://picsum.photos/seed/megoo-ins-2/900/560",
        uploadedAt: "2026-04-20T14:27:00.000Z",
      },
    ],
  },
  {
    id: "drv_003",
    fullName: "Khalid Ibrahim",
    phone: "+249934567890",
    email: "k.ibrahim@example.com",
    ratingAvg: 4.2,
    tripCount: 12,
    vehicleMake: "Suzuki",
    vehicleModel: "Swift",
    plate: "BH · 55201",
    city: "Bahri",
    kycStatus: "rejected",
    kycReviewNote: "Insurance scan unreadable — please resubmit.",
    submittedAt: "2026-05-01T08:12:00.000Z",
    isOnline: false,
    documents: [
      {
        id: "doc_d003_l",
        kind: "license",
        labelEn: "Driving licence",
        labelAr: "رخصة القيادة",
        url: "https://picsum.photos/seed/megoo-lic-3/900/560",
        uploadedAt: "2026-05-01T08:10:00.000Z",
      },
      {
        id: "doc_d003_r",
        kind: "registration",
        labelEn: "Vehicle registration",
        labelAr: "تسجيل المركبة",
        url: "https://picsum.photos/seed/megoo-reg-3/900/560",
        uploadedAt: "2026-05-01T08:11:00.000Z",
      },
      {
        id: "doc_d003_i",
        kind: "insurance",
        labelEn: "Insurance certificate",
        labelAr: "شهادة التأمين",
        url: "https://picsum.photos/seed/megoo-ins-3/900/560",
        uploadedAt: "2026-05-01T08:11:30.000Z",
      },
    ],
  },
];

const riders: RiderProfile[] = [
  {
    id: "rdr_001",
    fullName: "Sara Mohamed",
    phone: "+249911223344",
    email: "sara.m@example.com",
    ratingAvg: 4.9,
    tripCount: 56,
    homeAddress: "Al-Riyadh, Khartoum",
    workAddress: "Nile Street office district",
    preferredLanguage: "ar",
    createdAt: "2026-03-15T11:00:00.000Z",
  },
  {
    id: "rdr_002",
    fullName: "Youssef Nimer",
    phone: "+249955667788",
    email: null,
    ratingAvg: 4.7,
    tripCount: 31,
    homeAddress: "Al-Manshiya, Omdurman",
    workAddress: null,
    preferredLanguage: "en",
    createdAt: "2026-04-02T09:20:00.000Z",
  },
];

function toDriverSummary(d: DriverProfile): DriverSummary {
  return {
    id: d.id,
    fullName: d.fullName,
    phone: d.phone,
    plate: d.plate,
    vehicleMake: d.vehicleMake,
    vehicleModel: d.vehicleModel,
    kycStatus: d.kycStatus,
    submittedAt: d.submittedAt,
    isOnline: d.isOnline,
    documentCount: d.documents.length,
  };
}

function toRiderSummary(r: RiderProfile): RiderSummary {
  return {
    id: r.id,
    fullName: r.fullName,
    phone: r.phone,
    ratingAvg: r.ratingAvg,
    tripCount: r.tripCount,
    createdAt: r.createdAt,
  };
}

export function listDrivers(): DriverSummary[] {
  return drivers.map(toDriverSummary);
}

export function getDriver(id: string): DriverProfile | undefined {
  return drivers.find((d) => d.id === id);
}

export function updateDriverKyc(
  id: string,
  status: KycStatus,
  note?: string,
): DriverProfile | undefined {
  const d = drivers.find((x) => x.id === id);
  if (!d) return undefined;
  d.kycStatus = status;
  if (note !== undefined) {
    d.kycReviewNote = note.trim() === "" ? null : note.trim();
  }
  return d;
}

export function listRiders(): RiderSummary[] {
  return riders.map(toRiderSummary);
}

export function getRider(id: string): RiderProfile | undefined {
  return riders.find((r) => r.id === id);
}
