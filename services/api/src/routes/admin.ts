import type { Request, Response } from "express";
import { Router } from "express";

import * as registry from "../admin/registry.js";
import type { KycStatus } from "../admin/registry.js";
import * as tripsStore from "../admin/tripsStore.js";
import type { TripStatus } from "../admin/tripsStore.js";
import { config } from "../config.js";

export const adminRouter = Router();

function adminOk(req: Request): boolean {
  const t = req.headers["x-admin-token"];
  return typeof t === "string" && t.length > 0 && t === config.adminToken;
}

adminRouter.use((req: Request, res: Response, next) => {
  if (!adminOk(req)) {
    res.status(401).json({ error: "unauthorized" });
    return;
  }
  next();
});

adminRouter.get("/drivers", (_req: Request, res: Response) => {
  res.json({ drivers: registry.listDrivers() });
});

adminRouter.get("/drivers/:id", (req: Request, res: Response) => {
  const driver = registry.getDriver(req.params.id);
  if (!driver) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({ driver });
});

adminRouter.patch("/drivers/:id/kyc", (req: Request, res: Response) => {
  const status = req.body?.status as KycStatus | undefined;
  const note = typeof req.body?.note === "string" ? req.body.note : undefined;
  if (status !== "approved" && status !== "rejected" && status !== "pending") {
    res.status(400).json({ error: "invalid_status" });
    return;
  }
  const driver = registry.updateDriverKyc(req.params.id, status, note);
  if (!driver) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({ driver });
});

adminRouter.get("/riders", (_req: Request, res: Response) => {
  res.json({ riders: registry.listRiders() });
});

adminRouter.get("/riders/:id", (req: Request, res: Response) => {
  const rider = registry.getRider(req.params.id);
  if (!rider) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({ rider });
});

const TRIP_STATUSES: TripStatus[] = [
  "requested",
  "matched",
  "driver_en_route",
  "arrived",
  "in_progress",
  "completed",
  "cancelled",
];

adminRouter.get("/trips", (req: Request, res: Response) => {
  const raw = typeof req.query.status === "string" ? req.query.status : "all";
  const status =
    raw === "all" || !TRIP_STATUSES.includes(raw as TripStatus) ? "all" : (raw as TripStatus);
  const safetyOnly = req.query.safety === "1" || req.query.safety === "true";
  res.json({
    trips: tripsStore.listTrips({
      status,
      safetyOnly,
    }),
  });
});

adminRouter.get("/trips/:id", (req: Request, res: Response) => {
  const trip = tripsStore.getTrip(req.params.id);
  if (!trip) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({ trip });
});

adminRouter.get("/analytics/rider-trip-leaders", (_req: Request, res: Response) => {
  res.json({ leaders: tripsStore.riderTripLeaderboard() });
});
