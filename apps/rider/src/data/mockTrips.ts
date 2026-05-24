/** Demo trips until GET /v1/rides history exists — replace with API + pagination. */

export type TripStatus = "completed" | "cancelled";

export type TripRecord = {
  id: string;
  /** Shown in list + searchable */
  dateLabel: string;
  pickup: string;
  dropoff: string;
  fareLabel: string;
  status: TripStatus;
};

export const MOCK_TRIPS: TripRecord[] = [
  {
    id: "MEG-94821",
    dateLabel: "2026-05-10 · 09:12",
    pickup: "Khartoum Airport",
    dropoff: "Al Mogran",
    fareLabel: "420 SDG",
    status: "completed",
  },
  {
    id: "MEG-94807",
    dateLabel: "2026-05-09 · 18:40",
    pickup: "Souq Arabi",
    dropoff: "Riyadh district",
    fareLabel: "380 SDG",
    status: "completed",
  },
  {
    id: "MEG-94791",
    dateLabel: "2026-05-08 · 07:05",
    pickup: "Omdurman bridge",
    dropoff: "Bahri industrial",
    fareLabel: "290 SDG",
    status: "completed",
  },
  {
    id: "MEG-94755",
    dateLabel: "2026-05-07 · 22:15",
    pickup: "Friendship Hall",
    dropoff: "Kafouri",
    fareLabel: "510 SDG",
    status: "cancelled",
  },
  {
    id: "MEG-94688",
    dateLabel: "2026-05-06 · 13:30",
    pickup: "University of Khartoum",
    dropoff: "Al Sahafa",
    fareLabel: "340 SDG",
    status: "completed",
  },
  {
    id: "MEG-94620",
    dateLabel: "2026-05-05 · 16:02",
    pickup: "Grand Holiday Villa",
    dropoff: "Airport",
    fareLabel: "450 SDG",
    status: "completed",
  },
  {
    id: "MEG-94501",
    dateLabel: "2026-05-04 · 11:48",
    pickup: "Souq Libya",
    dropoff: "East Nile",
    fareLabel: "275 SDG",
    status: "cancelled",
  },
];
