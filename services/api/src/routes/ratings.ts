import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";

export const ratingsRouter = Router();

ratingsRouter.post("/", requireAuth, (_req, res) => {
  res.status(501).json({
    message: "Stub: submit rating — Sprint 9",
    endpoint: "POST /v1/ratings",
  });
});
