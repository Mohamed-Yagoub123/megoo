export function normalizePhone(raw: string): string {
  const trimmed = raw.trim().replace(/[\s()-]/g, "");
  if (trimmed.startsWith("00")) return `+${trimmed.slice(2)}`;
  if (trimmed.startsWith("0") && trimmed.length >= 9) return `+249${trimmed.slice(1)}`;
  if (/^\d{9,12}$/.test(trimmed)) return `+${trimmed}`;
  return trimmed;
}

/** Accepts +249… or long international numbers for local demo auth. */
export function isValidPhone(raw: string): boolean {
  const phone = normalizePhone(raw);
  return /^\+[1-9]\d{7,14}$/.test(phone);
}

export function isValidOtp(code: string): boolean {
  return /^\d{4,8}$/.test(code.trim());
}
