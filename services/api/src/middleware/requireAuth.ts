import type { Request, RequestHandler } from "express";

export interface AuthedRequest extends Request {
  user?: { sub: string; role: string };
}

/** Minimal JWT-shaped stub: decode payload without crypto verification until Sprint 1 auth is implemented. */
export const requireAuth: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ error: "missing_bearer_token" });
    return;
  }
  const token = header.slice("Bearer ".length);
  try {
    const [, payloadB64] = token.split(".");
    if (!payloadB64) throw new Error("invalid");
    const json = Buffer.from(payloadB64, "base64url").toString("utf8");
    const payload = JSON.parse(json) as { sub?: string; role?: string };
    (req as AuthedRequest).user = {
      sub: payload.sub ?? "unknown",
      role: payload.role ?? "passenger",
    };
    next();
  } catch {
    res.status(401).json({ error: "invalid_token" });
  }
};
