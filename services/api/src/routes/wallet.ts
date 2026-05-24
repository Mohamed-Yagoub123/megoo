import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";

export const walletRouter = Router();

walletRouter.get("/balance", requireAuth, (_req, res) => {
  res.status(501).json({
    message: "Stub: wallet balance — Sprint 7",
    balance: 0,
    currency: "SDG",
  });
});
