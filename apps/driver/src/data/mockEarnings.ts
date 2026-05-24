export type EarningsTripRow = {
  id: string;
  pickup: string;
  dropoff: string;
  fareSdg: number;
  completedAtLabel: string;
};

/** Scaffold data — replaced by payouts API later. */
export const MOCK_EARNINGS_TODAY: EarningsTripRow[] = [
  {
    id: "TRP-2041",
    pickup: "Al Mogran",
    dropoff: "Souq Arabi",
    fareSdg: 3200,
    completedAtLabel: "09:12",
  },
  {
    id: "TRP-2038",
    pickup: "Bahri · Al Halfaya",
    dropoff: "Khartoum · Airport Rd",
    fareSdg: 5100,
    completedAtLabel: "11:45",
  },
  {
    id: "TRP-2035",
    pickup: "Omdurman · Nile St",
    dropoff: "Khartoum · Afra Mall",
    fareSdg: 2800,
    completedAtLabel: "14:03",
  },
];
