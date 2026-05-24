import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";

export const ridesRouter = Router();

ridesRouter.post("/", requireAuth, (_req, res) => {
  res.status(501).json({
    message: "Stub: create ride — Sprint 3–5",
    endpoint: "POST /v1/rides",
  });
});

ridesRouter.get("/:id", requireAuth, (req, res) => {
  res.status(501).json({
    message: "Stub: ride detail — Sprint 3+",
    id: req.params.id,
  });
});

ridesRouter.patch("/:id/status", requireAuth, (req, res) => {
  res.status(501).json({
    message: "Stub: ride status driver transition — Sprint 3+",
    id: req.params.id,
    body: req.body,
  });
});

ridesRouter.post("/:id/bids", requireAuth, (req, res) => {
  res.status(501).json({
    message: "Stub: driver bid/counter — Sprint 5–6",
    rideId: req.params.id,
  });
});

ridesRouter.get("/:id/bids", requireAuth, (req, res) => {
  res.status(501).json({
    message: "Stub: passenger bid board — Sprint 6",
    rideId: req.params.id,
    bids: [],
  });
});

ridesRouter.post("/:id/bids/:bidId/accept", requireAuth, (req, res) => {
  res.status(501).json({
    message: "Stub: accept bid — Sprint 6",
    rideId: req.params.id,
    bidId: req.params.bidId,
  });
});

ridesRouter.post("/:id/sos", requireAuth, (req, res) => {
  res.status(501).json({
    message: "Stub: SOS — Sprint 9",
    rideId: req.params.id,
  });
});
