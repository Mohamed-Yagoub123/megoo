import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";

export const paymentsRouter = Router();

paymentsRouter.post("/initiate", requireAuth, (_req, res) => {
  res.status(501).json({
    message: "Stub: Stripe initiate — Sprint 7",
    endpoint: "POST /v1/payments/initiate",
  });
});
