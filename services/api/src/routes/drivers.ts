import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";

export const driversRouter = Router();

driversRouter.get("/nearby", requireAuth, (req, res) => {
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    res.status(400).json({ error: "lat_and_lng_required" });
    return;
  }
  res.status(501).json({
    message: "Stub: PostGIS geo-radius matching — Sprint 4",
    lat,
    lng,
    drivers: [],
  });
});
