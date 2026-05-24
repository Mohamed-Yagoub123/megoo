import { Router } from "express";

export const authRouter = Router();

authRouter.post("/otp/send", (_req, res) => {
  res.status(501).json({
    message: "Stub: Twilio OTP send — implement in Sprint 1",
    endpoint: "POST /v1/auth/otp/send",
  });
});

authRouter.post("/otp/verify", (_req, res) => {
  const demoPayload = Buffer.from(
    JSON.stringify({ sub: "demo-user", role: "passenger", exp: Math.floor(Date.now() / 1000) + 3600 }),
  ).toString("base64url");
  res.status(501).json({
    message: "Stub: OTP verify — replace with real JWT from Sprint 1",
    previewTokenShape: `header.${demoPayload}.signature`,
    endpoint: "POST /v1/auth/otp/verify",
  });
});
