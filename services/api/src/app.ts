import express from "express";
import cors from "cors";
import { router as v1Router } from "./routes/index.js";

export function createApp() {
  const app = express();
  app.use(
    cors({
      /** Admin web sends `X-Admin-Token` — allow preflight from browsers reliably. */
      allowedHeaders: ["Content-Type", "Authorization", "X-Admin-Token"],
    }),
  );
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true, service: "megoo-api" });
  });

  app.use("/v1", v1Router);

  return app;
}
