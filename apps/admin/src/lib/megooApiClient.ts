const base =
  typeof import.meta.env.VITE_MEGOO_API_URL === "string" && import.meta.env.VITE_MEGOO_API_URL.length > 0
    ? import.meta.env.VITE_MEGOO_API_URL.replace(/\/$/, "")
    : "http://localhost:3000";

const token =
  typeof import.meta.env.VITE_MEGOO_ADMIN_TOKEN === "string"
    ? import.meta.env.VITE_MEGOO_ADMIN_TOKEN
    : "dev-admin-token";

export function adminHeaders(json = false): HeadersInit {
  const h: Record<string, string> = { "X-Admin-Token": token };
  if (json) h["Content-Type"] = "application/json";
  return h;
}

export const MEGOO_API_BASE = base;

/** Safe preview for UI — never expose full token. */
export function getMegooConnectionInfo(): { apiBase: string; tokenPreview: string } {
  const preview = token.length <= 4 ? "••••" : `••••${token.slice(-4)}`;
  return { apiBase: base, tokenPreview: preview };
}
