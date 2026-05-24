/**
 * Demo destination suggestions per pilot city (no external Places API).
 * Matched case-insensitively as the rider types.
 */
export const DEMO_DROPOFF_BY_CITY: Record<string, readonly string[]> = {
  khartoum: [
    "Afra Mall",
    "أفرا مول",
    "University of Khartoum",
    "جامعة الخرطوم",
    "Nile Street offices",
    "Nile Street",
    "Al-Riyadh Street",
    "Khartoum Airport (domestic)",
    "Burri",
    "Souq Arabi",
    "Souq Libya",
    "Bahri bridge side",
    "Corinthia Hotel Khartoum",
    "Al-Manshiya",
    "Ministry of Foreign Affairs",
    "Al-Waha Mall",
  ],
  omdurman: [
    "Souq Libya",
    "Al-Manshiya",
    "Omdurman old market",
    "Abu Rouf bridge",
    "National Museum",
    "Al-Neel Avenue",
    "Moroccan Market",
    "Al-Zahra Hospital",
    "Liberty Station",
  ],
  bahri: [
    "Bahri industrial zone",
    "Halfaya bridge",
    "Shambat bridge",
    "Al-Ingaz street",
    "Sports City",
    "Al-Jeri riverfront",
    "Khartoum North hospital",
    "Grand Mall Bahri",
  ],
};

export function filterDropoffSuggestions(cityId: string, query: string, limit = 8): string[] {
  const q = query.trim().toLowerCase();
  if (q.length === 0) return [];
  const pool = DEMO_DROPOFF_BY_CITY[cityId] ?? DEMO_DROPOFF_BY_CITY.khartoum;
  const ranked = pool
    .map((place) => {
      const p = place.toLowerCase();
      let rank = 99;
      if (p.startsWith(q)) rank = 0;
      else if (p.split(/\s+/).some((w) => w.startsWith(q))) rank = 1;
      else if (p.includes(q)) rank = 2;
      else rank = 99;
      return { place, rank };
    })
    .filter((x) => x.rank < 99)
    .sort((a, b) => a.rank - b.rank || a.place.localeCompare(b.place));

  const seen = new Set<string>();
  const out: string[] = [];
  for (const { place } of ranked) {
    if (seen.has(place)) continue;
    seen.add(place);
    out.push(place);
    if (out.length >= limit) break;
  }
  return out;
}
